import { teamMemberSchema, type TeamMember } from "../schemas";

// TODO(Chale): supply real team bios + photos. Current entries are illustrative.
const raw = [
  {
    slug: "placeholder-founder",
    name: "Founder name",
    title: "Founder & Principal",
    bio: "Founder bio goes here — career, specialisations, and the reason they started Business Analyst Services. Chale to supply.",
  },
  {
    slug: "placeholder-practice-lead",
    name: "Practice lead name",
    title: "Head of Practice",
    bio: "Practice lead bio — background, certifications, and the shape of the BA practice they lead.",
  },
];

export const team: readonly TeamMember[] = raw.map((m) =>
  teamMemberSchema.parse(m),
);
