---
last_mapped: 2026-05-12
---

# Concerns

## Placeholder Content

**Severity: High** — project is not production-ready until resolved.

The `#work` section contains placeholder cards:
- "Project Alpha" — fabricated SaaS metrics
- "Design System" — fabricated team impact
- "Edge API" — fabricated request volume

These must be replaced with real project descriptions before the site goes live.

**Files:** `worker.js` lines 399–431

---

## No package.json / Dependency Management

**Severity: Medium**

No `package.json` means:
- No lockfile — `npx wrangler deploy` installs whatever version of Wrangler is current at deploy time
- No `scripts` for consistent deploy commands
- No way to pin Wrangler version across environments

**Fix:** `npm init -y && npm install --save-dev wrangler` then use `npx wrangler` from a local install.

---

## Monolithic Single File

**Severity: Low / By Design**

All HTML, CSS, and JS are inline in `worker.js`. This is intentional for a simple portfolio page but becomes a maintenance burden if the page grows significantly.

**Threshold:** If the file exceeds ~1000 lines or requires a build process (e.g., minification, image optimization), split into `src/` with a build step.

---

## No Custom Domain

**Severity: Low**

Live URL will be `https://portfolio-landing.<subdomain>.workers.dev` until a custom domain is configured in the Cloudflare dashboard.

**Action:** Cloudflare dashboard → Workers → portfolio-landing → Custom Domains → Add `michaelrose.uk`

---

## Cache-Control During Development

**Severity: Low**

`Cache-Control: public, max-age=3600` means Cloudflare edge nodes cache the page for 1 hour. During active development, changes may not appear immediately after deploy.

**Fix for dev:** Temporarily use `Cache-Control: no-cache` or use `wrangler dev` for local iteration.

---

## No Error Handling

**Severity: Low**

The fetch handler has no try/catch. An unhandled exception during HTML generation would return a 500 with no user-facing message. For a static string response this is unlikely but worth noting if the handler grows.

---

## No Security Headers

**Severity: Low**

The response only sets `Content-Type` and `Cache-Control`. Production hardening would add:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Content-Security-Policy`
