import { alertExampleSchema, type AlertExample } from "../schemas";

const raw = [
  {
    slug: "senior-ba-healthcare",
    matchPercent: 95,
    postedAgo: "2 hours ago",
    title: "Senior Business Analyst — Healthcare Technology",
    company: "MediTech Solutions",
    location: "Sydney, NSW",
    salaryRange: "$140K – $175K",
    description:
      "Matches expertise in healthcare systems, agile delivery, and stakeholder management.",
    tags: ["Healthcare", "Agile", "SQL", "Tableau"],
  },
  {
    slug: "lead-ba-financial",
    matchPercent: 92,
    postedAgo: "5 hours ago",
    title: "Lead Business Analyst — Financial Services",
    company: "Capital Ventures Group",
    location: "Melbourne, VIC",
    salaryRange: "$155K – $190K",
    description:
      "Fit for financial systems analysis and regulatory compliance. Leadership role with team ownership.",
    tags: ["Finance", "Leadership", "Compliance", "Power BI"],
  },
  {
    slug: "bsa-ecommerce",
    matchPercent: 88,
    postedAgo: "1 day ago",
    title: "Business Systems Analyst — E-Commerce Platform",
    company: "RetailTech Innovations",
    location: "Brisbane, QLD",
    salaryRange: "$125K – $155K",
    description:
      "E-commerce experience plus technical skills. Growth-stage company with equity on offer.",
    tags: ["E-Commerce", "Startup", "Python", "APIs"],
  },
  {
    slug: "bi-manufacturing",
    matchPercent: 85,
    postedAgo: "1 day ago",
    title: "Business Intelligence Analyst — Manufacturing",
    company: "Global Manufacturing Corp",
    location: "Perth, WA",
    salaryRange: "$115K – $140K",
    description:
      "Data analytics and supply chain optimisation. Established organisation with long-term career path.",
    tags: ["Manufacturing", "BI Tools", "Supply Chain", "SAP"],
  },
];

export const alertExamples: readonly AlertExample[] = raw.map((a) =>
  alertExampleSchema.parse(a),
);
