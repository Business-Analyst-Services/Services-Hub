import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { IllustrativeRibbon } from "@/components/site/illustrative-ribbon";
import type { Testimonial } from "@/content/schemas";
import { cn } from "@/lib/utils";

export function TestimonialGrid({
  testimonials,
  columns = 3,
}: {
  testimonials: readonly Testimonial[];
  columns?: 2 | 3;
}) {
  const colsClass = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <ul className={cn("grid grid-cols-1 gap-6 sm:grid-cols-2", colsClass)} role="list">
      {testimonials.map((t) => (
        <li key={t.slug}>
          <Card
            className={cn(
              "relative h-full border-border/60",
              t.illustrative && "opacity-90",
            )}
          >
            {t.illustrative ? <IllustrativeRibbon /> : null}
            <CardContent className="flex h-full flex-col gap-4 p-6">
              <div className="flex" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-bas-blue text-bas-blue"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                <span aria-hidden="true">“</span>
                {t.quote}
                <span aria-hidden="true">”</span>
              </blockquote>
              <footer className="flex items-center gap-3 border-t border-border/60 pt-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bas-tint font-display text-sm font-semibold text-bas-blue">
                  {initials(t.author)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-bas-navy">{t.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.title}, {t.company}
                  </p>
                </div>
              </footer>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}
