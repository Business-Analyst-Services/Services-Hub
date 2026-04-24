# Services-Hub — Claude Context

This is the marketing site (and future home of the BA Services marketplace platform) for **Business Analyst Services**. Built and maintained by Chandler Packard / PATH for client Chale.

**Engagement docs (authoritative):** `~/PATH/clients/Chale/` — STATUS.md, build-spec/, decisions.md, sessions/.

---

## Stack

- **Next.js 16** (App Router, RSC, Cache Components, PPR)
- **Tailwind CSS 4** + **shadcn/ui** (`base-nova` preset, Radix primitives)
- **TypeScript 5**, strict
- **MDX + typed TS data + Zod** for content (no CMS in v1)
- **Resend** for contact form email
- **Vercel** deployment under `packard-collective` team

Node 22+, pnpm 10+. `pnpm install && pnpm dev`.

---

## Architecture

```
apps/web/src/
├── app/             # Next.js App Router routes
├── components/
│   ├── ui/          # shadcn primitives (don't hand-edit; regenerate via shadcn CLI)
│   ├── site/        # SiteHeader, SiteFooter, MobileNav, BrandMark, IllustrativeRibbon
│   ├── seo/         # OrganizationJsonLd, JsonLd
│   └── blocks/      # 15 reusable page blocks (Hero, FeatureCards, etc.)
├── content/         # All copy + structured data lives here
│   ├── site.ts                  # Global config (nav, footer, contact)
│   ├── schemas.ts               # Zod schemas for every collection
│   ├── differentiators/         # 5 org-facing services (TS data)
│   ├── capability-tracks/       # 6 BA-facing capability tracks (TS data)
│   ├── testimonials/            # TS data
│   ├── events/                  # TS data
│   ├── case-studies/            # TS data
│   ├── alert-examples/          # TS data
│   ├── reports/                 # TS data
│   ├── team/                    # TS data
│   └── blog/                    # MDX posts
└── lib/
    ├── content.ts   # Centralised loader API
    ├── seo.ts       # Metadata + JSON-LD helpers
    ├── icons.tsx    # Icon-slug → Lucide icon mapping
    └── utils.ts     # cn() for class merging
```

### Content design principles

1. **Co-located by collection, not by page.** A testimonial is a testimonial whether it appears on Home or a detail page.
2. **Typed via Zod.** Every content file is parsed at module load — invalid shape fails the build.
3. **`illustrative: true` flag** on collections that ship with placeholder data (testimonials, case studies, events, alerts, reports). Renders a visible "Illustrative" ribbon. Chale replaces with real content; flips flag to `false`.
4. **TS data over MDX** for structured content (cards, grids, dashboards). MDX only for long-form (blog).

---

## Conventions

- **Server Components by default.** Add `"use client"` only when interactivity demands it (form, mobile-nav sheet).
- **Routes:** `(marketing)` group not used — public routes are flat under `app/`. Add a route group later if private routes appear.
- **Brand colours** live in `globals.css` as CSS custom properties (`--bas-blue`, `--bas-navy`, `--bas-tint`, `--bas-teal`) and are exposed to Tailwind via `@theme inline`. Use `bg-bas-blue`, `text-bas-navy`, etc.
- **Headings** use `font-display` (Plus Jakarta Sans). Body uses `font-sans` (Inter).
- **Accessibility:** every page has skip-link + sensible focus rings. Forms use `<Label>` + `aria-invalid` + `aria-describedby`. Use semantic landmarks.
- **No `<img>`** — always `next/image` (enforced by ESLint).

---

## When the user asks for…

| Request | Where to look |
|---|---|
| "Add an event" | `src/content/events/index.ts` |
| "Update a testimonial" | `src/content/testimonials/index.ts` (flip `illustrative` to `false` once real) |
| "Edit Home hero copy" | `src/app/page.tsx` (hero block lives in the page; intentionally not in MDX) |
| "Edit a service detail page" | `src/content/differentiators/index.ts` — find the slug |
| "Add a new service" | Add to `differentiators/index.ts`; route generates automatically via `generateStaticParams` |
| "Change site nav, footer, email" | `src/content/site.ts` |
| "Tweak brand colour" | `src/app/globals.css` — change `--bas-blue` etc. |
| "Add a blog post" | New `.mdx` file in `src/content/blog/` |

---

## Things to avoid

- Don't hardcode content in components — all copy belongs in `src/content/`.
- Don't add a CMS in v1 (Sanity/Payload). Plan defers this to v2 unless markdown editing proves too high friction.
- Don't add Edge runtime. Use the Node runtime (Vercel Fluid Compute default).
- Don't introduce client components for data display — everything that just renders content stays server-rendered.
- Don't strip the `illustrative` ribbons before Chale supplies real content.
