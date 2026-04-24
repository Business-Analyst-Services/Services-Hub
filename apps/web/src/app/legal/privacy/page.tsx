import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Business Analyst Services collects, uses, and protects your information.",
  path: "/legal/privacy",
  seo: { noindex: true },
});

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>
        <strong>Placeholder content.</strong> This is a stub Privacy Policy. Chale to
        supply final policy reviewed by AU legal counsel before launch (Australian
        Privacy Act 1988 + GDPR if EU visitors are expected).
      </p>
      <h2>Information we collect</h2>
      <p>To be supplied.</p>
      <h2>How we use your information</h2>
      <p>To be supplied.</p>
      <h2>Cookies and tracking</h2>
      <p>To be supplied.</p>
      <h2>Your rights</h2>
      <p>To be supplied.</p>
      <h2>Contact</h2>
      <p>Privacy enquiries: gday@business-analyst.services</p>
    </>
  );
}
