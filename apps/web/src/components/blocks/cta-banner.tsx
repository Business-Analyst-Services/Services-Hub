import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { CTABanner as CTABannerData } from "@/content/schemas";

export function CTABanner({ data }: { data: CTABannerData }) {
  return (
    <section className="bg-bas-blue py-16 text-bas-blue-foreground sm:py-20">
      <div className="container mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {data.headline}
        </h2>
        {data.body ? (
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-white/90">
            {data.body}
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {data.ctas.map((cta, i) => (
            <Button
              key={cta.label}
              asChild
              size="lg"
              variant={i === 0 ? "secondary" : "outline"}
              className={i === 0 ? "bg-white text-bas-navy hover:bg-white/90" : "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"}
            >
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
