import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/blocks/hero";
import { Section, SectionHeader } from "@/components/blocks/section";
import { Card, CardContent } from "@/components/ui/card";
import { CTABanner } from "@/components/blocks/cta-banner";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import {
  capabilityTracks,
  getCapabilityTrack,
} from "@/content/capability-tracks";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return capabilityTracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getCapabilityTrack(slug);
  if (!t) return {};
  return buildMetadata({
    title: t.title,
    description: t.oneLiner,
    path: `/solutions/${t.slug}`,
    seo: t.seo,
  });
}

export default async function CapabilityTrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = getCapabilityTrack(slug);
  if (!track) notFound();

  return (
    <>
      <Hero eyebrow="Capability track" title={track.title} body={track.heroBody} />
      <Section spacing="tight" bg="muted">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
            { name: track.title, path: `/solutions/${track.slug}` },
          ]}
        />
      </Section>

      {track.focusAreas?.length ? (
        <Section>
          <SectionHeader title="What this track covers" align="left" />
          <Card className="border-border/60">
            <CardContent className="p-6 sm:p-8">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
                {track.focusAreas.map((area) => (
                  <li key={area} className="flex gap-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-bas-blue" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Section>
      ) : null}

      <CTABanner
        data={
          track.bottomCTA ?? {
            headline: `Interested in ${track.title}?`,
            body: "Get in touch and we'll share the next cohort, recommended reading, and how this track fits your stage.",
            ctas: [{ label: "Get in Touch", href: "/contact" }],
          }
        }
      />
    </>
  );
}
