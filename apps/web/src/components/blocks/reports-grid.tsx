import { BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { IllustrativeRibbon } from "@/components/site/illustrative-ribbon";
import type { Report } from "@/content/schemas";

export function ReportsGrid({ reports }: { reports: readonly Report[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
      {reports.map((r) => (
        <li key={r.slug}>
          <Card className="relative h-full border-border/60 transition-shadow hover:shadow-md">
            {r.illustrative ? <IllustrativeRibbon /> : null}
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 flex aspect-[5/3] items-center justify-center rounded-lg bg-gradient-to-br from-bas-tint to-bas-blue/15">
                <BarChart3 className="h-10 w-10 text-bas-blue/60" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight text-bas-navy">
                {r.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.description}</p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
