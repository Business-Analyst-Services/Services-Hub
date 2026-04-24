import { Section } from "@/components/blocks/section";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <Section spacing="default">
      <article className="prose prose-neutral mx-auto max-w-3xl prose-headings:font-display prose-headings:tracking-tight prose-h1:text-bas-navy prose-a:text-bas-blue">
        {children}
      </article>
    </Section>
  );
}
