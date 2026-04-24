import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Accessibility Statement",
  description: "Our commitment to accessible design.",
  path: "/legal/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <h1>Accessibility Statement</h1>
      <p>
        Business Analyst Services is committed to making our website accessible to as
        many people as possible. We aim to meet the WCAG 2.1 Level AA conformance
        standard.
      </p>
      <h2>What we do</h2>
      <ul>
        <li>Semantic HTML with clear heading hierarchy</li>
        <li>Keyboard-navigable interface with visible focus states</li>
        <li>Sufficient colour contrast for text and interactive elements</li>
        <li>Alt text for meaningful images</li>
        <li>Respect for <code>prefers-reduced-motion</code></li>
        <li>Skip-to-content link on every page</li>
      </ul>
      <h2>Reporting accessibility issues</h2>
      <p>
        If you encounter an accessibility barrier on our site, please email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> and we&rsquo;ll address it
        promptly.
      </p>
    </>
  );
}
