import http from "node:http";
import https from "node:https";
import { spawn } from "node:child_process";
import { performance } from "node:perf_hooks";

const args = process.argv.slice(2);
const flagSet = new Set(args);

function getArgValue(prefix, fallback) {
  const match = args.find((a) => a.startsWith(`${prefix}=`));
  return match ? match.slice(prefix.length + 1) : fallback;
}

const MANAGED = flagSet.has("--managed");
const CONFIRM_PRODUCTION = flagSet.has("--confirm-production");
const ALLOW_UNSAFE_PROD_STRESS = flagSet.has("--force-unsafe-stress");
const MODE = getArgValue("--mode", "local"); // local | smoke | prod-controlled

const TARGET_URL =
  process.env.TARGET_URL ||
  getArgValue("--url", "http://127.0.0.1:3087");
const parsedUrl = new URL(TARGET_URL);
const IS_LOCALHOST =
  parsedUrl.hostname === "127.0.0.1" ||
  parsedUrl.hostname === "localhost" ||
  parsedUrl.hostname === "::1";

if (MANAGED && !IS_LOCALHOST) {
  console.error("Error: --managed can only start a local server (localhost/127.0.0.1).");
  process.exit(1);
}

if (!IS_LOCALHOST && !CONFIRM_PRODUCTION) {
  console.error(
    `Refusing to run tests against remote host (${parsedUrl.origin}) without explicit --confirm-production confirmation flag.`
  );
  process.exit(1);
}

if (!IS_LOCALHOST && MODE === "local" && !ALLOW_UNSAFE_PROD_STRESS) {
  console.error(
    `Safety block: Aggressive 'local' mode (10..250 VUs with 0ms think-time) is disabled for remote targets (${parsedUrl.origin}).\n` +
      `Use --mode=smoke or --mode=prod-controlled with --confirm-production instead.`
  );
  process.exit(1);
}

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/accounting-financial-reporting",
  "/services/payroll-management",
  "/services/statutory-compliance-tax-filing",
  "/services/specialized-financial-operations",
  "/services/individual-taxation",
  "/partners",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/disclaimer",
  "/sitemap.xml",
  "/robots.txt",
  "/icon.svg",
  "/logos/md-logo.png",
  "/_next/image?url=%2Fimages%2Fhero-finance-office.jpg&w=1080&q=82",
];

const MODE_PRESETS = {
  local: {
    warmupVus: 5,
    warmupMs: 2000,
    tiers: [
      { vus: 10, durationMs: 8000, thinkTimeMs: 0 },
      { vus: 25, durationMs: 8000, thinkTimeMs: 0 },
      { vus: 50, durationMs: 8000, thinkTimeMs: 0 },
      { vus: 100, durationMs: 8000, thinkTimeMs: 0 },
      { vus: 250, durationMs: 8000, thinkTimeMs: 0 },
    ],
  },
  smoke: {
    warmupVus: 1,
    warmupMs: 1000,
    tiers: [{ vus: 2, durationMs: 4000, thinkTimeMs: 200 }],
  },
  "prod-controlled": {
    warmupVus: 2,
    warmupMs: 1500,
    tiers: [
      { vus: 5, durationMs: 5000, thinkTimeMs: 200 },
      { vus: 10, durationMs: 5000, thinkTimeMs: 200 },
      { vus: 20, durationMs: 5000, thinkTimeMs: 250 },
    ],
  },
};

const selectedPreset = MODE_PRESETS[MODE];
if (!selectedPreset) {
  console.error(`Unknown --mode=${MODE}. Valid modes: local, smoke, prod-controlled.`);
  process.exit(1);
}

const REQUEST_TIMEOUT_MS = 10000;
const isHttps = parsedUrl.protocol === "https:";
const transport = isHttps ? https : http;

function percentile(sorted, p) {
  if (sorted.length === 0) return 0;
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)
  );
  return sorted[idx];
}

