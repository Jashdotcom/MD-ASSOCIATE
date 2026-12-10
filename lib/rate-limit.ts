import net from "node:net";

export interface RateLimitResult {
  allowed: boolean;
  serviceAvailable: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
  backend: "upstash-redis" | "memory-fallback" | "fail-closed";
}

interface MemoryEntry {
  count: number;
  resetAt: number;
}

const MAX_MEMORY_ENTRIES = 5000;
const memoryStore = new Map<string, MemoryEntry>();
let loggedFallbackNotice = false;
let loggedRedisFailureAt = 0;

function isConfiguredValue(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  if (
    lower.includes("your-upstash") ||
    lower.includes("your_upstash") ||
    lower === "placeholder"
  ) {
    return false;
  }
  return true;
}

function pruneMemoryStore(now: number) {
  if (memoryStore.size < MAX_MEMORY_ENTRIES) return;
  for (const [k, entry] of memoryStore) {
    if (entry.resetAt <= now) {
      memoryStore.delete(k);
    }
  }
  while (memoryStore.size >= MAX_MEMORY_ENTRIES) {
    const oldestKey = memoryStore.keys().next().value;
    if (oldestKey === undefined) break;
    memoryStore.delete(oldestKey);
  }
}

/**
 * Bounded single-instance in-memory rate limiter.
 * WARNING: NOT suitable for distributed or serverless multi-instance production
 * deployments because state is local to one Node process and resets on cold starts.
 * Use Upstash Redis (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN) in production.
 */
function checkMemoryRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneMemoryStore(now);

  const existing = memoryStore.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    memoryStore.set(key, { count: 1, resetAt });
    return {
      allowed: true,
      serviceAvailable: true,
      limit,
      remaining: Math.max(0, limit - 1),
      resetAt,
      retryAfterSeconds: Math.ceil(windowMs / 1000),
      backend: "memory-fallback",
    };
  }

  existing.count += 1;
  const remaining = Math.max(0, limit - existing.count);
  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((existing.resetAt - now) / 1000)
  );

  return {
    allowed: existing.count <= limit,
    serviceAvailable: true,
    limit,
    remaining,
    resetAt: existing.resetAt,
    retryAfterSeconds,
    backend: "memory-fallback",
  };
}

async function checkUpstashRateLimit(
  url: string,
  token: string,
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult | null> {
  let baseUrl: string;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    baseUrl = parsed.toString().replace(/\/+$/, "");
  } catch {
    return null;
  }

  try {
    const res = await fetch(`${baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PTTL", key],
      ]),
      signal: AbortSignal.timeout(2000),
      cache: "no-store",
    });

    if (!res.ok) return null;

    const results = (await res.json()) as Array<{ result?: number }>;
    const count = Number(results?.[0]?.result);
    let pttl = Number(results?.[1]?.result);

    if (!Number.isFinite(count) || count < 1) return null;

    if (count === 1 || !Number.isFinite(pttl) || pttl < 0) {
      const expireRes = await fetch(`${baseUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([["PEXPIRE", key, windowMs]]),
        signal: AbortSignal.timeout(1500),
        cache: "no-store",
      }).catch(() => null);

      if (!expireRes || !expireRes.ok) {
        return null;
      }
      pttl = windowMs;
    }

    const now = Date.now();
    const effectiveTtl = Math.max(1000, pttl);
    return {
      allowed: count <= limit,
      serviceAvailable: true,
      limit,
      remaining: Math.max(0, limit - count),
      resetAt: now + effectiveTtl,
      retryAfterSeconds: Math.max(1, Math.ceil(effectiveTtl / 1000)),
      backend: "upstash-redis",
    };
  } catch {
    return null;
  }
}

function isMemoryFallbackPermitted(): boolean {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.ALLOW_IN_MEMORY_RATE_LIMIT?.trim().toLowerCase() === "true"
  );
}

