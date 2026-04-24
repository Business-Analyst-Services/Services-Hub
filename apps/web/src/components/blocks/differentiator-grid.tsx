import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { differentiators } from "@/content/differentiators";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function DifferentiatorGrid({
  currentSlug,
  variant = "home",
}: {
  /** Slug of the current page — that card is dimmed and labelled "You are here". */
  currentSlug?: string;
  /** Home shows full description; cross-sell shows compact card. */
  variant?: "home" | "cross-sell";
}) {
  return (
    <ul
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="list"
    >
      {differentiators.map((d) => {
        const Icon = getIcon(d.icon);
        const isCurrent = d.slug === currentSlug;
        const inner = (
          <Card
            className={cn(
              "group relative h-full border-border/60 transition-all",
              isCurrent
                ? "border-bas-blue/40 bg-bas-tint/40"
                : "hover:-translate-y-0.5 hover:shadow-md",
            )}
          >
            {isCurrent ? (
              <span className="absolute right-3 top-3 inline-flex items-center rounded-full bg-bas-blue/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-bas-blue">
                You are here
              </span>
            ) : null}
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bas-blue/10 text-bas-blue">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight text-bas-navy">
                {d.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {variant === "home" ? d.heroBody : d.oneLiner}
              </p>
              {!isCurrent ? (
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-bas-blue group-hover:underline">
                  Learn more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              ) : null}
            </CardContent>
          </Card>
        );
        return (
          <li key={d.slug}>
            {isCurrent ? (
              <div aria-current="page">{inner}</div>
            ) : (
              <Link
                href={`/services/${d.slug}`}
                className="block focus-visible:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`${d.title} — learn more`}
              >
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
