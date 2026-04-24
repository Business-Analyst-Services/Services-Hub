import type { MetadataRoute } from "next";
import { differentiators } from "@/content/differentiators";
import { capabilityTracks } from "@/content/capability-tracks";
import { getBlogPosts } from "@/lib/content";
import { site } from "@/content/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = site.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/legal/accessibility`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const differentiatorRoutes: MetadataRoute.Sitemap = differentiators.map((d) => ({
    url: `${baseUrl}/services/${d.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const trackRoutes: MetadataRoute.Sitemap = capabilityTracks.map((t) => ({
    url: `${baseUrl}/solutions/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const posts = await getBlogPosts();
  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...differentiatorRoutes, ...trackRoutes, ...postRoutes];
}
