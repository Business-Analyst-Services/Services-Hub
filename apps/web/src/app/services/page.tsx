import type { Metadata } from "next";
import { Hero } from "@/components/blocks/hero";
import { Section, SectionHeader } from "@/components/blocks/section";
import { DifferentiatorGrid } from "@/components/blocks/differentiator-grid";
import { CTABanner } from "@/components/blocks/cta-banner";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services for hiring teams",
  description:
    "Five core services that streamline business analyst recruitment for organisations — from identification to placement.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <Hero
        eyebrow="For hiring teams"
        title="Services that build your BA capability"
        body="Five core services that streamline business analyst recruitment from identification to placement — designed for hiring teams who need quality BA talent fast."
        ctas={[{ label: "Schedule Consultation", href: "/contact", variant: "primary" }]}
      />
      <Section>
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
        <div className="mt-12">
          <SectionHeader
            title="The five core differentiators"
            body="Each service stands alone — and they compound when combined as part of a full hiring partnership."
          />
          <DifferentiatorGrid variant="home" />
        </div>
      </Section>
      <CTABanner
        data={{
          headline: "Ready to talk about your hiring goals?",
          ctas: [
            { label: "Get Started", href: "/contact" },
            { label: "Schedule Consultation", href: "/contact", variant: "outline" },
          ],
        }}
      />
    </>
  );
}
