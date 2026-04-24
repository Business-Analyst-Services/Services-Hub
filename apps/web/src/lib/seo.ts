/**
 * SEO helpers — wrap Next 16 Metadata API + JSON-LD generators.
 */
import type { Metadata } from "next";
import type { Seo } from "@/content/schemas";
import { site } from "@/content/site";

export function buildMetadata({
  title,
  description,
  path,
  seo,
  image,
}: {
  title: string;
  description: string;
  path: string;
  seo?: Seo;
  image?: string;
}): Metadata {
  const metaTitle = seo?.metaTitle ?? title;
  const metaDescription = seo?.metaDescription ?? description;
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const ogImage = seo?.ogImage ?? image;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: seo?.keywords,
    alternates: { canonical },
    robots: seo?.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonical,
      type: "website",
      siteName: site.name,
      locale: "en_AU",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(item.path, site.url).toString(),
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    areaServed: {
      "@type": "Country",
      name: "Australia",
    },
    url: new URL(`/services/${slug}`, site.url).toString(),
  };
}
