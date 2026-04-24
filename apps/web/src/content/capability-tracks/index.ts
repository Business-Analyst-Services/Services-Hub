import { capabilityTrackSchema, type CapabilityTrack } from "../schemas";

const raw: CapabilityTrack[] = [
  {
    slug: "communicate-to-influence",
    order: 1,
    title: "Communicate to Influence",
    icon: "users",
    oneLiner:
      "Shape outcomes through clear, persuasive communication with stakeholders at every level.",
    heroBody:
      "Develop the communication skills that elevate a Business Analyst from translator to trusted advisor. This capability track covers stakeholder workshops, written clarity, and the political literacy required to move decisions forward.",
    focusAreas: [
      "Stakeholder workshop facilitation",
      "Written clarity for technical and executive audiences",
      "Political literacy and influence without authority",
      "Difficult conversations and conflict resolution",
    ],
    illustrative: true,
  },
  {
    slug: "analytical-problem-solving",
    order: 2,
    title: "Analytical and Problem Solving",
    icon: "lightbulb",
    oneLiner:
      "Apply rigorous analytical frameworks to uncover real problems and design robust solutions.",
    heroBody:
      "Master the analytical foundations — root cause analysis, decision frameworks, systems thinking, and the craft of asking the question that reframes the problem.",
    focusAreas: [
      "Root cause and gap analysis",
      "Systems thinking and second-order effects",
      "Decision frameworks for complex trade-offs",
      "Data-informed hypothesis testing",
    ],
    illustrative: true,
  },
  {
    slug: "accelerate-your-ba-career",
    order: 3,
    title: "Accelerate your BA Career",
    icon: "rocket",
    oneLiner:
      "Map your path from junior analyst to practice lead with deliberate, compounding moves.",
    heroBody:
      "A career track designed around the real decisions Business Analysts face — specialisation, consulting versus in-house, certifications that matter, and the portfolio that opens the next door.",
    focusAreas: [
      "Career path architecture (BA → Senior → Lead → Practice)",
      "Specialisation vs generalisation decisions",
      "Portfolio and case-study development",
      "Certifications that move the needle",
    ],
    illustrative: true,
  },
  {
    slug: "leadership-change-people",
    order: 4,
    title: "Leadership, Change & People Dynamics",
    icon: "target",
    oneLiner:
      "Lead teams and change programmes with the soft-skill depth that makes technical work land.",
    heroBody:
      "Change is where most analysis projects either stick or die. Build the leadership, coaching, and change-management capability to make sure your work leaves a lasting dent.",
    focusAreas: [
      "Change management frameworks (Kotter, ADKAR, Prosci)",
      "Team leadership without direct authority",
      "Coaching and mentoring other analysts",
      "Resistance navigation and stakeholder buy-in",
    ],
    illustrative: true,
  },
  {
    slug: "digital-fluency",
    order: 5,
    title: "Digital Fluency & Technology Integration",
    icon: "sparkles",
    oneLiner:
      "Bridge business and technology with the fluency to work alongside engineers, data teams, and AI.",
    heroBody:
      "The modern BA operates at the intersection of business and technology. Sharpen your capability across data, AI-assisted analysis, API-first thinking, and modern delivery methods.",
    focusAreas: [
      "Data modelling and SQL literacy",
      "AI-assisted analysis and prompting",
      "API-first product thinking",
      "Modern delivery (Agile, DevOps, Product Ops)",
    ],
    illustrative: true,
  },
  {
    slug: "entrepreneurship-design-innovation",
    order: 6,
    title: "Entrepreneurship & Design for Innovation",
    icon: "lightbulb",
    oneLiner:
      "Apply product, design, and entrepreneurial thinking to drive innovation inside your organisation.",
    heroBody:
      "Bring the product and design lens to your analysis work. Learn to frame opportunities, test assumptions fast, and operate as an intrapreneur inside your organisation.",
    focusAreas: [
      "Opportunity framing and Jobs-To-Be-Done",
      "Rapid prototyping and assumption testing",
      "Design thinking for business problems",
      "Intrapreneurship and innovation portfolios",
    ],
    illustrative: true,
  },
];

export const capabilityTracks: readonly CapabilityTrack[] = raw
  .map((t) => capabilityTrackSchema.parse(t))
  .sort((a, b) => a.order - b.order);

export function getCapabilityTrack(slug: string): CapabilityTrack | undefined {
  return capabilityTracks.find((t) => t.slug === slug);
}
