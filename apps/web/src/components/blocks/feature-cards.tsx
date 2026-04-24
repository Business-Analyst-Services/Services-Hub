import { Card, CardContent } from "@/components/ui/card";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { ExpandedCard, SimpleCard } from "@/content/schemas";

export function FeatureCardGrid({
  cards,
  columns = 3,
  variant = "simple",
}: {
  cards: readonly SimpleCard[];
  columns?: 2 | 3 | 4 | 6;
  variant?: "simple" | "minimal";
}) {
  const colsClass = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
    6: "sm:grid-cols-2 lg:grid-cols-3",
  }[columns];

  return (
    <ul className={cn("grid grid-cols-1 gap-6", colsClass)} role="list">
      {cards.map((card) => {
        const Icon = getIcon(card.icon);
        return (
          <li key={card.title}>
            <Card className="h-full border-border/60 transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                {variant === "simple" ? (
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-bas-tint text-bas-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                ) : null}
                <h3 className="mb-2 text-lg font-semibold tracking-tight text-bas-navy">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
              </CardContent>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

export function ExpandedCardGrid({
  cards,
  columns = 2,
}: {
  cards: readonly ExpandedCard[];
  columns?: 2 | 3;
}) {
  const colsClass = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <ul className={cn("grid grid-cols-1 gap-6", colsClass)} role="list">
      {cards.map((card) => {
        const Icon = getIcon(card.icon);
        return (
          <li key={card.title}>
            <Card className="h-full border-border/60">
              <CardContent className="p-6 sm:p-7">
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-bas-tint text-bas-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-bas-navy">
                    {card.title}
                  </h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                {card.bullets?.length ? (
                  <ul className="space-y-2 border-t border-border/60 pt-4 text-sm text-muted-foreground">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span aria-hidden="true" className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-bas-blue" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </CardContent>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
