import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SITE, pageMeta } from "@/site";
import { POSTS } from "@/content/blog";
import { Breadcrumbs, CtaBand, JsonLd, PageShell, breadcrumbLd } from "@/components/Chrome";

export const metadata: Metadata = pageMeta({
  title: "Restaurant Guides: Digital Menus & QR Ordering",
  description: "Practical guides for restaurant owners on digital menus, QR code and NFC ordering, menu design, kitchen workflow and getting more Google reviews.",
  path: "/blog",
});

const dateFmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ];
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <PageShell>
      <JsonLd
        graph={[
          breadcrumbLd(crumbs),
          {
            "@type": "Blog",
            "@id": `${SITE.url}/blog#blog`,
            url: `${SITE.url}/blog`,
            name: `${SITE.name} blog`,
            publisher: { "@id": `${SITE.url}/#org` },
            blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.published })),
          },
        ]}
      />
      <section className="mx-auto max-w-4xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-[1.9rem] font-extrabold leading-tight sm:text-5xl">Guides for restaurant owners</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-lg">
          Practical, no-nonsense advice on digital menus, table ordering, menu design and running a smoother service.
        </p>
      </section>
      <section aria-label="Articles" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-2">
          {posts.map((p, i) => (
            <li key={p.slug} data-reveal style={{ "--i": i % 2 } as React.CSSProperties}>
              <a href={`/blog/${p.slug}`} data-spotlight className="card group flex h-full flex-col rounded-3xl p-5 sm:p-6">
                <p className="text-xs text-muted">
                  <time dateTime={p.published}>{dateFmt(p.published)}</time> · {p.readMin} min read
                </p>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Read article <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="See it in your own restaurant" />
    </PageShell>
  );
}
