import { caseStudySchema, type CaseStudy } from "../schemas";

const raw = [
  {
    slug: "global-bank-transformation",
    title: "Global Bank Transformation",
    industry: "Financial Services",
    quarter: "Q2 2025",
    summary:
      "Identified and placed 12 senior Business Analysts for a major digital transformation initiative at a Fortune 500 financial institution. Our comprehensive screening process ensured candidates possessed both technical expertise and regulatory knowledge.",
    metrics: [
      { value: "18 days", label: "Avg placement time" },
      { value: "12", label: "Placements" },
    ],
    relatedDifferentiator: "talent-identification",
  },
  {
    slug: "healthtech-startup-scale-up",
    title: "HealthTech Startup Scale-Up",
    industry: "Healthcare Tech",
    quarter: "Q3 2025",
    summary:
      "Helped a rapidly growing healthcare technology startup build their BA team from scratch. We identified 5 versatile analysts with healthcare domain expertise and agile methodology experience to support product development.",
    metrics: [
      { value: "25 days", label: "Avg placement time" },
      { value: "5", label: "Placements" },
    ],
    relatedDifferentiator: "talent-identification",
  },
  {
    slug: "ecommerce-platform-upgrade",
    title: "E-Commerce Platform Upgrade",
    industry: "Retail & E-commerce",
    quarter: "Q4 2025",
    summary:
      "Sourced specialist Business Analysts with e-commerce and supply chain expertise for a major retail chain's platform modernisation. Our targeted approach identified candidates with specific experience in omnichannel retail operations.",
    metrics: [
      { value: "22 days", label: "Avg placement time" },
      { value: "8", label: "Placements" },
    ],
    relatedDifferentiator: "talent-identification",
  },
];

export const caseStudies: readonly CaseStudy[] = raw.map((c) =>
  caseStudySchema.parse(c),
);
