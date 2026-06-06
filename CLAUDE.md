# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev             # Start dev server at localhost:3000
pnpm build           # Production build
pnpm lint            # Run ESLint
pnpm format          # Prettier write (all files)
pnpm format:check    # Prettier check without writing
```

Pre-commit hooks (husky + lint-staged) automatically run `prettier --write` and `eslint --fix` on staged `*.{js,jsx,ts,tsx,json,css,md}` files.

## Architecture

Single-page portfolio built with **Next.js 16 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

**Page structure** (`app/page.tsx`): one scrollable page composing all sections in order — Navigation → Hero → TechMarquee → About → Skills → Experience → Projects → Contact — plus a fixed SVG film-grain overlay.

**All components** live in `app/components/`. Two are shared utilities:

- `ScrollReveal` — wraps content in a `<div class="reveal">` and adds `visible` via IntersectionObserver. Animations are purely CSS (see `globals.css`).
- `SectionHeader` — reusable section title pattern.

**Styling** is entirely Tailwind v4 with a custom design system defined in `app/globals.css` under `@theme`. Color tokens (`--color-canvas`, `--color-surface`, `--color-elevated`, `--color-primary`, `--color-secondary`, `--color-tertiary`, `--color-accent`, etc.) and named CSS classes (`.reveal`, `.nav-link`, `.experience-card`, `.project-card`, `.skill-pill`, `.hero-text`, etc.) are all defined there — do not add one-off inline color values; use these tokens.

**Fonts** (via `next/font/google`, loaded in `app/layout.tsx`):

- `--font-display` → Cormorant Garamond (serif, use class `font-display`)
- `--font-body` → Outfit (sans-serif, default body font)
- `--font-mono` → JetBrains Mono (monospace, use class `font-mono`)

**No tests** are currently configured.
