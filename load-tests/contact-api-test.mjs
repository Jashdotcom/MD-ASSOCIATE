import net from "node:net";
import http from "node:http";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { performance } from "node:perf_hooks";

const APP_PORT_PRIMARY = 3091; // Resend primary + Upstash Redis mock
const APP_PORT_GMAIL = 3092; // Gmail fallback + Upstash Redis mock
const APP_PORT_UNCONFIGURED = 3093; // Missing email creds + Upstash unavailable in prod
const MOCK_SMTP_PORT = 10265;
const MOCK_REDIS_PORT = 10266;
const MOCK_RESEND_PORT = 10267;

function startMockSmtpServer(state) {
  const sockets = new Set();
  const server = net.createServer((socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
    socket.on("error", () => {});
    socket.write("220 mock-smtp.local ESMTP Ready\r\n");
    let inData = false;
    let buffer = "";

    socket.on("data", (chunk) => {
      if (state.failNext) {
        socket.write("421 Service not available\r\n");
        socket.end();
        return;
      }

      buffer += chunk.toString("utf8");
      while (true) {
        if (inData) {
          const endIdx = buffer.indexOf("\r\n.\r\n");
          if (endIdx === -1) break;
          buffer = buffer.slice(endIdx + 5);
          inData = false;
          state.emailsReceived += 1;
          setTimeout(() => {
            if (!socket.destroyed) socket.write("250 2.0.0 Ok: queued cleanly\r\n");
          }, state.delayMs);
        } else {
          const nlIdx = buffer.indexOf("\r\n");
          if (nlIdx === -1) break;
          const line = buffer.slice(0, nlIdx);
          buffer = buffer.slice(nlIdx + 2);
          const upper = line.toUpperCase();

          if (upper.startsWith("EHLO") || upper.startsWith("HELO")) {
            socket.write("250-mock-smtp.local\r\n250 AUTH PLAIN LOGIN\r\n");
          } else if (upper.startsWith("AUTH PLAIN")) {
            socket.write("235 2.7.0 Authentication successful\r\n");
          } else if (upper.startsWith("AUTH LOGIN")) {
            socket.write("334 VXNlcm5hbWU6\r\n");
          } else if (upper.startsWith("MAIL FROM") || upper.startsWith("RCPT TO")) {
            socket.write("250 2.1.0 Ok\r\n");
          } else if (upper === "DATA") {
            inData = true;
            socket.write("354 End data with <CR><LF>.<CR><LF>\r\n");
          } else if (upper === "QUIT") {
            socket.write("221 2.0.0 Bye\r\n");
            socket.end();
          } else if (upper === "NOOP" || upper === "RSET") {
            socket.write("250 2.0.0 Ok\r\n");
          } else {
            socket.write("235 2.7.0 Authentication successful\r\n");
          }
        }
      }
    });
  });

  return new Promise((resolve) => {
    server.listen(MOCK_SMTP_PORT, "127.0.0.1", () =>
      resolve({
        server,
        closeAll: () => {
          for (const s of sockets) {
            try { s.destroy(); } catch {}
          }
          server.close();
        },
      })
    );
  });
}

function startMockUpstashRedis(state) {
  const store = new Map();

  const server = http.createServer((req, res) => {
    if (state.failNext) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Simulated Redis outage" }));
      return;
    }

    if (req.method !== "POST" || req.url !== "/pipeline") {
      res.writeHead(404);
      res.end();
      return;
    }

    let body = "";
    req.on("data", (c) => {
      body += c.toString("utf8");
    });
    req.on("end", () => {
      state.pipelineCalls += 1;
      const cmds = JSON.parse(body);
      const now = Date.now();
      const out = cmds.map((cmd) => {
        const op = String(cmd[0]).toUpperCase();
        const key = String(cmd[1]);
        if (op === "INCR") {
          const entry = store.get(key);
          if (!entry || entry.expiresAt <= now) {
            store.set(key, { val: 1, expiresAt: now + 600000 });
            return { result: 1 };
          }
          entry.val += 1;
          return { result: entry.val };
        }
        if (op === "PTTL") {
          const entry = store.get(key);
          if (!entry || entry.expiresAt <= now) return { result: -2 };
          return { result: Math.max(1, entry.expiresAt - now) };
        }
        if (op === "PEXPIRE") {
          const ttl = Number(cmd[2]) || 600000;
          const entry = store.get(key);
          if (entry) entry.expiresAt = now + ttl;
          return { result: 1 };
        }
        return { result: 0 };
      });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(out));
    });
  });

  return new Promise((resolve) => {
    server.listen(MOCK_REDIS_PORT, "127.0.0.1", () =>
      resolve({
        server,
        reset: () => store.clear(),
      })
    );
  });
}

