---
last_mapped: 2026-05-12
---

# Structure

## Directory Layout

```
portfolio-worker/
├── worker.js          ← Application entry point + all content (504 lines)
├── wrangler.toml      ← Wrangler deployment config (4 lines)
└── HANDOFF.md         ← Deployment instructions and context
```

## File Breakdown

### `worker.js`

| Section | Lines | Description |
|---------|-------|-------------|
| `const HTML` declaration | 1 | Template literal open |
| `<head>` / `<style>` | 2–364 | Full CSS (variables, layout, animations) |
| `<nav>` | 368–375 | Navigation bar |
| `.hero` section | 379–390 | Hero with badge, h1, subtext, CTA buttons |
| `#work` section | 393–432 | 3 project cards with tags |
| `#about` section | 435–469 | Two-column: bio text + stat grid |
| `#contact` section | 472–478 | Contact box with mailto link |
| `<footer>` | 481–483 | Footer with Cloudflare credit |
| `<script>` | 484–491 | IntersectionObserver fade-in |
| Template literal close | 493 | `` `; `` |
| Worker export | 495–504 | Default export with fetch handler |

### `wrangler.toml`

```toml
name = "portfolio-landing"
main = "worker.js"
compatibility_date = "2025-01-01"
```

### `HANDOFF.md`

Human-readable deployment notes: deploy command, Cloudflare account details, content update guide, next steps.

## Key Locations for Content Updates

| What to change | Where to find it |
|----------------|-----------------|
| Name / tagline | `worker.js` lines ~381–388 |
| Project cards | `worker.js` lines ~399–431 |
| About text | `worker.js` lines ~440–448 |
| Stats (10+, 40+, etc.) | `worker.js` lines ~451–468 |
| Contact email | `worker.js` line ~476 |
| Color accent (`--accent`) | `worker.js` line ~15 |
| Worker name | `wrangler.toml` line 1 |
