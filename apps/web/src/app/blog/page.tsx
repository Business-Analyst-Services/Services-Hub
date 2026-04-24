import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/blocks/hero";
import { Section } from "@/components/blocks/section";
import { Card, CardContent } from "@/components/ui/card";
import { getBlogPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Journal",
  description: "The thinking behind our work — BA hiring, capability, and craft.",
  path: "/blog",
});

const dateFormatter = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <Hero
        eyebrow="Journal"
        title="Notes from the practice"
        body="Our thinking on Business Analyst hiring, capability development, and the craft of business analysis."
      />
      <Section>
        {posts.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No posts yet. The first one is coming soon.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Card className="h-full border-border/60 transition-shadow hover:shadow-md">
                    <CardContent className="flex h-full flex-col p-6">
                      <time
                        dateTime={post.publishedAt}
                        className="text-xs text-muted-foreground"
                      >
                        {dateFormatter.format(new Date(post.publishedAt))}
                      </time>
                      <h2 className="mt-2 mb-3 text-xl font-semibold tracking-tight text-bas-navy">
                        {post.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
