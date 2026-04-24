/**
 * Shared Zod schemas for every content collection.
 * All content is validated at load time — bad shape fails the build, not production.
 */
import { z } from "zod";

/* -------------------------------------------------------------------------- */
/* Shared primitives                                                           */
/* -------------------------------------------------------------------------- */

export const ctaSchema = z.object({
  label: z.string().min(1).max(60),
  href: z.string().min(1),
  variant: z.enum(["primary", "secondary", "outline", "ghost"]).optional(),
});
export type CTA = z.infer<typeof ctaSchema>;

export const ctaBannerSchema = z.object({
  headline: z.string().min(1),
  body: z.string().optional(),
  ctas: z.array(ctaSchema).min(1).max(2),
});
export type CTABanner = z.infer<typeof ctaBannerSchema>;

export const iconSlug = z.enum([
  "search-user",
  "users",
  "bell",
  "list-check",
  "bar-chart",
  "briefcase",
  "lightbulb",
  "shield",
  "sparkles",
  "target",
  "trending-up",
  "graduation-cap",
  "network",
  "book-open",
  "rocket",
]);
export type IconSlug = z.infer<typeof iconSlug>;

export const simpleCardSchema = z.object({
  title: z.string(),
  body: z.string(),
  icon: iconSlug.optional(),
});
export type SimpleCard = z.infer<typeof simpleCardSchema>;

export const expandedCardSchema = z.object({
  title: z.string(),
  body: z.string(),
  bullets: z.array(z.string()).max(6).optional(),
  icon: iconSlug.optional(),
});
export type ExpandedCard = z.infer<typeof expandedCardSchema>;

export const numberedItemSchema = z.object({
  title: z.string(),
  body: z.string(),
});
export type NumberedItem = z.infer<typeof numberedItemSchema>;

export const metricSchema = z.object({
  value: z.string(),
  label: z.string(),
});
export type Metric = z.infer<typeof metricSchema>;

export const statSchema = z.object({
  value: z.string(),
  label: z.string(),
  caption: z.string().optional(),
});
export type Stat = z.infer<typeof statSchema>;

export const seoSchema = z.object({
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  ogImage: z.string().optional(),
  noindex: z.boolean().optional(),
});
export type Seo = z.infer<typeof seoSchema>;

/* -------------------------------------------------------------------------- */
/* Differentiators (org-facing services)                                      */
/* -------------------------------------------------------------------------- */

export const differentiatorSchema = z.object({
  slug: z.string(),
  order: z.number(),
  title: z.string(),
  shortTitle: z.string().optional(),
  icon: iconSlug,
  oneLiner: z.string().max(160),
  heroBody: z.string(),
  heroCTAs: z.array(ctaSchema).max(2),
  processIntro: z.string().optional(),
  processCards: z.array(simpleCardSchema).min(3).max(6).optional(),
  strategyIntro: z.string().optional(),
  strategyCards: z.array(expandedCardSchema).optional(),
  stepsIntro: z.string().optional(),
  steps: z.array(numberedItemSchema).optional(),
  caseStudySlugs: z.array(z.string()).optional(),
  whyItWorksIntro: z.string().optional(),
  whyItWorks: z.array(numberedItemSchema).optional(),
  sideCards: z.array(expandedCardSchema).optional(),
  sideProgressBars: z.array(metricSchema).optional(),
  bottomCTA: ctaBannerSchema,
  seo: seoSchema.optional(),
});
export type Differentiator = z.infer<typeof differentiatorSchema>;

/* -------------------------------------------------------------------------- */
/* Capability Tracks (BA-facing curriculum)                                   */
/* -------------------------------------------------------------------------- */

export const capabilityTrackSchema = z.object({
  slug: z.string(),
  order: z.number(),
  title: z.string(),
  icon: iconSlug,
  oneLiner: z.string(),
  heroBody: z.string(),
  focusAreas: z.array(z.string()).optional(),
  bottomCTA: ctaBannerSchema.optional(),
  illustrative: z.boolean().default(true),
  seo: seoSchema.optional(),
});
export type CapabilityTrack = z.infer<typeof capabilityTrackSchema>;