function startMockResendServer(state) {
  const server = http.createServer((req, res) => {
    if (req.method !== "POST" || req.url !== "/emails") {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Not found" }));
      return;
    }

    let body = "";
    req.on("data", (c) => {
      body += c.toString("utf8");
    });
    req.on("end", () => {
      state.calls += 1;
      if (state.failNext) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            name: "internal_server_error",
            statusCode: 500,
            message: "Simulated Resend upstream failure",
          })
        );
        return;
      }

      const parsed = JSON.parse(body);
      state.lastPayload = {
        from: parsed.from,
        to: parsed.to,
        replyTo: parsed.reply_to,
        subject: parsed.subject,
        hasHtml: Boolean(parsed.html),
        hasText: Boolean(parsed.text),
        authHeaderOk: String(req.headers.authorization || "").startsWith("Bearer "),
        hasIdempotencyKey: Boolean(req.headers["idempotency-key"]),
      };

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ id: `mock-resend-id-${state.calls}` }));
    });
  });

  return new Promise((resolve) => {
    server.listen(MOCK_RESEND_PORT, "127.0.0.1", () => resolve(server));
  });
}

async function waitForServer(url) {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Server failed to become ready at " + url);
}

function validPayload(idx = 0) {
  return {
    fullName: `Load Test User ${idx}`,
    businessName: "Test MSME Pvt Ltd",
    email: `tester.${idx}@example.com`,
    mobile: "9820011223",
    serviceRequired: "Accounting & Financial Reporting",
    message:
      "Automated test enquiry checking validation, Upstash Redis rate limiting, Resend primary, and Gmail fallback.",
  };
}

