import { testimonialSchema, type Testimonial } from "../schemas";

const raw = [
  {
    slug: "marcus-thompson",
    quote:
      "BA Services transformed our recruitment process. Within three weeks we had five exceptional business analysts interviewed and two hired. Their talent identification capabilities are unmatched in the industry.",
    author: "Marcus Thompson",
    title: "VP of Technology",
    company: "DataCorp Solutions",
    featuredOn: ["home" as const],
  },
  {
    slug: "priya-patel",
    quote:
      "The assisted shortlisting service saved us countless hours. Every candidate presented was thoroughly vetted and perfectly aligned with our technical requirements and company culture.",
    author: "Priya Patel",
    title: "Chief Operations Officer",
    company: "FinTech Innovations",
    featuredOn: ["home" as const],
  },
  {
    slug: "robert-chen",
    quote:
      "Their reporting and analytics gave us visibility into our recruitment pipeline that we never had before. The community building approach has created a sustainable talent pipeline for our ongoing BA needs.",
    author: "Robert Chen",
    title: "Director of Digital Transformation",
    company: "GlobalRetail Inc",
    featuredOn: ["home" as const],
  },
  {
    slug: "jennifer-martinez",
    quote:
      "Outstanding service from start to finish. The opportunity notification system ensures we never miss out on top BA talent. Their specialist focus on business analysts really shows in the quality of candidates.",
    author: "Jennifer Martinez",
    title: "Head of Business Systems",
    company: "MedTech Partners",
    featuredOn: ["home" as const],
  },
  {
    slug: "david-okonkwo",
    quote:
      "BA Services understands the nuances of business analyst roles better than any recruiter we've worked with. Their talent community approach has given us access to passive candidates we couldn't reach otherwise.",
    author: "David Okonkwo",
    title: "Managing Director",
    company: "Enterprise Solutions Group",
    featuredOn: ["home" as const],
  },
  {
    slug: "sarah-lindberg",
    quote:
      "The comprehensive reporting provides our leadership team with clear metrics on recruitment ROI. BA Services has become a strategic partner in building our business analysis capability across the organisation.",
    author: "Sarah Lindberg",
    title: "SVP Human Resources",
    company: "CloudTech Systems",
    featuredOn: ["home" as const],
  },
  {
    slug: "kevin-patterson",
    quote:
      "Joining the BA Services community transformed my career. Through the mentorship programme I connected with experienced analysts who guided me through a challenging transition. The relationships here are invaluable.",
    author: "Kevin Patterson",
    title: "Senior BA",
    company: "FinTech Solutions",
    featuredOn: ["community" as const],
  },
  {
    slug: "amanda-lopez",
    quote:
      "The forums and workshops provided by BA Services have been instrumental in keeping my skills current. I've learned cutting-edge techniques and made connections that led directly to my promotion to Lead Analyst.",
    author: "Amanda Lopez",
    title: "Lead BA",
    company: "Healthcare Systems Inc",
    featuredOn: ["community" as const],
  },
];

export const testimonials: readonly Testimonial[] = raw.map((t) =>
  testimonialSchema.parse(t),
);
