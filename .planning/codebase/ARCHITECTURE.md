---
last_mapped: 2026-05-12
---

# Architecture

## Pattern

Single-file serverless function. No layers, no abstractions — one ES module exports one fetch handler that returns one HTML response.

```
Browser → Cloudflare Edge → worker.js fetch() → Response(HTML)
```

## Entry Point

`worker.js` — exports a default object with a single `fetch` handler:

```js
export default {
  async fetch(request) {
    return new Response(HTML, { headers: { ... } });
  }
};
```

## Data Flow

```
HTTP Request (any method, any path)
  └─→ fetch handler
        └─→ const HTML (template literal, ~504 lines)
              └─→ Response with Content-Type: text/html
```

- No request routing
- No auth
- No database reads
- No external fetches
- Request object is received but not read

## HTML Page Structure (inline in worker.js)

```
<head>
  <style>  ← All CSS inline (CSS custom properties + media queries)
</head>
<body>
  <nav>          ← Fixed top nav with logo + links
  <main>
    .hero        ← Full-viewport hero section
    #work        ← Project card grid (3 placeholder cards)
    #about       ← Two-column layout: text + stat grid
    #contact     ← Centered contact box with mailto CTA
  </main>
  <footer>
  <script>       ← IntersectionObserver for scroll fade-ins
</body>
```

## Animations

- CSS `@keyframes pulse` — animated dot in the "Available" badge
- JS `IntersectionObserver` — adds `.visible` class to `.fade-up` elements on scroll
- CSS `transition` — hover lift effects on cards and buttons

## Scalability Boundary

Current architecture supports only static content. Any dynamic requirement (contact form submissions, CMS-driven content, visitor analytics) requires either:
- Adding a KV/D1 binding to `wrangler.toml`
- Splitting content into a build step (e.g., Hono router + separate template files)
