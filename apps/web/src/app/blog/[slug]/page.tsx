import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Section } from "@/components/blocks/section";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { getBlogPost, getBlogPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    seo: post.seo,
  });
}

const dateFormatter = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <Section spacing="default">
      <article className="prose prose-neutral mx-auto max-w-3xl prose-headings:font-display prose-headings:tracking-tight prose-h1:text-bas-navy prose-a:text-bas-blue">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Journal", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
        <p className="!mt-8 text-sm text-muted-foreground">
          <time dateTime={post.publishedAt}>
            {dateFormatter.format(new Date(post.publishedAt))}
          </time>{" "}
          · {post.author}
        </p>
        <h1>{post.title}</h1>
        <p className="lead text-lg text-muted-foreground">{post.excerpt}</p>
        <MDXRemote source={post.body} />
      </article>
    </Section>
  );
}
