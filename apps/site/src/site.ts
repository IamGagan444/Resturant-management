/**
 * Brand + SEO settings in one place. Renaming the product or moving domains = edit this file (or set the env vars).
 * The URL must be the final canonical address (https, no trailing slash): canonical tags, the sitemap,
 * Open Graph and structured data are all built from it.
 */
export const SITE = {
  name: "Dishcart",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dishcart.in").replace(/\/+$/, ""),
  // Contact address shown on the site.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@dishcart.in",
  // The API: the "Book a demo" form posts here.
  apiUrl: (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").replace(/\/+$/, ""),
  // Address of the staff console (owners' "Sign in" link).
  consoleUrl: process.env.NEXT_PUBLIC_CONSOLE_URL ?? "https://app.dishcart.in",
  // Google shows ~60 characters of a title (with the name) and ~155 of a description.
  title: "Digital Menu, QR & NFC Ordering for Restaurants",
  description:
    "Dishcart is a digital menu for restaurants: guests tap an NFC card or scan a QR code to order and pay by UPI. Kitchen display and GST billing built in.",
  keywords: [
    "Dishcart",
    "digital menu for restaurants",
    "QR code menu for restaurants",
    "NFC menu for restaurants",
    "restaurant menu management software",
    "digital restaurant ordering system",
    "3D digital menu for restaurants",
    "QR code menu ordering",
    "restaurant POS India",
    "kitchen display system",
    "KOT software",
    "restaurant billing software",
    "UPI table payment",
    "GST billing restaurant",
    "waiter app",
    "hotel restaurant software",
    "contactless ordering",
  ],
} as const;

/** Every "Book a demo" button opens the form; its details reach the super admin's Demo requests page. */
export const demoHref = "/demo";

/**
 * Per-page metadata: unique title + description, a self-referencing canonical, and matching Open Graph / Twitter
 * tags. The Open Graph image comes from app/opengraph-image.tsx for every page.
 */
export function pageMeta(o: { title: string; description: string; path: string; absoluteTitle?: boolean; type?: "website" | "article"; published?: string; updated?: string }) {
  const full = o.absoluteTitle ? o.title : `${o.title} | ${SITE.name}`;
  return {
    title: o.absoluteTitle ? { absolute: o.title } : o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      type: o.type ?? "website",
      url: o.path,
      siteName: SITE.name,
      title: full,
      description: o.description,
      locale: "en_IN",
      // set explicitly: a page-level openGraph object replaces the inherited one, image included
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name}: digital menu, QR & NFC ordering for restaurants` }],
      ...(o.type === "article" && { publishedTime: o.published, modifiedTime: o.updated, authors: [`${SITE.url}/contact`] }),
    },
    twitter: { card: "summary_large_image" as const, title: full, description: o.description, images: ["/opengraph-image"] },
  };
}
