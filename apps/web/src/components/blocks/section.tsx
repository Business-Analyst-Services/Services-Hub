import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  bg?: "default" | "muted" | "navy" | "tint";
  spacing?: "default" | "tight" | "loose";
  containerClassName?: string;
};

const bgClasses: Record<NonNullable<SectionProps["bg"]>, string> = {
  default: "bg-background",
  muted: "bg-muted/40",
  navy: "bg-bas-navy text-bas-navy-foreground",
  tint: "bg-bas-tint",
};

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  default: "py-16 sm:py-20 md:py-24",
  tight: "py-10 sm:py-12 md:py-16",
  loose: "py-20 sm:py-28 md:py-32",
};

export function Section({
  bg = "default",
  spacing = "default",
  className,
  containerClassName,
  children,
  ...rest
}: SectionProps) {
  return (
    <section className={cn(bgClasses[bg], spacingClasses[spacing], className)} {...rest}>
      <div
        className={cn(
          "container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 font-medium uppercase tracking-wider text-bas-blue text-xs">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          {body}
        </p>
      ) : null}
    </div>
  );
}
