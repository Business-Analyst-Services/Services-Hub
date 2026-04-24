import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms governing your use of the Business Analyst Services website.",
  path: "/legal/terms",
  seo: { noindex: true },
});

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p>
        <strong>Placeholder content.</strong> Final terms to be supplied by Chale and
        reviewed by AU legal counsel.
      </p>
    </>
  );
}
