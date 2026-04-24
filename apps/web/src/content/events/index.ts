import { eventSchema, type Event } from "../schemas";

const raw = [
  {
    slug: "global-ba-summit",
    title: "Global BA Summit",
    type: "Conference" as const,
    date: "2026-09-15",
    endDate: "2026-09-17",
    description:
      "Three days of keynote presentations, breakout sessions, and networking opportunities for business analysts from around the world.",
    location: "Sydney Convention Centre, NSW",
    isVirtual: false,
    ctaLabel: "Register Now",
    ctaHref: "mailto:gday@business-analyst.services?subject=Global%20BA%20Summit%20registration",
  },
  {
    slug: "data-analytics-deep-dive",
    title: "Data Analytics Deep Dive",
    type: "Meetup" as const,
    date: "2026-08-28",
    description:
      "Monthly meetup focused on advanced data analytics techniques for business analysts. Hands-on exercises with Power BI and Tableau.",
    location: "Innovation Hub, Melbourne VIC",
    isVirtual: false,
    ctaLabel: "RSVP Today",
    ctaHref: "mailto:gday@business-analyst.services?subject=Analytics%20meetup%20RSVP",
  },
  {
    slug: "agile-requirements-workshop",
    title: "Agile Requirements Workshop",
    type: "Workshop" as const,
    date: "2026-09-05",
    description:
      "Full-day intensive on gathering and managing requirements in agile environments. User story mapping, acceptance criteria, and stakeholder collaboration.",
    location: "Virtual (Online)",
    isVirtual: true,
    ctaLabel: "Enrol Now",
    ctaHref: "mailto:gday@business-analyst.services?subject=Agile%20workshop%20enrolment",
  },
  {
    slug: "industry-mixer",
    title: "Industry Mixer & Social",
    type: "Networking" as const,
    date: "2026-09-12",
    description:
      "Evening networking event bringing together business analysts, project managers, and technology leaders in a relaxed atmosphere.",
    location: "Skyline Lounge, Brisbane QLD",
    isVirtual: false,
    ctaLabel: "Get Tickets",
    ctaHref: "mailto:gday@business-analyst.services?subject=Industry%20mixer%20tickets",
  },
];

export const events: readonly Event[] = raw.map((e) => eventSchema.parse(e));
