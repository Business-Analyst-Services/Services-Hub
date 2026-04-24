import Link from "next/link";
import { differentiators } from "@/content/differentiators";
import { site } from "@/content/site";
import { BrandMark } from "@/components/site/brand-mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-bas-navy text-bas-navy-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
              <BrandMark className="h-9 w-9" />
              <span className="font-display text-base font-semibold tracking-tight">
                {site.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {site.footer.tagline}
            </p>
          </div>

          <FooterColumn title="Quick Links">
            {site.nav.primary.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            {differentiators.map((d) => (
              <FooterLink key={d.slug} href={`/services/${d.slug}`}>
                {d.shortTitle ?? d.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Capability Tracks">
            {site.footer.capabilityTracks.map((t) => (
              <FooterLink key={t.href} href={t.href}>
                {t.label}
              </FooterLink>
            ))}
          </FooterColumn>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/60">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {site.footer.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-white/70 transition-colors hover:text-white"
      >
        {children}
      </Link>
    </li>
  );
}
