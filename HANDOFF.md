# Portfolio Landing Page — Cloudflare Worker

## What was built

A personal/portfolio landing page (`worker.js`) served directly from a **Cloudflare Worker** — zero cold start, global CDN, free tier.

The page includes:
- Hero section with name, tagline, and CTA buttons
- "Selected work" project cards with tech tags
- About section with animated stat counters
- Contact section
- Scroll-triggered fade-in animations
- Dark theme with purple accent and grid background

## Files

```
portfolio-worker/
├── worker.js       ← The Worker: serves the full HTML page on every request
└── wrangler.toml   ← Wrangler config: worker name is "portfolio-landing"
```

## What's left to do — one command

The deploy was blocked because the Cowork sandbox has restricted network access. Run this in your terminal to go live:

```bash
cd ~/dev/michaelrose.uk/portfolio-worker
CLOUDFLARE_API_TOKEN=<your-token> npx wrangler deploy
```

Your token was already created with **Edit Cloudflare Workers** permissions. Once deployed, Cloudflare will print a live URL like:

```
https://portfolio-landing.<your-subdomain>.workers.dev
```

## Cloudflare account

- **Account name:** Private Apple Address
- **Account ID:** fda88674a0aadd965ed8c886bfcf6cf9
- **Worker name:** `portfolio-landing`

## Customising the page

All content is inline in `worker.js` inside the `HTML` template literal. Search for:
- `Michael Rose` — to update the name
- `Project Alpha`, `Design System`, `Edge API` — placeholder project cards to replace
- `hello@michaelrose.uk` — the contact email link
- The `stat-grid` section — to update the numbers

## Next steps (optional)

- Add a custom domain via Cloudflare dashboard → Workers → portfolio-landing → Custom Domains
- Split content into a `src/` directory and use a build step if the page grows
- Add Cloudflare D1 or KV if you need dynamic data later
