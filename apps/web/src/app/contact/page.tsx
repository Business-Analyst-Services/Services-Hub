import type { Metadata } from "next";
import { Mail, Clock } from "lucide-react";
import { Hero } from "@/components/blocks/hero";
import { Section } from "@/components/blocks/section";
import { ContactForm } from "./contact-form";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Business Analyst Services. We'll respond within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Let's talk"
        body="Tell us about your Business Analyst talent needs and we'll respond within one business day."
        align="center"
      />

      <Section spacing="tight">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-bas-navy">
              Send us a message
            </h2>
            <p className="mb-8 text-sm text-muted-foreground">
              Fill out the form and we&rsquo;ll get back to you within one business day.
            </p>
            <ContactForm />
          </div>

          <aside className="space-y-8 rounded-2xl border border-border/60 bg-muted/30 p-6 sm:p-8">
            <div>
              <h3 className="mb-2 font-display text-lg font-semibold tracking-tight text-bas-navy">
                Email
              </h3>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-bas-blue hover:underline"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {site.email}
              </a>
            </div>

            <div>
              <h3 className="mb-2 inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-bas-navy">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Business hours
              </h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>{site.businessHours.weekdays}</li>
                <li>{site.businessHours.saturday}</li>
                <li>{site.businessHours.sunday}</li>
              </ul>
            </div>

            <div className="border-t border-border/60 pt-6">
              <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-bas-navy">
                Prefer to schedule?
              </h3>
              <p className="text-sm text-muted-foreground">
                Booking link coming soon. Email us in the meantime and we&rsquo;ll find a time
                that suits.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
