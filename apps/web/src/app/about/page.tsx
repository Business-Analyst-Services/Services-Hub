import type { Metadata } from "next";
import { Hero } from "@/components/blocks/hero";
import { Section, SectionHeader } from "@/components/blocks/section";
import { Card, CardContent } from "@/components/ui/card";
import { CTABanner } from "@/components/blocks/cta-banner";
import { team } from "@/content/team";
import { IllustrativeRibbon } from "@/components/site/illustrative-ribbon";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "An Australian Business Analyst services company connecting hiring teams with exceptional BA talent and helping the BA profession grow.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About us"
        title="Building Australia's Business Analyst capability"
        body="We're an Australian-founded business specialising in connecting hiring teams with exceptional Business Analyst talent — and helping the BA profession grow through community, capability, and career support."
      />

      <Section>
        <SectionHeader
          title="Why we exist"
          body="Business analysis is the discipline that turns ambition into delivery. The teams who do it well move faster, with less waste, and with more confidence. We help organisations find that talent and we help the talent grow."
          align="left"
        />
      </Section>

      <Section bg="muted">
        <SectionHeader title="The team" body="Real bios coming once Chale provides them." />
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {team.map((m) => (
            <li key={m.slug}>
              <Card className="relative h-full border-border/60">
                {m.illustrative ? <IllustrativeRibbon /> : null}
                <CardContent className="p-6">
                  <div
                    className="mb-4 aspect-square w-20 rounded-full bg-gradient-to-br from-bas-tint to-bas-blue/20"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold tracking-tight text-bas-navy">
                    {m.name}
                  </h3>
                  <p className="text-sm text-bas-blue">{m.title}</p>
                  {m.bio ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
                  ) : null}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <CTABanner
        data={{
          headline: "Want to work with us?",
          ctas: [
            { label: "Get in Touch", href: "/contact" },
          ],
        }}
      />
    </>
  );
}
