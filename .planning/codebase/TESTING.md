---
last_mapped: 2026-05-12
---

# Testing

## Current State

**No tests exist.** There is no test framework, no test files, and no CI configuration.

## Testing Approach for This Architecture

For a Cloudflare Worker serving static HTML, meaningful testing options are:

### Unit Testing (Workers)

Cloudflare provides `@cloudflare/vitest-pool-workers` for testing Workers in a real V8 isolate environment:

```bash
npm install --save-dev vitest @cloudflare/vitest-pool-workers
```

What to test:
- Response status code is 200
- `Content-Type` header is `text/html;charset=UTF-8`
- `Cache-Control` header is present
- HTML body contains key landmark strings (e.g., `Michael Rose`, `#work`, `#about`)

### Visual / Manual Testing

Current approach: deploy and view in browser. Given content is static, this is reasonable.

### Linting

No linter configured. ESLint with `eslint-plugin-es` or Biome could be added if the project grows.

## Recommended Test Setup (if adding tests)

```
portfolio-worker/
├── src/
│   └── worker.js    ← (move from root)
├── test/
│   └── worker.test.js
├── package.json
└── vitest.config.js
```

## CI

No CI pipeline configured. A GitHub Actions workflow running `wrangler deploy --dry-run` on push would be a lightweight starting point.
