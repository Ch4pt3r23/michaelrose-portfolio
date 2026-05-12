---
last_mapped: 2026-05-12
---

# Integrations

## Cloudflare Platform

| Service | Usage |
|---------|-------|
| Cloudflare Workers | Runtime — fetch handler in `worker.js` |
| Wrangler CLI | Deployment tool (`npx wrangler deploy`) |
| Cloudflare CDN | Automatic edge caching via `Cache-Control` header |

**Account ID:** `fda88674a0aadd965ed8c886bfcf6cf9`
**Worker name:** `portfolio-landing`
**Live URL pattern:** `https://portfolio-landing.<subdomain>.workers.dev`

## External APIs

None. The worker serves a fully static HTML page with no dynamic data fetching.

## Email

- Contact link points to `mailto:hello@michaelrose.uk` — no form backend, opens native mail client.

## Asset CDN

- No external CDN for fonts/icons — uses system fonts (`Inter`, `system-ui`, `-apple-system`)
- No external script imports

## Future Integration Points

- `D1` — Cloudflare SQLite if dynamic data needed
- `KV` — Cloudflare key-value if config/content needs updating without redeploy
- Custom domain — configured via Cloudflare dashboard → Workers → portfolio-landing → Custom Domains
