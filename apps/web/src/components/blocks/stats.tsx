import type { Stat, Metric } from "@/content/schemas";
import { cn } from "@/lib/utils";

export function StatRow({
  stats,
  variant = "light",
}: {
  stats: readonly Stat[];
  variant?: "light" | "navy";
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-6 sm:grid-cols-4",
        variant === "navy" ? "text-bas-navy-foreground" : "",
      )}
      role="list"
    >
      {stats.map((s) => (
        <li key={s.label} className="text-center">
          <p className="font-display text-3xl font-semibold tracking-tight text-bas-blue sm:text-4xl">
            {s.value}
          </p>
          <p
            className={cn(
              "mt-1 text-sm font-medium",
              variant === "navy" ? "text-white/70" : "text-muted-foreground",
            )}
          >
            {s.label}
          </p>
          {s.caption ? (
            <p className="mt-0.5 text-xs text-muted-foreground/70">{s.caption}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function ProgressBars({ items }: { items: readonly Metric[] }) {
  return (
    <ul className="space-y-5" role="list">
      {items.map((m) => {
        const numericValue = Number(String(m.value).replace(/[^\d.]/g, ""));
        const percent = Number.isFinite(numericValue) ? Math.min(numericValue, 100) : 0;
        return (
          <li key={m.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-bas-navy">{m.label}</span>
              <span className="font-display font-semibold text-bas-blue">{m.value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-bas-blue transition-all"
                style={{ width: `${percent}%` }}
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={m.label}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
