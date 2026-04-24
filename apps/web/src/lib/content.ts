/**
 * Content loaders.
 *
 * Most collections are exported directly as typed arrays from `src/content/*`
 * (validated by Zod at module-load time). This file centralises the public API
 * and adds async loaders for MDX-backed collections like blog posts.
 */
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { blogPostFrontmatter, type BlogPostFrontmatter } from "@/content/schemas";

export { differentiators, getDifferentiator } from "@/content/differentiators";
export { capabilityTracks, getCapabilityTrack } from "@/content/capability-tracks";
export { caseStudies } from "@/content/case-studies";
export { events } from "@/content/events";
export { testimonials } from "@/content/testimonials";
export { alertExamples } from "@/content/alert-examples";
export { reports } from "@/content/reports";
export { team } from "@/content/team";
export { site } from "@/content/site";

/* -------------------------------------------------------------------------- */
/* Blog                                                                        */
/* -------------------------------------------------------------------------- */

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

export const getBlogPosts = cache(
  async (): Promise<(BlogPostFrontmatter & { body: string })[]> => {
    let entries: string[] = [];
    try {
      entries = await fs.readdir(BLOG_DIR);
    } catch {
      return [];
    }
    const posts = await Promise.all(
      entries
        .filter((f) => f.endsWith(".mdx"))
        .map(async (file) => {
          const source = await fs.readFile(path.join(BLOG_DIR, file), "utf-8");
          const { data, content } = matter(source);
          const parsed = blogPostFrontmatter.parse({
            slug: file.replace(/\.mdx$/, ""),
            ...data,
          });
          return { ...parsed, body: content };
        }),
    );
    return posts
      .filter((p) => !p.draft)
      .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  },
);

export const getBlogPost = cache(
  async (slug: string): Promise<(BlogPostFrontmatter & { body: string }) | undefined> => {
    const posts = await getBlogPosts();
    return posts.find((p) => p.slug === slug);
  },
);
