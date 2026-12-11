<p align="left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/logo-light.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./public/logo.svg" />
    <img alt="viralmarketingagency.xyz" src="./public/logo.svg" height="44" />
  </picture>
</p>

# viralmarketingagency.xyz

Editorial web platform, SEO/GEO research journal, interactive viral distribution calculators, and service architecture for **Viral Marketing Agency** (`viralmarketingagency.xyz`).

## Stack

- **Framework:** Next.js 15 (App Router, React 19, TypeScript)
- **Runtime & Package Manager:** Bun
- **Styling & UI:** Tailwind CSS v4 + shadcn/ui (Base UI primitives)
- **Motion:** Framer Motion (`prefers-reduced-motion` aware scroll reveals, drafting rules, and parallax image frames)
- **Content Layer:** File-backed Markdown + YAML frontmatter (`content/blog/`, `content/services/`, `content/work/`, `content/industries/`) and structured JSON (`content/authors.json`, `content/benchmarks.json`, `src/config/site.ts`)

## Brand Assets & Favicons

- `public/logo-mark.svg` — Standalone asymmetric propagation emblem
- `public/logo.svg` & `public/logo-light.svg` — Full horizontal lockups for light and dark surfaces
- `public/favicon.ico`, `public/favicon.svg`, `public/favicon-96x96.png`, `public/apple-touch-icon.png`, `public/web-app-manifest-192x192.png`, `public/web-app-manifest-512x512.png`, `public/site.webmanifest`

## Getting Started

```bash
bun install
cp .env.example .env.local
bun dev
```

## Production Build & Typecheck

```bash
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/next build
./node_modules/.bin/next start
```

## Key Routes

- `/` — Editorial homepage with featured research panel, capabilities index, interactive K-factor & creator seeding lab, campaign dossiers, methodology timeline, journal highlights, and FAQs
- `/services` & `/services/[slug]` — Five service pillar pages (`short-form-video`, `creator-seeding`, `viral-growth-loops`, `social-search-seo`, `cultural-launch-campaigns`)
- `/work` & `/work/[slug]` — Four representative campaign dossiers with industry filter
- `/blog`, `/blog/[slug]`, `/blog/category/[category]` — Eight SEO/GEO long-form essays with live search, sticky Table of Contents, reading progress bar, executive summaries, and synchronized `BlogPosting` + `FAQPage` JSON-LD
- `/industries` & `/industries/[slug]` — Vertical landing pages (`ai-and-saas`, `ecommerce-and-dtc`, `consumer-apps`)
- `/methodology` — 12-week execution timeline, 2026 short-form benchmark matrix, and transparent engagement structures
- `/tools` — Interactive K-Factor Simulator, Creator Seeding ROI Calculator, and Short-Form Hook Readiness Check
- `/about`, `/contact`, `/privacy`, `/terms`
- Technical SEO & GEO endpoints: `/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt`, `/opengraph-image`
- API endpoints: `POST /api/contact`, `POST /api/newsletter`
