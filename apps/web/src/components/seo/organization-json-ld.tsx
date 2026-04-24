import { site } from "@/content/site";

export function OrganizationJsonLd() {
  const sameAs = [site.social.linkedin, site.social.twitter, site.social.youtube]
    .filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    email: site.email,
    sameAs: sameAs.length ? sameAs : undefined,
    contactPoint: {
      "@type": "ContactPoint",
      email: site.email,
      contactType: "customer service",
      areaServed: "AU",
      availableLanguage: "English",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
