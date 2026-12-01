import type { MetadataRoute } from "next";

/**
 * Guest app host. Crawling is allowed on purpose: every page answers "noindex", and a crawler has to fetch a page to
 * see that (a Disallow here would let bare URLs show up in results without the noindex being read).
 * The /v1 API proxy has nothing for crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/v1/"] }] };
}
