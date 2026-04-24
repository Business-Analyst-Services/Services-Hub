# Business Analyst Services — Services-Hub

Marketing site (and future home of the BA Services marketplace platform) for **Business Analyst Services**, an AU-based business specialising in Business Analyst recruitment, capability development, and community.

**Live:** _not yet — preview deploys forthcoming._
**Stack:** Next.js 16 · Tailwind CSS 4 · shadcn/ui · TypeScript · MDX + Zod content layer · Vercel.

---

## Repo layout

```
Services-Hub/
├── apps/
│   └── web/                   # The marketing site (Next.js 16)
├── packages/                  # Reserved for future shared code (marketplace + UI)
├── pnpm-workspace.yaml        # Monorepo definition
└── package.json
```

The marketing site is the only app today. The marketplace platform will land as `apps/platform` later, sharing schemas and UI primitives via `packages/`.

---

## Getting started

Requires Node 22+ and pnpm 10+.

```bash
pnpm install
pnpm dev          # localhost:3000
```

Other scripts:

```bash
pnpm build        # production build
pnpm start        # serve the production build
pnpm lint         # ESLint
pnpm typecheck    # tsc --noEmit
```

### Environment variables

Copy `apps/web/.env.example` → `apps/web/.env.local` and fill in any keys you need locally.

| Variable | Required for | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical/OG URLs | Defaults to `business-analyst.services` in prod |
| `RESEND_API_KEY` | Contact form delivery | If unset, the form succeeds locally but does NOT send mail |
| `RESEND_FROM` | Contact form sender | Must use a verified Resend domain |
| `CONTACT_INBOX` | Contact form recipient | Defaults to `gday@business-analyst.services` |

---

## Editing content

**You don't need to touch component code to update the site.** All copy, cards, events, testimonials, and case studies live in `apps/web/src/content/`. See [`EDITING.md`](./EDITING.md) for the full guide.

---

## Important docs

| File | Purpose |
|---|---|
| [`CLAUDE.md`](./CLAUDE.md) | Repo context for AI agents (Claude Code, Cursor) |
| [`DECISIONS.md`](./DECISIONS.md) | Append-only log of architectural + scope decisions |
| [`gaps.md`](./gaps.md) | Open questions and content Chale still needs to supply |
| [`EDITING.md`](./EDITING.md) | How to edit site content without touching code |

---

## Deployment

Vercel under `packard-collective` team for v1 build (transferred to Chale's team at launch). Push to `main` deploys to production; PRs get preview URLs.

Preview deploys are password-protected and `noindex` by default until launch.
