import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/blocks/hero";
import { Section, SectionHeader } from "@/components/blocks/section";
import { Card, CardContent } from "@/components/ui/card";
import { CTABanner } from "@/components/blocks/cta-banner";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { capabilityTracks } from "@/content/capability-tracks";
import { getIcon } from "@/lib/icons";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Capability tracks for Business Analysts",
  description:
    "Six capability tracks that help business analysts grow their craft — from communication to digital fluency.",
  path: "/solutions",
});

export default function SolutionsIndexPage() {
  return (
    <>
      <Hero
        eyebrow="For business analysts"
        title="Capability tracks for the modern BA"
        body="Six tracks that map to the capabilities defining the modern Business Analyst — from communication and analysis to leadership, technology, and innovation."
        ctas={[{ label: "Join the Community", href: "/contact", variant: "primary" }]}
      />

      <Section>
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }]} />
        <div className="mt-12">
          <SectionHeader
            title="The six capability tracks"
            body="Each track is a developmental arc — workshops, reading, peer practice, and mentoring built around a clear capability outcome."
          />
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {capabilityTracks.map((t) => {
              const Icon = getIcon(t.icon);
              return (
                <li key={t.slug}>
                  <Link
                    href={`/solutions/${t.slug}`}
                    className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Card className="h-full border-border/60 transition-all hover:-translate-y-0.5 hover:shadow-md">
                      <CardContent className="flex h-full flex-col p-6">
                        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-bas-tint text-bas-blue">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mb-2 text-lg font-semibold tracking-tight text-bas-navy">
                          {t.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{t.oneLiner}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <CTABanner
        data={{
          headline: "Want a track tailored to your stage?",
          body: "Tell us where you are and what you're working towards — we'll point you to the right place.",
          ctas: [
            { label: "Get in Touch", href: "/contact" },
          ],
        }}
      />
    </>
  );
}
