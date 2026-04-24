import { reportSchema, type Report } from "../schemas";

const raw = [
  {
    slug: "recruitment-funnel",
    title: "Recruitment Funnel Report",
    description:
      "Comprehensive breakdown of candidate progression through each stage of your recruitment process, with conversion rates and time-in-stage metrics.",
  },
  {
    slug: "source-effectiveness",
    title: "Source Effectiveness Analysis",
    description:
      "Detailed analysis of which talent sources deliver the highest quality candidates, best conversion rates, and most successful placements.",
  },
  {
    slug: "time-to-hire-trends",
    title: "Time-to-Hire Trends",
    description:
      "Historical trends and forecasting for time-to-hire metrics, helping you identify seasonal patterns and optimise resource allocation.",
  },
  {
    slug: "candidate-quality-matrix",
    title: "Candidate Quality Matrix",
    description:
      "Multi-dimensional analysis of candidate quality across skills, experience, and assessment scores to identify top performers by service.",
  },
  {
    slug: "engagement-metrics",
    title: "Engagement Metrics Dashboard",
    description:
      "Track candidate engagement levels, response rates, and interaction patterns to optimise your communication strategy.",
  },
  {
    slug: "diversity-inclusion",
    title: "Diversity & Inclusion Report",
    description:
      "Comprehensive diversity metrics across your talent pipeline, helping ensure equitable recruitment practices and inclusive hiring outcomes.",
  },
];

export const reports: readonly Report[] = raw.map((r) => reportSchema.parse(r));
