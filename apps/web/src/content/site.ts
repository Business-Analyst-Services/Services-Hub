/**
 * Global site config consumed by layout, metadata, nav, footer, JSON-LD.
 * Edit here to change anything that appears sitewide.
 */
export const site = {
  name: "Business Analyst Services",
  shortName: "BA Services",
  tagline: "Expert Business Analyst talent, matched to your organisation",
  description:
    "Business Analyst Services connects exceptional business analyst talent with leading organisations. Specialist recruitment, talent community building, and data-driven hiring support.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://business-analyst.services",
  locale: "en-AU",
  email: "gday@business-analyst.services",
  keywords: [
    "business analyst services",
    "business analyst recruitment",
    "BA hiring Australia",
    "business analyst community",
    "BA talent",
    "business analyst consultancy",
  ],
  social: {
    linkedin: "", // TODO: fill when Chale provides
    twitter: "",
    youtube: "",
  },
  businessHours: {
    weekdays: "Monday – Friday · 9:00 AM – 6:00 PM AEST",
    saturday: "Saturday · 10:00 AM – 2:00 PM AEST",
    sunday: "Sunday · Closed",
  },
  nav: {
    primary: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Solutions", href: "/solutions" },
      { label: "Contact", href: "/contact" },
    ],
    cta: { label: "Get Started", href: "/contact" },
  },
  footer: {
    tagline:
      "Providing exceptional business analyst solutions to help your company identify, engage, and hire top BA talent in today's competitive market.",
    capabilityTracks: [
      { label: "Communicate to Influence", href: "/solutions/communicate-to-influence" },
      { label: "Analytical and Problem Solving", href: "/solutions/analytical-problem-solving" },
      { label: "Accelerate your BA Career", href: "/solutions/accelerate-your-ba-career" },
      { label: "Leadership, Change & People Dynamics", href: "/solutions/leadership-change-people" },
      { label: "Digital Fluency & Technology Integration", href: "/solutions/digital-fluency" },
      { label: "Entrepreneurship & Design for Innovation", href: "/solutions/entrepreneurship-design-innovation" },
    ],
    legal: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Cookie", href: "/legal/cookie" },
      { label: "Accessibility", href: "/legal/accessibility" },
    ],
  },
} as const;

export type SiteConfig = typeof site;
