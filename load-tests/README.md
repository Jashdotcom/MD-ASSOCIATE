# MD & ASSOCIATE — Load Testing & Contact API Verification Guide

> **Safety Rule:** Never run stress tests against production without explicit authorization. `run-load-test.mjs` never hits `POST /api/contact`, so zero real emails are ever sent during public-route load tests. Remote/production targets require `--confirm-production` and block aggressive `--mode=local` stress tiers.

---

## 1. Prerequisites

Build the production Next.js output first when testing locally:

```bash
npm run build
```

---

## 2. Local Testing Commands

### A. Full-Site Local Load Test (10 -> 250 VUs)
Automatically starts `next start -p 3087`, warms routes, runs `10`, `25`, `50`, `100`, and `250` VUs across all 18 public endpoints, and shuts down cleanly:

```bash
node load-tests/run-load-test.mjs --managed --mode=local
```

Or against an already-running local server:

```bash
TARGET_URL=http://127.0.0.1:3000 node load-tests/run-load-test.mjs --mode=local
```

### B. Isolated Contact API Verification & Load Test (Mocked Resend + Mocked Gmail SMTP + Mocked Upstash Redis)
Verifies missing env fail-closed (`503`), input/size validation (`400`/`413`), Resend primary delivery (`200`), Resend failure without duplicate SMTP fallback (`502`), Gmail fallback (`200`), anti-spoof IP rate limits (`429`), email rate limits (`429`), Redis outage fail-closed (`503`), and `25`-VU API throughput without sending real emails:

```bash
node load-tests/contact-api-test.mjs
```

---

## 3. Production Testing Commands (Requires Authorization)

> Always replace `https://your-production-domain.com` with your actual deployed URL.

### A. Production Smoke Test (Safe — 2 VUs, 4s, 200ms think-time)
Verifies all public routes, static assets, SSL/CDN headers, and image optimizer responses gently:

```bash
node load-tests/run-load-test.mjs --url=https://your-production-domain.com --mode=smoke --confirm-production
```

*(PowerShell: `node load-tests/run-load-test.mjs --url=https://your-production-domain.com --mode=smoke --confirm-production`)*

### B. Controlled Production Load Test (5 -> 10 -> 20 VUs, 200–250ms think-time)
Measures real CDN + edge latency gently without overwhelming serverless quotas:

```bash
node load-tests/run-load-test.mjs --url=https://your-production-domain.com --mode=prod-controlled --confirm-production
```
