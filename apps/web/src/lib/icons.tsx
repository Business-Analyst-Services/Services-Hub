import type { LucideIcon } from "lucide-react";
import {
  UserSearch,
  Users,
  Bell,
  ListChecks,
  BarChart3,
  Briefcase,
  Lightbulb,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  GraduationCap,
  Network,
  BookOpen,
  Rocket,
} from "lucide-react";
import type { IconSlug } from "@/content/schemas";

const map: Record<IconSlug, LucideIcon> = {
  "search-user": UserSearch,
  users: Users,
  bell: Bell,
  "list-check": ListChecks,
  "bar-chart": BarChart3,
  briefcase: Briefcase,
  lightbulb: Lightbulb,
  shield: Shield,
  sparkles: Sparkles,
  target: Target,
  "trending-up": TrendingUp,
  "graduation-cap": GraduationCap,
  network: Network,
  "book-open": BookOpen,
  rocket: Rocket,
};

export function getIcon(slug: IconSlug | undefined): LucideIcon {
  if (!slug) return Sparkles;
  return map[slug] ?? Sparkles;
}
