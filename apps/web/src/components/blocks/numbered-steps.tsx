import type { NumberedItem } from "@/content/schemas";

export function NumberedSteps({ steps }: { steps: readonly NumberedItem[] }) {
  return (
    <ol className="relative space-y-8 border-l border-border/70 pl-8 sm:space-y-10">
      {steps.map((step, i) => (
        <li key={step.title} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-12 top-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-bas-blue font-display text-sm font-semibold text-bas-blue-foreground shadow-sm ring-4 ring-background"
          >
            {i + 1}
          </span>
          <h3 className="mb-2 text-lg font-semibold tracking-tight text-bas-navy">
            {step.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