async function main() {
  const smtpState = { emailsReceived: 0, delayMs: 2, failNext: false };
  const redisState = { pipelineCalls: 0, failNext: false };
  const resendState = { calls: 0, failNext: false, lastPayload: null };

  const smtpServer = await startMockSmtpServer(smtpState);
  const redisServer = await startMockUpstashRedis(redisState);
  const resendServer = await startMockResendServer(resendState);

  const primaryBaseUrl = `http://127.0.0.1:${APP_PORT_PRIMARY}`;
  const gmailBaseUrl = `http://127.0.0.1:${APP_PORT_GMAIL}`;
  const unconfiguredBaseUrl = `http://127.0.0.1:${APP_PORT_UNCONFIGURED}`;

  const srvPrimary = spawn(
    "node",
    ["node_modules/next/dist/bin/next", "start", "-p", String(APP_PORT_PRIMARY)],
    {
      env: {
        ...process.env,
        RESEND_API_KEY: "re_mock_test_key_12345",
        RESEND_FROM_EMAIL: "MD & ASSOCIATE <noreply@test-domain.example>",
        RESEND_BASE_URL: `http://127.0.0.1:${MOCK_RESEND_PORT}`,
        CONTACT_EMAIL: "md.associate1717@gmail.com",
        // Keep Gmail SMTP configured simultaneously to prove Resend never auto-falls back on error!
        SMTP_HOST: "127.0.0.1",
        SMTP_PORT: String(MOCK_SMTP_PORT),
        SMTP_SECURE: "false",
        SMTP_USER: "audit@localhost.test",
        SMTP_PASS: "mock-test-password",
        UPSTASH_REDIS_REST_URL: `http://127.0.0.1:${MOCK_REDIS_PORT}`,
        UPSTASH_REDIS_REST_TOKEN: "mock-upstash-token",
        ALLOW_IN_MEMORY_RATE_LIMIT: "false",
      },
      stdio: ["ignore", "pipe", "pipe"],
    }
  );

  const srvGmail = spawn(
    "node",
    ["node_modules/next/dist/bin/next", "start", "-p", String(APP_PORT_GMAIL)],
    {
      env: {
        ...process.env,
        VERCEL: "1",
        RESEND_API_KEY: "",
        RESEND_FROM_EMAIL: "",
        SMTP_HOST: "127.0.0.1",
        SMTP_PORT: String(MOCK_SMTP_PORT),
        SMTP_SECURE: "false",
        SMTP_USER: "audit@localhost.test",
        SMTP_PASS: "mock-test-password",
        CONTACT_EMAIL: "md.associate1717@gmail.com",
        UPSTASH_REDIS_REST_URL: `http://127.0.0.1:${MOCK_REDIS_PORT}`,
        UPSTASH_REDIS_REST_TOKEN: "mock-upstash-token",
        ALLOW_IN_MEMORY_RATE_LIMIT: "false",
      },
      stdio: ["ignore", "pipe", "pipe"],
    }
  );

  const srvUnconfigured = spawn(
    "node",
    ["node_modules/next/dist/bin/next", "start", "-p", String(APP_PORT_UNCONFIGURED)],
    {
      env: {
        ...process.env,
        RESEND_API_KEY: "",
        RESEND_FROM_EMAIL: "",
        SMTP_USER: "",
        SMTP_PASS: "",
        GMAIL_USER: "",
        GMAIL_APP_PASSWORD: "",
        UPSTASH_REDIS_REST_URL: "",
        UPSTASH_REDIS_REST_TOKEN: "",
        ALLOW_IN_MEMORY_RATE_LIMIT: "false",
      },
      stdio: ["ignore", "pipe", "pipe"],
    }
  );

  try {
    await Promise.all([
      waitForServer(`${primaryBaseUrl}/contact`),
      waitForServer(`${gmailBaseUrl}/contact`),
      waitForServer(`${unconfiguredBaseUrl}/contact`),
    ]);

    // 1. Fail-closed rate limit protection in production when Upstash is unconfigured (503)
    const unconfRes = await fetch(`${unconfiguredBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.99" },
      body: JSON.stringify(validPayload(1)),
    });
    assert.equal(unconfRes.status, 503);
    console.log("1_ProdMissingRedisFailClosed:", { status: unconfRes.status });

    // 2. Input validation & payload cap checks
    const badJson = await fetch(`${primaryBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.1.1" },
      body: "{bad json",
    });
    assert.equal(badJson.status, 400);

    const oversized = await fetch(`${primaryBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.1.2" },
      body: JSON.stringify({ ...validPayload(2), message: "x".repeat(40000) }),
    });
    assert.equal(oversized.status, 413);

    const invalidFields = await fetch(`${primaryBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.1.3" },
      body: JSON.stringify({
        fullName: "A",
        email: "invalid-email",
        mobile: "123",
        serviceRequired: "Unknown",
        message: "short",
      }),
    });
    assert.equal(invalidFields.status, 400);

    const honeypotTriggered = await fetch(`${primaryBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.1.4" },
      body: JSON.stringify({ ...validPayload(3), website: "https://spam-bot.example" }),
    });
    assert.equal(honeypotTriggered.status, 400);
    assert.equal(resendState.calls, 0);

    console.log("2_ValidationChecks:", {
      badJson: badJson.status,
      oversized: oversized.status,
      invalidFields: invalidFields.status,
      honeypot: honeypotTriggered.status,
    });

    // 3. Resend primary delivery success + zero Gmail SMTP calls
    smtpState.emailsReceived = 0;
    resendState.calls = 0;
    const resendOk = await fetch(`${primaryBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "198.51.100.10" },
      body: JSON.stringify(validPayload(10)),
    });
    assert.equal(resendOk.status, 200);
    assert.equal(resendState.calls, 1);
    assert.equal(smtpState.emailsReceived, 0, "SMTP must not run when Resend succeeds");
    assert.equal(resendState.lastPayload.to[0], "md.associate1717@gmail.com");
    assert.equal(resendState.lastPayload.authHeaderOk, true);
    assert.equal(resendState.lastPayload.hasIdempotencyKey, true);
    console.log("3_ResendPrimarySuccess:", {
      status: resendOk.status,
      resendCalls: resendState.calls,
      smtpCalls: smtpState.emailsReceived,
      payloadMeta: resendState.lastPayload,
    });

    // 4. Resend failure -> 502 error AND ZERO duplicate Gmail SMTP fallback!
    resendState.failNext = true;
    smtpState.emailsReceived = 0;
    resendState.calls = 0;
    const resendFail = await fetch(`${primaryBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "198.51.100.11" },
      body: JSON.stringify(validPayload(11)),
    });
    const resendFailJson = await resendFail.json();
    assert.equal(resendFail.status, 502);
    assert.equal(resendState.calls, 1);
    assert.equal(
      smtpState.emailsReceived,
      0,
      "Gmail SMTP MUST NOT run automatically after a Resend failure"
    );
    assert.ok(resendFailJson.error.includes("email delivery error"));
    resendState.failNext = false;
    console.log("4_ResendFailureNoDuplicateFallback:", {
      status: resendFail.status,
      resendCalls: resendState.calls,
      smtpCalls: smtpState.emailsReceived,
    });

    // 5. Gmail SMTP fallback + Vercel multi-visitor isolation + spoof block + Gmail failure test
    smtpState.emailsReceived = 0;
    resendState.calls = 0;
    redisServer.reset();

    // Visitor A on Vercel (x-vercel-forwarded-for = 203.0.113.10) tries to spoof cf-connecting-ip & x-forwarded-for across 6 requests
    const vercelVisitorA = [];
    for (let i = 1; i <= 6; i++) {
      const r = await fetch(`${gmailBaseUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-vercel-forwarded-for": "203.0.113.10",
          "cf-connecting-ip": `9.9.9.${i}`,
          "x-forwarded-for": `8.8.8.${i}`,
        },
        body: JSON.stringify(validPayload(900 + i)),
      });
      vercelVisitorA.push(r.status);
    }
    assert.deepEqual(vercelVisitorA, [200, 200, 200, 200, 200, 429]);

    // Visitor B on Vercel (different x-vercel-forwarded-for = 203.0.113.11) must have an independent bucket!
    const vercelVisitorB = await fetch(`${gmailBaseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-vercel-forwarded-for": "203.0.113.11",
      },
      body: JSON.stringify(validPayload(999)),
    });
    assert.equal(vercelVisitorB.status, 200);
    assert.equal(smtpState.emailsReceived, 6);
    assert.equal(resendState.calls, 0);

    // Gmail SMTP failure must return 502 error (never false 200)
    smtpState.failNext = true;
    const gmailFail = await fetch(`${gmailBaseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-vercel-forwarded-for": "203.0.113.12",
      },
      body: JSON.stringify(validPayload(998)),
    });
    const gmailFailBody = await gmailFail.json();
    assert.equal(gmailFail.status, 502);
    assert.equal(gmailFailBody.ok, false);
    assert.ok(gmailFailBody.error.includes("email delivery error"));
    smtpState.failNext = false;

    console.log("5_GmailAndVercelChecks:", {
      visitorAStatuses: vercelVisitorA,
      visitorBStatus: vercelVisitorB.status,
      gmailFailureStatus: gmailFail.status,
      gmailFailureOk: gmailFailBody.ok,
      smtpCalls: smtpState.emailsReceived,
      resendCalls: resendState.calls,
    });

    // 6. Anti-spoof headers + Upstash IP rate limit (15 simultaneous -> 5 allow, 10 429)
    // Spoofed CF-Connecting-IP, X-Vercel-Forwarded-For, and leftmost X-Forwarded-For must ALL be ignored on generic host
    redisServer.reset();
    resendState.calls = 0;
    const ipBurst = await Promise.all(
      Array.from({ length: 15 }, (_, i) =>
        fetch(`${primaryBaseUrl}/api/contact`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "cf-connecting-ip": `8.8.8.${i + 1}`,
            "x-vercel-forwarded-for": `9.9.9.${i + 1}`,
            "x-forwarded-for": `1.2.3.${i + 1}, 203.0.113.55`,
          },
          body: JSON.stringify(validPayload(200 + i)),
        }).then((r) => r.status)
      )
    );
    assert.equal(ipBurst.filter((s) => s === 200).length, 5);
    assert.equal(ipBurst.filter((s) => s === 429).length, 10);
    assert.equal(resendState.calls, 5);
    console.log("6_AntiSpoofAndIpRateLimit15:", {
      okCount: ipBurst.filter((s) => s === 200).length,
      limitedCount: ipBurst.filter((s) => s === 429).length,
      resendCalls: resendState.calls,
    });

    // 7. Per-email rate limit (3 allow, 3 429 across different real IPs)
    resendState.calls = 0;
    const emailBurst = await Promise.all(
      Array.from({ length: 6 }, (_, i) =>
        fetch(`${primaryBaseUrl}/api/contact`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": `198.51.100.${50 + i}`,
          },
          body: JSON.stringify({ ...validPayload(300), email: "shared@example.com" }),
        }).then((r) => r.status)
      )
    );
    assert.equal(emailBurst.filter((s) => s === 200).length, 3);
    assert.equal(emailBurst.filter((s) => s === 429).length, 3);
    console.log("7_EmailRateLimit6:", {
      okCount: emailBurst.filter((s) => s === 200).length,
      limitedCount: emailBurst.filter((s) => s === 429).length,
    });

    // 8. Redis outage fails safely (503, never silently unlimited)
    redisState.failNext = true;
    resendState.calls = 0;
    const redisDown = await fetch(`${primaryBaseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "198.51.100.222" },
      body: JSON.stringify(validPayload(400)),
    });
    assert.equal(redisDown.status, 503);
    assert.equal(resendState.calls, 0);
    redisState.failNext = false;
    console.log("8_RedisFailureFailClosed:", {
      status: redisDown.status,
      resendCalls: resendState.calls,
    });

    // 9. Sustained 25-VU Contact API concurrency against mock Resend + mock Upstash
    redisServer.reset();
    resendState.calls = 0;
    const VUS = 25;
    const DURATION_MS = 5000;
    const latencies = [];
    const statuses = {};
    const endAt = performance.now() + DURATION_MS;
    let seq = 1000;
    const tStart = performance.now();

    await Promise.all(
      Array.from({ length: VUS }, () =>
        (async () => {
          while (performance.now() < endAt) {
            const id = ++seq;
            const ip = `172.16.${Math.floor(id / 250) % 250}.${(id % 250) + 1}`;
            const t0 = performance.now();
            const r = await fetch(`${primaryBaseUrl}/api/contact`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-forwarded-for": ip,
              },
              body: JSON.stringify(validPayload(id)),
            });
            latencies.push(performance.now() - t0);
            statuses[r.status] = (statuses[r.status] || 0) + 1;
          }
        })()
      )
    );

    const elapsed = (performance.now() - tStart) / 1000;
    latencies.sort((a, b) => a - b);
    const pct = (p) =>
      Number(
        latencies[Math.min(latencies.length - 1, Math.ceil((p / 100) * latencies.length) - 1)].toFixed(2)
      );
    const avg = Number(
      (latencies.reduce((a, b) => a + b, 0) / latencies.length).toFixed(2)
    );
    console.log("9_ContactApiLoad25VUs:", {
      vus: VUS,
      durationSec: Number(elapsed.toFixed(2)),
      totalRequests: latencies.length,
      rps: Number((latencies.length / elapsed).toFixed(1)),
      avgMs: avg,
      p50Ms: pct(50),
      p95Ms: pct(95),
      p99Ms: pct(99),
      statuses,
      mockResendDeliveries: resendState.calls,
    });
  } finally {
    try { srvPrimary.kill("SIGKILL"); } catch {}
    try { srvGmail.kill("SIGKILL"); } catch {}
    try { srvUnconfigured.kill("SIGKILL"); } catch {}
    smtpServer.closeAll();
    redisServer.server.close();
    resendServer.close();
  }
}

main().catch((err) => {
  console.error("CONTACT API SUITE FAILED:", err);
  process.exit(1);
});
