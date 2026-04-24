import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IllustrativeRibbon } from "@/components/site/illustrative-ribbon";
import type { CaseStudy } from "@/content/schemas";

export function CaseStudyGrid({ caseStudies }: { caseStudies: readonly CaseStudy[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
      {caseStudies.map((c) => (
        <li key={c.slug}>
          <Card className="relative h-full overflow-hidden border-border/60">
            {c.illustrative ? <IllustrativeRibbon /> : null}
            <div
              className="aspect-[16/9] w-full bg-gradient-to-br from-bas-tint to-bas-blue/20"
              aria-hidden="true"
            />
            <CardContent className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Badge variant="secondary">{c.industry}</Badge>
                <span className="text-xs text-muted-foreground">{c.quarter}</span>
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight text-bas-navy">
                {c.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
              <dl className="grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
                {c.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="text-xs text-muted-foreground">{m.label}</dt>
                    <dd className="font-display text-lg font-semibold text-bas-blue">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
