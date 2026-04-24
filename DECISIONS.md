# Decisions log

Append-only record of architectural and scope decisions. New entries on top.

---

## 2026-04-24 · Initial scaffold

**What:** Brought up the Services-Hub repo per the build plan at `~/.claude/plans/i-want-to-start-enchanted-boole.md`.

**Stack chosen:**
- Next.js 16.2 + React 19.2 (App Router, Turbopack, RSC)
- Tailwind CSS 4 + shadcn/ui (`base-nova` preset, Radix primitives)
- TypeScript 5, strict
- MDX (`@next/mdx` + `next-mdx-remote/rsc`) for long-form content
- Zod for content validation at build time
- Resend for contact form email
- Vercel deployment (Node runtime via Fluid Compute, no Edge)
- pnpm workspaces (monorepo-ready; only `apps/web` exists today)

**IA chosen for v1:** Option A from the plan (single-track). Top nav: Home · Services · About · Solutions · Contact + Get Started CTA.
- `/services` → 5 org-facing differentiators (talent-identification, talent-community-building, opportunity-notification, assisted-shortlisting, reporting-analytics)
- `/solutions` → 6 BA-facing capability tracks (communicate-to-influence, analytical-problem-solving, accelerate-your-ba-career, leadership-change-people, digital-fluency, entrepreneurship-design-innovation)

Pivoting to Option B (For Hiring Teams / For BAs split) after Chale's call is a routing-level change, not a rebuild. Schemas + components are audience-agnostic.

**Content layer:** TS data files (validated by Zod) for structured collections; MDX only for blog. Each "synthetic" entry carries `illustrative: true`, which renders a visible amber ribbon and downgrades any associated JSON-LD (e.g., Review schema not emitted).

**Brand tokens (placeholder until Chale locks):**
- Primary: `--bas-blue` ≈ `#2563EB` (oklch 0.549 0.221 259)
- Footer/text: `--bas-navy` ≈ `#0f1e3f`
- Tint background: `--bas-tint` ≈ `#dbeafe`
- Body type: Inter; Display type: Plus Jakarta Sans
- Radius: 0.75rem

**Hardening already in place:**
- Security headers via `next.config.ts` (CSP/HSTS/X-Frame-Options/Referrer-Policy/Permissions-Policy)
- Honeypot + Zod validation on contact form
- Skip-to-content link, semantic landmarks, focus rings, `prefers-reduced-motion`
- Preview deploys default to `noindex` via `app/robots.ts`

**Out of scope this commit:**
- Vercel BotID + rate limiting (need Vercel project to be linked first; tracked in gaps.md)
- Cookie consent banner (waits on real analytics decision)
- Real Vercel project link + domain (Phase 0 decisions with Chale)
- `vercel.ts` config (deferred — Vercel auto-detects Next.js correctly)
- Lighthouse CI workflow (added once Vercel project is wired)

---

## 2026-04-24 · Repo + Vercel team ownership

**Decision:** Build under `packard-collective` Vercel team for velocity. Transfer to a Chale-owned team at launch with Chandler retained as admin. Domain (`business-analyst.services`) stays under Chale's registrar; we get NS/CNAME instructions when ready.

GitHub repo lives at `Business-Analyst-Services/Services-Hub` (Chale's org). Chandler currently has push access via collaborator/team membership.

---

## 2026-04-24 · Skipped next-forge

**Decision:** The vercel-plugin hook suggested `next-forge` (Hayden Bleasel's production Turborepo starter). Rejected for v1 — it bundles auth, db, CMS, analytics, etc. that we've explicitly scoped out. Our lightweight pnpm workspace structure leaves the door open to upgrade later if scope grows.

---

## 2026-04-24 · TS data over MDX for structured content

**Decision:** Differentiators, capability tracks, testimonials, events, case studies, alerts, reports, and team are all TS data files. MDX is reserved for long-form (blog). Reasons: zero parsing overhead, full type-checking, easier authoring, and editing via GitHub web UI is just as good.

---
