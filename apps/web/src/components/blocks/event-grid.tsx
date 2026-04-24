import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IllustrativeRibbon } from "@/components/site/illustrative-ribbon";
import type { Event } from "@/content/schemas";

const dateFormatter = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function EventGrid({ events }: { events: readonly Event[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2" role="list">
      {events.map((e) => {
        const date = new Date(e.date);
        const endDate = e.endDate ? new Date(e.endDate) : null;
        const dateLabel = endDate
          ? `${dateFormatter.format(date)} – ${dateFormatter.format(endDate)}`
          : dateFormatter.format(date);
        return (
          <li key={e.slug}>
            <Card className="relative h-full overflow-hidden border-border/60">
              {e.illustrative ? <IllustrativeRibbon /> : null}
              <div
                className="aspect-[16/9] w-full bg-gradient-to-br from-bas-blue/10 via-bas-tint to-bas-teal/20"
                aria-hidden="true"
              />
              <CardContent className="flex h-full flex-col p-6">
                <div className="mb-3 flex items-center gap-2">
                  <Badge variant="secondary">{e.type}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={e.date}>{dateLabel}</time>
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold tracking-tight text-bas-navy">
                  {e.title}
                </h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {e.description}
                </p>
                <p className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {e.location}
                </p>
                <Button asChild variant="outline" size="sm" className="w-fit">
                  <Link href={e.ctaHref}>{e.ctaLabel}</Link>
                </Button>
              </CardContent>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