/* -------------------------------------------------------------------------- */
/* Case studies                                                                */
/* -------------------------------------------------------------------------- */

export const caseStudySchema = z.object({
  slug: z.string(),
  title: z.string(),
  industry: z.string(),
  quarter: z.string(),
  summary: z.string().max(600),
  metrics: z.array(metricSchema).min(1).max(4),
  relatedDifferentiator: z.string(),
  image: z.string().optional(),
  illustrative: z.boolean().default(true),
});
export type CaseStudy = z.infer<typeof caseStudySchema>;

/* -------------------------------------------------------------------------- */
/* Events                                                                     */
/* -------------------------------------------------------------------------- */

export const eventSchema = z.object({
  slug: z.string(),
  title: z.string(),
  type: z.enum(["Conference", "Meetup", "Workshop", "Networking"]),
  date: z.string().refine((v) => !isNaN(Date.parse(v)), "Invalid ISO date"),
  endDate: z.string().optional(),
  description: z.string(),
  location: z.string(),
  isVirtual: z.boolean().default(false),
  ctaLabel: z.string(),
  ctaHref: z.string(),
  image: z.string().optional(),
  illustrative: z.boolean().default(true),
});
export type Event = z.infer<typeof eventSchema>;

/* -------------------------------------------------------------------------- */
/* Testimonials                                                               */
/* -------------------------------------------------------------------------- */

export const testimonialSchema = z.object({
  slug: z.string(),
  quote: z.string(),
  author: z.string(),
  title: z.string(),
  company: z.string(),
  rating: z.number().min(1).max(5).default(5),
  avatar: z.string().optional(),
  featuredOn: z.array(z.enum(["home", "community", "differentiator"])).default(["home"]),
  illustrative: z.boolean().default(true),
});
export type Testimonial = z.infer<typeof testimonialSchema>;

/* -------------------------------------------------------------------------- */
/* Alert examples (Opportunity Notification mockup cards)                     */
/* -------------------------------------------------------------------------- */

export const alertExampleSchema = z.object({
  slug: z.string(),
  matchPercent: z.number().min(0).max(100),
  postedAgo: z.string(),
  title: z.string(),
  company: z.string(),
  location: z.string(),
  salaryRange: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  illustrative: z.boolean().default(true),
});
export type AlertExample = z.infer<typeof alertExampleSchema>;

/* -------------------------------------------------------------------------- */
/* Reports (Reporting & Analytics mock cards)                                 */
/* -------------------------------------------------------------------------- */

export const reportSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  thumbnail: z.string().optional(),
  illustrative: z.boolean().default(true),
});
export type Report = z.infer<typeof reportSchema>;

/* -------------------------------------------------------------------------- */
/* Team                                                                        */
/* -------------------------------------------------------------------------- */

export const teamMemberSchema = z.object({
  slug: z.string(),
  name: z.string(),
  title: z.string(),
  bio: z.string().optional(),
  photo: z.string().optional(),
  linkedin: z.string().optional(),
  illustrative: z.boolean().default(true),
});
export type TeamMember = z.infer<typeof teamMemberSchema>;

/* -------------------------------------------------------------------------- */
/* Blog                                                                        */
/* -------------------------------------------------------------------------- */

export const blogPostFrontmatter = z.object({
  slug: z.string(),
  title: z.string(),
  excerpt: z.string().max(240),
  // YAML may parse ISO dates into Date objects — accept both, normalise to ISO string.
  publishedAt: z.union([z.string(), z.date()]).transform((v) =>
    v instanceof Date ? v.toISOString().slice(0, 10) : v,
  ),
  author: z.string().default("Business Analyst Services"),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  draft: z.boolean().default(false),
  seo: seoSchema.optional(),
});
export type BlogPostFrontmatter = z.infer<typeof blogPostFrontmatter>;

/* -------------------------------------------------------------------------- */
/* MDX frontmatter variants                                                    */
/* -------------------------------------------------------------------------- */

export const differentiatorFrontmatter = differentiatorSchema;
export const capabilityTrackFrontmatter = capabilityTrackSchema;
