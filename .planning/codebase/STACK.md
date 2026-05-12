---
last_mapped: 2026-05-12
---

# Stack

## Runtime

| Layer | Technology |
|-------|------------|
| Runtime | Cloudflare Workers (V8 isolates) |
| Language | JavaScript (ES2022 module) |
| Deployment | Wrangler CLI (`npx wrangler deploy`) |
| Hosting | Cloudflare global CDN edge network |

## Application

| Concern | Approach |
|---------|----------|
| HTML | Inline template literal in `worker.js` |
| CSS | Inline `<style>` block inside HTML string |
| JavaScript | Inline `<script>` block inside HTML string |
| Routing | None — single route, all requests return the same page |

## Configuration

- `wrangler.toml` — Worker name `portfolio-landing`, entry `worker.js`, compatibility date `2025-01-01`
- No `package.json` — no npm dependencies
- No build step — worker.js is deployed directly

## Response Headers

- `Content-Type: text/html;charset=UTF-8`
- `Cache-Control: public, max-age=3600` (1-hour CDN cache)

## Key Design Choices

- Zero dependencies — everything is inline in one file
- No cold starts — V8 isolates start in <1ms
- Global distribution out of the box via Cloudflare edge