function sendRequest(agent, routePath) {
  return new Promise((resolve) => {
    const start = performance.now();
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    const req = transport.request(
      {
        hostname: parsedUrl.hostname,
        port: Number(parsedUrl.port) || (isHttps ? 443 : 80),
        path: routePath,
        method: "GET",
        agent,
        headers: {
          "Accept-Encoding": "gzip, deflate",
          Accept: "text/html,application/json,image/avif,image/webp,*/*",
          "User-Agent": "MD-Associate-LoadCheck/1.0",
        },
        timeout: REQUEST_TIMEOUT_MS,
      },
      (res) => {
        let bytes = 0;
        res.on("data", (chunk) => {
          bytes += chunk.length;
        });
        res.on("end", () => {
          finish({
            status: res.statusCode || 0,
            latencyMs: performance.now() - start,
            bytes,
            error: null,
            timeout: false,
            route: routePath,
          });
        });
        res.on("error", (err) => {
          finish({
            status: 0,
            latencyMs: performance.now() - start,
            bytes,
            error: err.code || err.message,
            timeout: false,
            route: routePath,
          });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error("ETIMEDOUT"));
      finish({
        status: 0,
        latencyMs: performance.now() - start,
        bytes: 0,
        error: "ETIMEDOUT",
        timeout: true,
        route: routePath,
      });
    });

    req.on("error", (err) => {
      finish({
        status: 0,
        latencyMs: performance.now() - start,
        bytes: 0,
        error: err.code || err.message,
        timeout: err.message === "ETIMEDOUT",
        route: routePath,
      });
    });

    req.end();
  });
}

async function runStage(vus, durationMs, thinkTimeMs, label) {
  const agent = new transport.Agent({
    keepAlive: true,
    maxSockets: vus,
    maxFreeSockets: Math.min(vus, 64),
  });

  const endAt = performance.now() + durationMs;
  const latencies = [];
  const statusCounts = {};
  const errorCounts = {};
  const routeStats = new Map();
  let totalBytes = 0;
  let totalRequests = 0;
  let failedRequests = 0;
  let timeouts = 0;

  const startWall = performance.now();

  const workers = Array.from({ length: vus }, (_, workerId) =>
    (async () => {
      let localIdx = workerId;
      while (performance.now() < endAt) {
        const route = ROUTES[localIdx % ROUTES.length];
        localIdx += 1;
        const res = await sendRequest(agent, route);
        totalRequests += 1;
        totalBytes += res.bytes;
        latencies.push(res.latencyMs);
        statusCounts[res.status] = (statusCounts[res.status] || 0) + 1;
        if (res.timeout) timeouts += 1;
        if (res.error || res.status >= 400 || res.status === 0) {
          failedRequests += 1;
          const errKey = res.error || `HTTP_${res.status}`;
          errorCounts[errKey] = (errorCounts[errKey] || 0) + 1;
        }
        const rs = routeStats.get(route) || { count: 0, sum: 0, errors: 0 };
        rs.count += 1;
        rs.sum += res.latencyMs;
        if (res.error || res.status >= 400 || res.status === 0) rs.errors += 1;
        routeStats.set(route, rs);

        if (thinkTimeMs > 0 && performance.now() < endAt) {
          await new Promise((r) => setTimeout(r, thinkTimeMs));
        }
      }
    })()
  );

  await Promise.all(workers);
  const elapsedSec = (performance.now() - startWall) / 1000;
  agent.destroy();

  latencies.sort((a, b) => a - b);
  const avg =
    latencies.length > 0
      ? latencies.reduce((a, b) => a + b, 0) / latencies.length
      : 0;

  return {
    label,
    vus,
    thinkTimeMs,
    durationSec: Number(elapsedSec.toFixed(2)),
    totalRequests,
    rps: Number((totalRequests / elapsedSec).toFixed(1)),
    mbPerSec: Number((totalBytes / (1024 * 1024) / elapsedSec).toFixed(2)),
    avgMs: Number(avg.toFixed(2)),
    p50Ms: Number(percentile(latencies, 50).toFixed(2)),
    p95Ms: Number(percentile(latencies, 95).toFixed(2)),
    p99Ms: Number(percentile(latencies, 99).toFixed(2)),
    maxMs: Number((latencies[latencies.length - 1] || 0).toFixed(2)),
    failedRequests,
    timeouts,
    errorRatePct: Number(
      ((failedRequests / Math.max(1, totalRequests)) * 100).toFixed(3)
    ),
    statusCounts,
    errorCounts,
    routeStats: Array.from(routeStats.entries()).map(([route, s]) => ({
      route,
      count: s.count,
      avgMs: Number((s.sum / s.count).toFixed(2)),
      errors: s.errors,
    })),
  };
}

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`${TARGET_URL}/`, { signal: AbortSignal.timeout(4000) });
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Target server did not respond at ${TARGET_URL}`);
}

async function main() {
  const envLabel = IS_LOCALHOST
    ? "LOCALHOST (Self-hosted test run — NOT production CDN capacity)"
    : "REMOTE / PRODUCTION TARGET";

  console.log(
    JSON.stringify({
      environment: envLabel,
      targetUrl: parsedUrl.origin,
      mode: MODE,
      routesTested: ROUTES.length,
      timestamp: new Date().toISOString(),
    })
  );

  let srv = null;
  if (MANAGED) {
    srv = spawn(
      "node",
      ["node_modules/next/dist/bin/next", "start", "-p", parsedUrl.port || "3087"],
      { stdio: ["ignore", "pipe", "pipe"] }
    );
  }

  try {
    await waitForServer();

    for (const r of ROUTES) {
      const res = await fetch(`${TARGET_URL}${r}`, { signal: AbortSignal.timeout(5000) });
      await res.arrayBuffer();
      if (!res.ok) {
        throw new Error(`Preflight failed on ${r}: HTTP ${res.status}`);
      }
    }

    await runStage(selectedPreset.warmupVus, selectedPreset.warmupMs, 50, "warmup");

    const results = [];
    for (const tier of selectedPreset.tiers) {
      const summary = await runStage(
        tier.vus,
        tier.durationMs,
        tier.thinkTimeMs,
        `${tier.vus}-VUs`
      );
      await new Promise((r) => setTimeout(r, 800));
      results.push(summary);
      console.log(
        JSON.stringify({
          environment: IS_LOCALHOST ? "LOCAL" : "PRODUCTION",
          tier: summary.label,
          vus: summary.vus,
          thinkTimeMs: summary.thinkTimeMs,
          durationSec: summary.durationSec,
          totalRequests: summary.totalRequests,
          rps: summary.rps,
          mbPerSec: summary.mbPerSec,
          avgMs: summary.avgMs,
          p50Ms: summary.p50Ms,
          p95Ms: summary.p95Ms,
          p99Ms: summary.p99Ms,
          maxMs: summary.maxMs,
          failedRequests: summary.failedRequests,
          timeouts: summary.timeouts,
          errorRatePct: summary.errorRatePct,
          statusCounts: summary.statusCounts,
          errorCounts: summary.errorCounts,
        })
      );
    }

    const last = results[results.length - 1];
    console.log(`=== PER-ROUTE AVG LATENCY AT MAX TIER (${last.vus} VUs) ===`);
    console.log(JSON.stringify(last.routeStats));
  } finally {
    if (srv) {
      try {
        srv.kill("SIGKILL");
      } catch {}
    }
  }
}

main().catch((err) => {
  console.error("LOAD TEST FAILED:", err);
  process.exit(1);
});
