import type { Metadata } from "next";
import { Hero, HeroPlaceholder } from "@/components/blocks/hero";
import { Section, SectionHeader } from "@/components/blocks/section";
import { FeatureCardGrid } from "@/components/blocks/feature-cards";
import { DifferentiatorGrid } from "@/components/blocks/differentiator-grid";
import { TestimonialGrid } from "@/components/blocks/testimonials";
import { CTABanner } from "@/components/blocks/cta-banner";
import { testimonials } from "@/content/testimonials";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.tagline,
  description: site.description,
  alternates: { canonical: "/" },
};

const whyChooseCards = [
  {
    title: "Specialist Focus",
    body: "Dedicated exclusively to business analyst roles across industries and experience levels.",
    icon: "target" as const,
  },
  {
    title: "Extensive Network",
    body: "Access to a curated community of qualified business analyst professionals across Australia.",
    icon: "network" as const,
  },
  {
    title: "Data-Driven Results",
    body: "Comprehensive analytics and reporting to optimise your recruitment strategy.",
    icon: "bar-chart" as const,
  },
];

export default function HomePage() {
  const homeTestimonials = testimonials.filter((t) => t.featuredOn.includes("home"));

  return (
    <>
      <Hero
        title="Expert Business Analyst Solutions"
        body="Business Analyst Services connects exceptional business analyst talent with leading organisations and to professional peers. Our comprehensive approach to talent identification, community building, and recruitment support sets us apart."
        ctas={[
          { label: "Explore Services", href: "/services", variant: "primary" },
          { label: "Learn More", href: "/about", variant: "outline" },
        ]}
        illustration={<HeroPlaceholder />}
      />

      <Section bg="muted">
        <SectionHeader
          eyebrow="Why us"
          title="Why choose Business Analyst Services?"
          body="We specialise exclusively in business analyst recruitment — bringing the expertise and track record to connect top-tier BA talent with organisations driving real change."
        />
        <FeatureCardGrid cards={whyChooseCards} columns={3} />
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Our offering"
          title="Our core differentiators"
          body="Comprehensive solutions designed to streamline your business analyst recruitment process from identification to placement."
        />
        <DifferentiatorGrid variant="home" />
      </Section>

      <Section bg="muted">
        <SectionHeader
          eyebrow="What clients say"
          title="What our clients say"
          body="A snapshot of the partnerships we're building. Quotes are illustrative until Chale supplies real testimonials."
        />
        <TestimonialGrid testimonials={homeTestimonials} columns={3} />
      </Section>

      <CTABanner
        data={{
          headline: "Ready to build your Business Analyst dream team?",
          body: "Let's discuss how Business Analyst Services can help you identify, engage, and hire exceptional BA talent for your organisation.",
          ctas: [
            { label: "Get Started", href: "/contact" },
            { label: "Schedule Consultation", href: "/contact", variant: "outline" },
          ],
        }}
      />
    </>
  );
}
