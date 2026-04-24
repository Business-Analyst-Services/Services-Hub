import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero, HeroPlaceholder } from "@/components/blocks/hero";
import { Section, SectionHeader } from "@/components/blocks/section";
import {
  ExpandedCardGrid,
  FeatureCardGrid,
} from "@/components/blocks/feature-cards";
import { NumberedSteps } from "@/components/blocks/numbered-steps";
import { CaseStudyGrid } from "@/components/blocks/case-study-grid";
import { CTABanner } from "@/components/blocks/cta-banner";
import { DifferentiatorGrid } from "@/components/blocks/differentiator-grid";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { ProgressBars } from "@/components/blocks/stats";
import { JsonLd } from "@/components/seo/json-ld";
import {
  differentiators,
  getDifferentiator,
} from "@/content/differentiators";
import { caseStudies } from "@/content/case-studies";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return differentiators.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = getDifferentiator(slug);
  if (!d) return {};
  return buildMetadata({
    title: d.title,
    description: d.oneLiner,
    path: `/services/${d.slug}`,
    seo: d.seo,
  });
}

export default async function DifferentiatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = getDifferentiator(slug);
  if (!d) notFound();

  const relatedCaseStudies = caseStudies.filter(
    (c) => d.caseStudySlugs?.includes(c.slug),
  );

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: d.title,
          description: d.oneLiner,
          slug: d.slug,
        })}
      />

      <Hero
        eyebrow="Service"
        title={d.title}
        body={d.heroBody}
        ctas={d.heroCTAs}
        illustration={<HeroPlaceholder />}
      />

      <Section spacing="tight" bg="muted">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: d.shortTitle ?? d.title, path: `/services/${d.slug}` },
          ]}
        />
      </Section>

      {d.processCards?.length ? (
        <Section id="process">
          <SectionHeader title="Our identification process" body={d.processIntro} />
          <FeatureCardGrid
            cards={d.processCards}
            columns={
              d.processCards.length >= 6 ? 6 : d.processCards.length >= 4 ? 4 : 3
            }
          />
        </Section>
      ) : null}

      {d.steps?.length ? (
        <Section bg="muted" id="how">
          <SectionHeader title={d.stepsIntro ?? "How it works"} />
          <div className="mx-auto max-w-3xl">
            <NumberedSteps steps={d.steps} />
          </div>
        </Section>
      ) : null}

      {d.strategyCards?.length ? (
        <Section id="approach">
          <SectionHeader
            title="Strategies and methodologies"
            body={d.strategyIntro}
          />
          <ExpandedCardGrid
            cards={d.strategyCards}
            columns={d.strategyCards.length >= 6 ? 3 : 2}
          />
        </Section>
      ) : null}

      {(d.sideCards?.length || d.sideProgressBars?.length) ? (
        <Section bg="muted">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-2xl font-semibold tracking-tight text-bas-navy sm:text-3xl">
                Why our process works
              </h2>
              {d.sideCards?.length ? (
                <FeatureCardGrid cards={d.sideCards} columns={2} />
              ) : null}
            </div>
            {d.sideProgressBars?.length ? (
              <div className="rounded-2xl border border-border/60 bg-background p-6 sm:p-8">
                <h3 className="mb-6 text-lg font-semibold tracking-tight text-bas-navy">
                  Indicative outcomes
                </h3>
                <ProgressBars items={d.sideProgressBars} />
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      {relatedCaseStudies.length ? (
        <Section id="case-studies">
          <SectionHeader
            title="Success stories"
            body="Real examples of how this service has helped organisations find their ideal Business Analyst professionals."
          />
          <CaseStudyGrid caseStudies={relatedCaseStudies} />
        </Section>
      ) : null}

      {d.whyItWorks?.length ? (
        <Section bg="muted">
          <SectionHeader
            title="Why this approach delivers"
            body={d.whyItWorksIntro}
          />
          <div className="mx-auto max-w-3xl">
            <NumberedSteps steps={d.whyItWorks} />
          </div>
        </Section>
      ) : null}

      <Section>
        <SectionHeader
          title="Explore our complete differentiator ecosystem"
          body="Each service compounds when combined. See how the others fit together."
        />
        <DifferentiatorGrid variant="cross-sell" currentSlug={d.slug} />
      </Section>

      <CTABanner data={d.bottomCTA} />
    </>
  );
}
