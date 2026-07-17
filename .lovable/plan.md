## Changes

### 1. Hero banner

- Upload the first uploaded image (Amla churna jars on black/green split background) via `lovable-assets` and use it as the new hero background in `src/components/Home.tsx`, replacing the current gradient + product-grid hero.
- Keep the tagline/CTA overlay on the dark left half so text stays readable.

### 2. Brand color swap

- In `src/styles.css`, replace primary green `#154F27` (currently expressed as `oklch(0.38 0.09 150)`) with `#8BAC07`. Update `--primary` and `--ring` tokens so every button, link, badge, and header accent updates in one place.

### 3. Mobile header fix

- In `src/components/Header.tsx`, restructure mobile top row into a single line: `logo | search (flex-1) | wishlist | cart | menu`.
- Remove the separate mobile search block below.
- Hide phone/account/login on mobile; keep them ≥ md.
- Use `grid-cols-[auto_1fr_auto]` with `min-w-0` on the search wrapper and `shrink-0` on logo + icon cluster so nothing overflows on 360px screens.

### 4. Schema (SEO)

- Product schema already exists on `src/routes/products.$slug.tsx`. Extend it to also emit a **FAQPage** / **HowTo** style "benefits" schema derived from the product's `description` + `usage` fields (as a list of benefits). Emit both JSON-LD blocks from the same route `head().scripts`.

### 5. Images on Vercel/Netlify

Root cause: assets are served from `/__l5e/assets-v1/...`, a Lovable-only path. On Vercel/Netlify that path 404s, so no product/logo/hero image renders.

Fix: add a rewrite so any request to `/__l5e/*` proxies to the Lovable asset CDN.

- `vercel.json` — add `rewrites: [{ source: "/__l5e/:path*", destination: "https://cdn.lovable.dev/__l5e/:path*" }]`
- `netlify.toml` (or `public/_redirects`) — add `/__l5e/*  https://cdn.lovable.dev/__l5e/:splat  200`

I'll verify the correct upstream host from the current preview's asset response before writing the config (may be `lovable.app` project origin rather than `cdn.lovable.dev`).

## Question

The **second uploaded image** — you said "second image or hero banner pr set kr do". Do you want:

- (a) only the **first image** (Amla jars) as the hero, OR yes
- (b) both first + second image as alternating/rotating hero slides?

I'll assume (a) unless you say otherwise.