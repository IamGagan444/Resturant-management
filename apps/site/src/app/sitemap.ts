import type { MetadataRoute } from "next";
import { SITE } from "@/site";
import { LANDINGS } from "@/content/landings";
import { POSTS } from "@/content/blog";

export const dynamic = "force-static";

/** Every public, indexable page of the marketing site, built from the same content lists the pages use. */
export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = POSTS.map((p) => p.updated).sort().at(-1) ?? "2026-12-01";
  return [
    { url: `${SITE.url}/`, lastModified: "2026-12-01", changeFrequency: "monthly", priority: 1 },
    ...LANDINGS.map((p) => ({ url: `${SITE.url}/${p.slug}`, lastModified: p.updated, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${SITE.url}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.7 },
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.updated, changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: `${SITE.url}/demo`, lastModified: "2026-12-02", changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE.url}/contact`, lastModified: "2026-12-01", changeFrequency: "yearly", priority: 0.5 },
  ];
}
