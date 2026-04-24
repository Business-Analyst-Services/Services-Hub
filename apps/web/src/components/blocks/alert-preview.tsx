import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IllustrativeRibbon } from "@/components/site/illustrative-ribbon";
import type { AlertExample } from "@/content/schemas";

export function AlertPreviewGrid({ alerts }: { alerts: readonly AlertExample[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2" role="list">
      {alerts.map((a) => (
        <li key={a.slug}>
          <Card className="relative h-full border-border/60 transition-shadow hover:shadow-md">
            {a.illustrative ? <IllustrativeRibbon /> : null}
            <CardContent className="p-5">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-bas-blue/10 font-display text-xs font-semibold text-bas-blue">
                    {a.matchPercent}%
                  </span>
                  <span className="text-xs text-muted-foreground">{a.postedAgo}</span>
                </div>
              </div>
              <h3 className="mb-1 text-base font-semibold leading-tight text-bas-navy">
                {a.title}
              </h3>
              <p className="mb-2 text-sm font-medium text-bas-blue">{a.company}</p>
              <p className="mb-3 text-xs text-muted-foreground">
                {a.location} · {a.salaryRange}
              </p>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
              <ul className="flex flex-wrap gap-1.5" role="list">
                {a.tags.map((t) => (
                  <li key={t}>
                    <Badge variant="secondary" className="text-[11px]">
                      {t}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