export async function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const redisUrlRaw = process.env.UPSTASH_REDIS_REST_URL;
  const redisTokenRaw = process.env.UPSTASH_REDIS_REST_TOKEN;
  const hasUrl = isConfiguredValue(redisUrlRaw);
  const hasToken = isConfiguredValue(redisTokenRaw);

  if (hasUrl && hasToken) {
    const distributed = await checkUpstashRateLimit(
      redisUrlRaw,
      redisTokenRaw,
      key,
      limit,
      windowMs
    );
    if (distributed) return distributed;

    const now = Date.now();
    if (now - loggedRedisFailureAt > 60_000) {
      loggedRedisFailureAt = now;
      console.error(
        "[rate-limit] Upstash Redis rate-limit check timed out or failed."
      );
    }

    if (isMemoryFallbackPermitted()) {
      return checkMemoryRateLimit(key, limit, windowMs);
    }

    return {
      allowed: false,
      serviceAvailable: false,
      limit,
      remaining: 0,
      resetAt: now + 60_000,
      retryAfterSeconds: 60,
      backend: "fail-closed",
    };
  }

  if (hasUrl !== hasToken && Date.now() - loggedRedisFailureAt > 60_000) {
    loggedRedisFailureAt = Date.now();
    console.error("[rate-limit] Incomplete Upstash Redis configuration:", {
      hasUpstashUrl: hasUrl,
      hasUpstashToken: hasToken,
    });
  }

  if (isMemoryFallbackPermitted()) {
    if (!loggedFallbackNotice) {
      loggedFallbackNotice = true;
      console.warn(
        "[rate-limit] Upstash Redis not configured; using bounded single-instance in-memory fallback."
      );
    }
    return checkMemoryRateLimit(key, limit, windowMs);
  }

  if (Date.now() - loggedRedisFailureAt > 60_000) {
    loggedRedisFailureAt = Date.now();
    console.error(
      "[rate-limit] Distributed rate limiter (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) is not configured in production."
    );
  }

  return {
    allowed: false,
    serviceAvailable: false,
    limit,
    remaining: 0,
    resetAt: Date.now() + 60_000,
    retryAfterSeconds: 60,
    backend: "fail-closed",
  };
}

function normalizeValidatedIp(candidate: string | null | undefined): string | null {
  if (!candidate) return null;
  let value = candidate.trim();
  if (!value) return null;
  if (value.startsWith("[") && value.includes("]")) {
    value = value.slice(1, value.indexOf("]"));
  }
  if (value.startsWith("::ffff:")) {
    value = value.slice(7);
  }
  return net.isIP(value) !== 0 ? value : null;
}

function getTrustedPlatform():
  | "vercel"
  | "cloudflare"
  | "fly"
  | "nginx"
  | "generic" {
  const configured = process.env.RATE_LIMIT_TRUSTED_PLATFORM
    ?.trim()
    .toLowerCase();
  if (
    configured === "vercel" ||
    configured === "cloudflare" ||
    configured === "fly" ||
    configured === "nginx" ||
    configured === "generic"
  ) {
    return configured;
  }
  if (process.env.VERCEL === "1") return "vercel";
  if (process.env.CF_PAGES === "1") return "cloudflare";
  if (process.env.FLY_APP_NAME?.trim()) return "fly";
  return "generic";
}

function getRightmostValidIp(raw: string | null, hopsFromRight = 1): string | null {
  if (!raw) return null;
  const ips = raw
    .split(",")
    .map((part) => normalizeValidatedIp(part))
    .filter((ip): ip is string => Boolean(ip));
  if (ips.length === 0) return null;
  const idx = Math.max(0, ips.length - hopsFromRight);
  return ips[idx];
}

/**
 * Extracts client IP defensively according to the active hosting platform.
 * Platform-specific headers (`x-vercel-forwarded-for`, `cf-connecting-ip`,
 * `fly-client-ip`, `x-real-ip`) are trusted ONLY when that platform is active
 * or explicitly configured via `RATE_LIMIT_TRUSTED_PLATFORM`, preventing attackers
 * from spoofing foreign vendor headers on other proxies. Otherwise falls back to
 * the rightmost proxy-appended entry in `x-forwarded-for`.
 */
export function extractClientIp(request: Request): string {
  const platform = getTrustedPlatform();

  if (platform === "vercel") {
    const vercelIp = getRightmostValidIp(
      request.headers.get("x-vercel-forwarded-for")
    );
    if (vercelIp) return vercelIp;

    const vercelRealIp = getRightmostValidIp(request.headers.get("x-real-ip"));
    if (vercelRealIp) return vercelRealIp;
  } else if (platform === "cloudflare") {
    const cfIp = getRightmostValidIp(request.headers.get("cf-connecting-ip"));
    if (cfIp) return cfIp;
  } else if (platform === "fly") {
    const flyIp = getRightmostValidIp(request.headers.get("fly-client-ip"));
    if (flyIp) return flyIp;
  } else if (platform === "nginx") {
    const realIp = getRightmostValidIp(request.headers.get("x-real-ip"));
    if (realIp) return realIp;
  }

  const parsedHops = Number(process.env.RATE_LIMIT_TRUSTED_PROXY_HOPS || "1");
  const trustedHops =
    Number.isFinite(parsedHops) && parsedHops >= 1
      ? Math.floor(parsedHops)
      : 1;

  const forwardedIp = getRightmostValidIp(
    request.headers.get("x-forwarded-for"),
    trustedHops
  );
  if (forwardedIp) return forwardedIp;

  return "unidentified-client";
}
