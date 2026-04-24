import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { CTA } from "@/content/schemas";
import { cn } from "@/lib/utils";

export function Hero({
  eyebrow,
  title,
  body,
  ctas,
  align = "left",
  illustration,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  ctas?: readonly CTA[];
  align?: "left" | "center";
  illustration?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-bas-tint/40 via-background to-background pt-16 pb-20 sm:pt-20 sm:pb-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "grid items-center gap-10",
            illustration ? "lg:grid-cols-2" : align === "center" ? "" : "lg:grid-cols-3",
          )}
        >
          <div
            className={cn(
              illustration ? "" : align === "center" ? "mx-auto max-w-3xl text-center" : "lg:col-span-2",
            )}
          >
            {eyebrow ? (
              <p className="mb-3 font-medium uppercase tracking-wider text-bas-blue text-xs">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-bas-navy sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {body}
            </p>
            {ctas?.length ? (
              <div className={cn("mt-8 flex flex-wrap gap-3", align === "center" && !illustration ? "justify-center" : "")}>
                {ctas.map((cta) => (
                  <Button
                    key={cta.label}
                    asChild
                    size="lg"
                    variant={cta.variant === "outline" ? "outline" : cta.variant === "secondary" ? "secondary" : "default"}
                  >
                    <Link href={cta.href}>{cta.label}</Link>
                  </Button>
                ))}
              </div>
            ) : null}
          </div>

          {illustration ? (
            <div className="relative" aria-hidden="true">
              {illustration}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Default decorative hero panel — geometric placeholder until Chale supplies illustrations.
 */
export function HeroPlaceholder({ accent = "bas-blue" }: { accent?: "bas-blue" | "bas-teal" }) {
  const fill = accent === "bas-teal" ? "var(--color-bas-teal)" : "var(--color-bas-blue)";
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-bas-tint p-8 sm:p-12">
      <div
        className="absolute inset-12 rounded-2xl opacity-15"
        style={{ background: fill }}
      />
      <div
        className="absolute inset-24 rounded-xl opacity-30"
        style={{ background: fill }}
      />
      <div
        className="absolute inset-36 rounded-lg opacity-60"
        style={{ background: fill }}
      />
      <div className="absolute inset-x-0 bottom-6 text-center text-xs font-medium uppercase tracking-wider text-bas-blue/60">
        Illustration placeholder
      </div>
    </div>
  );
}
