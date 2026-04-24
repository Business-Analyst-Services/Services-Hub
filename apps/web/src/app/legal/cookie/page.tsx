import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How we use cookies and similar technologies on this site.",
  path: "/legal/cookie",
  seo: { noindex: true },
});

export default function CookiePage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p>
        <strong>Placeholder content.</strong> Final cookie disclosures to be supplied
        once analytics + cookie-consent banner are wired up.
      </p>
    </>
  );
}
