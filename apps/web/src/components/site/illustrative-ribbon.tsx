import { cn } from "@/lib/utils";

/**
 * Visible ribbon flagging placeholder content.
 * Use on every card/section sourced from synthetic data so Chale (and visitors)
 * can see at a glance what still needs replacement with real content.
 */
export function IllustrativeRibbon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-900 ring-1 ring-amber-200",
        className,
      )}
      aria-label="Illustrative example — not real data"
      title="Illustrative example — placeholder content"
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-500" />
      Illustrative
    </span>
  );
}
