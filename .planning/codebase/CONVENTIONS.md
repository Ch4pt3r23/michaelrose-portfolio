---
last_mapped: 2026-05-12
---

# Conventions

## Language Style

- **Module format:** ES2022 modules (`export default { ... }`)
- **Async pattern:** `async fetch(request)` — async handler even though no awaits needed
- **Strings:** Template literals for multi-line HTML content
- **No TypeScript** — plain JavaScript

## CSS Conventions

- **Custom properties:** All design tokens in `:root` (e.g., `--accent`, `--surface`, `--bg`)
- **BEM-lite naming:** Semantic class names (`card`, `card-icon`, `tag-row`, `stat-grid`)
- **Responsive breakpoint:** Single breakpoint at `700px` (`@media (max-width: 700px)`)
- **Animation:** CSS transitions for hover states, `@keyframes` for persistent animations, JS `IntersectionObserver` for scroll reveals
- **Spacing:** `rem`-based throughout, `clamp()` for fluid typography

## HTML Conventions

- Semantic sectioning: `<nav>`, `<main>`, `<section>`, `<footer>`
- IDs used for anchor navigation: `#work`, `#about`, `#contact`
- Classes used for styling: `.hero`, `.card`, `.btn`, `.badge`
- Inline SVG-free — uses emoji as icons (`🚀`, `✦`, `⚡`)

## Color System

| Variable | Value | Use |
|----------|-------|-----|
| `--bg` | `#0a0a0f` | Page background |
| `--surface` | `#13131a` | Card / section background |
| `--border` | `#1e1e2e` | Border color |
| `--accent` | `#7c6af7` | Purple primary |
| `--accent2` | `#a78bfa` | Purple lighter |
| `--text` | `#e2e8f0` | Body text |
| `--muted` | `#64748b` | Secondary text |

## Naming Patterns

- Utility classes: `.fade-up`, `.visible`
- Component classes: `.btn`, `.btn-primary`, `.btn-secondary`
- Layout classes: `.grid-3`, `.about-inner`, `.stat-grid`
- State: `.visible` added by JS when element enters viewport
