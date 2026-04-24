import { cn } from "@/lib/utils";

/**
 * BAS monogram. Placeholder mark until Chale supplies the final SVG.
 * Concentric-ring style on bas-blue with a "BA" wordmark inside.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-bas-blue text-bas-blue-foreground shadow-sm",
        className,
      )}
    >
      <span className="font-display text-sm font-bold tracking-tighter">BA</span>
    </span>
  );
}
