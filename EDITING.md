# Editing site content

You don't need to write code to update the site. All copy, cards, events, testimonials, and case studies live in a small set of files under `apps/web/src/content/`. This guide walks through the most common edits.

> **The shortcut:** open https://github.com/Business-Analyst-Services/Services-Hub on the web, navigate to the file you want to edit, click the pencil icon, save, and a preview URL will be ready in ~1 minute. No checkout required.

---

## Where things live

| You want to edit… | Open this file |
|---|---|
| Site name, tagline, nav, footer, contact email, business hours | `apps/web/src/content/site.ts` |
| A specific service detail page (one of the 5 differentiators) | `apps/web/src/content/differentiators/index.ts` — find the slug |
| A specific capability track (one of the 6) | `apps/web/src/content/capability-tracks/index.ts` |
| Testimonials | `apps/web/src/content/testimonials/index.ts` |
| Upcoming events | `apps/web/src/content/events/index.ts` |
| Case studies | `apps/web/src/content/case-studies/index.ts` |
| Mock job-alert cards (Opportunity Notification page) | `apps/web/src/content/alert-examples/index.ts` |
| Mock report cards (Reporting page) | `apps/web/src/content/reports/index.ts` |
| Team members (About page) | `apps/web/src/content/team/index.ts` |
| Blog posts | `apps/web/src/content/blog/*.mdx` |
| Home page hero / sections | `apps/web/src/app/page.tsx` |
| Contact form fields | `apps/web/src/app/contact/contact-form.tsx` |

---

## The "illustrative" flag

Anything currently marked `illustrative: true` will render an amber **Illustrative** ribbon and skip emitting Review/Event JSON-LD to search engines. This lets us ship a working site without pretending the placeholder content is real.

When you replace a placeholder with the real thing, **set `illustrative: false`** in the same object. The ribbon disappears.

```ts
// before
{ slug: "marcus-thompson", quote: "...", illustrative: true }

// after
{ slug: "real-customer", quote: "Real quote.", illustrative: false }
```

---

## Adding a testimonial

1. Open `apps/web/src/content/testimonials/index.ts`.
2. Add a new object to the `raw` array:

```ts
{
  slug: "jane-smith",                       // url-safe, unique
  quote: "Best decision we made this year.",
  author: "Jane Smith",
  title: "Head of Talent",
  company: "Acme Pty Ltd",
  featuredOn: ["home"],                     // or ["community"], or both
  illustrative: false,                       // false once real
},
```

3. Commit. The site rebuilds and the testimonial appears on the home page.

---

## Adding an event

`apps/web/src/content/events/index.ts`. New object:

```ts
{
  slug: "ba-summit-melbourne",
  title: "BA Summit Melbourne",
  type: "Conference",                        // Conference | Meetup | Workshop | Networking
  date: "2026-11-08",                        // ISO format
  endDate: "2026-11-09",                     // optional
  description: "Two-day conference for the Australian BA community.",
  location: "Melbourne Convention Centre, VIC",
  isVirtual: false,
  ctaLabel: "Register Now",
  ctaHref: "https://eventbrite.com.au/...", // or mailto:
  illustrative: false,
},
```

---

## Adding a case study

`apps/web/src/content/case-studies/index.ts`. New object:

```ts
{
  slug: "transport-co-modernisation",
  title: "TransportCo Modernisation",
  industry: "Transport & Logistics",
  quarter: "Q2 2026",
  summary: "Placed 4 senior BAs into a 6-month modernisation programme...",
  metrics: [
    { value: "14 days", label: "Avg placement time" },
    { value: "4", label: "Placements" },
  ],
  relatedDifferentiator: "talent-identification",  // slug of the related service
  illustrative: false,
},
```

---

## Adding a blog post

Create a new `.mdx` file in `apps/web/src/content/blog/`. Example:

```mdx
---
slug: hiring-bas-in-2026
title: How to hire a Business Analyst in 2026
excerpt: A short summary that shows on the listing page (max 240 chars).
publishedAt: 2026-06-12
author: Business Analyst Services
tags: ["hiring", "ba"]
draft: false
---

# Your post body

Markdown works as you'd expect. Headings, lists, links, code blocks…
```

Set `draft: true` to keep it out of the index until you're ready.

---

## Tweaking brand colour

Edit the `--bas-blue` variable in `apps/web/src/app/globals.css`. The change cascades through every component automatically.

```css
:root {
  --bas-blue: oklch(0.549 0.221 259);   /* current corporate blue */
}
```

If oklch is intimidating: paste your hex into [oklch.com/?hex=YOURHEX](https://oklch.com) and copy the oklch value.

---

## What you should NOT edit

- `apps/web/src/components/ui/*` — these are shadcn primitives. Re-generate via `pnpm dlx shadcn@latest add <component>` if you need changes.
- `apps/web/src/app/layout.tsx` — only touch if you're changing site-wide structure.
- Anything under `node_modules/`, `.next/`, or `pnpm-lock.yaml`.

---

## When in doubt

Ping Chandler. Or open an issue at the repo.
