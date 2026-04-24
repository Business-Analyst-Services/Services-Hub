import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/blocks/section";

export default function NotFound() {
  return (
    <Section spacing="loose">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-display text-sm font-semibold uppercase tracking-wider text-bas-blue">
          404
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-bas-navy sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/services">Browse services</Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
