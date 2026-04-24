# Content & data gaps

Tick items off as they're resolved. Items grouped by who owns the next move.

---

## Block launch (need before going live)

### Chale to provide
- [ ] **Brand confirmation** — is "Business Analyst Services" the final brand name?
- [ ] **Domain** — `business-analyst.services` registered? Ready to point DNS at Vercel?
- [ ] **Email inbox** — `gday@business-analyst.services` MX live and receiving?
- [ ] **Logo** — final SVG monogram + wordmark (current is a placeholder "BA" tile)
- [ ] **Brand colour palette** — exact hex values (current ≈ `#2563EB`, `#0f1e3f`, `#dbeafe`)
- [ ] **Hero illustrations** — own / commissioned / licensed stock?
- [ ] **Social handles** — LinkedIn, Twitter/X, YouTube URLs (or "skip the social row")
- [ ] **Real population stats** — pick one number for "BAs in our network" (5K vs 50K vs 3,500 in the prototype were inconsistent)
- [ ] **Privacy / Terms / Cookie policy** — supplied by Chale's lawyer, OR Chandler drafts + lawyer reviews

### Chandler / PATH to do
- [ ] Wire Vercel project under `packard-collective` team
- [ ] Set up Resend account, verify sender domain, add `RESEND_API_KEY` to Vercel env (Sensitive)
- [ ] Add Vercel BotID to contact form
- [ ] Add upstash/ratelimit to contact form (5/hour/IP)
- [ ] Cookie consent banner (only after analytics decision)
- [ ] Lighthouse CI in GitHub Actions
- [ ] Playwright smoke test for contact form path
- [ ] Loom walkthrough + EDITING.md polish for Chale handoff

---

## CTA destinations to confirm

| CTA | Currently routes to | Final destination |
|---|---|---|
| **Get Started** (nav) | `/contact` | Cal.com? Sales form? Marketplace signup later? |
| **Schedule Consultation** | `/contact` | Cal.com? Calendly? Specific calendar? |
| **Join the Community** | `/contact` | Free tier signup? Newsletter? mailto? |
| **Register / RSVP / Enrol / Get Tickets** (event cards) | `mailto:` for each event | Per-event Eventbrite URL? |
| **View Details / Save** (alert preview cards) | (none — illustrative mockup) | Stays as mockup, OR link to a `/demo` route |
| **Request Custom Report / Configure Exports** | (none — illustrative mockup) | Stays as mockup, OR contact form |

---

## Real content vs. illustrative placeholders

Every collection below currently ships with `illustrative: true`. Edit the data file, set the flag to `false` once real content is supplied, and the amber ribbon disappears.

- [ ] **Testimonials** (8 entries) — `src/content/testimonials/index.ts` — need real quotes + permission to use names
- [ ] **Case studies** (3 entries) — `src/content/case-studies/index.ts` — current ones are US-centric; need 2-3 real AU cases
- [ ] **Events** (4 entries) — `src/content/events/index.ts` — placeholder dates 2026-08/09; replace with real calendar
- [ ] **Alert examples** (4 entries) — `src/content/alert-examples/index.ts` — these are intentional product mockups; decide whether to keep illustrative or replace with real-feeling ones
- [ ] **Reports** (6 entries) — `src/content/reports/index.ts` — intentional product mockups; same call as alerts
- [ ] **Team** (2 entries) — `src/content/team/index.ts` — placeholder bios; need real names + photos + bios
- [ ] **Capability tracks** (6 entries) — `src/content/capability-tracks/index.ts` — Chandler drafted from Path Fabric; Chale to validate or rewrite

---

## Open IA question (decide before launch)

The build defaults to **Option A (single-track)** from the plan. Option B (For Hiring Teams / For BAs split) is a routing change, not a rebuild — easy to flip if Chale prefers it.

- [ ] **Decide A vs B** at the next Chale call.

---

## Out of scope for v1 (revisit later)

- Custom Figma design pass / commissioned illustrations
- Marketplace platform (assessment engine, candidate/org matching)
- Newsletter capture + provider integration
- Membership / authenticated community area
- A/B testing infrastructure
- i18n / multi-locale
- Sanity/Payload CMS migration (only if file editing proves too high friction)
