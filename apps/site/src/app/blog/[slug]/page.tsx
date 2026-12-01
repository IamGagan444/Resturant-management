import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SITE, pageMeta } from "@/site";
import { AUTHOR, POSTS, postBySlug, type Block } from "@/content/blog";
import { landingBySlug } from "@/content/landings";
import { Breadcrumbs, CtaBand, JsonLd, PageShell, breadcrumbLd } from "@/components/Chrome";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    absoluteTitle: true, // article titles are already ~60 characters; no " | Dishcart" suffix
    type: "article",
    published: post.published,
    updated: post.updated,
  });
}

const dateFmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Render({ b }: { b: Block }) {
  if ("h2" in b) return <h2 className="mt-10 text-[1.3rem] font-extrabold leading-snug sm:text-[1.6rem]">{b.h2}</h2>;
  if ("p" in b) return <p className="mt-4 text-[15px] leading-[1.75] text-ink/85 sm:text-[17px]">{b.p}</p>;
  const List = "ul" in b ? "ul" : "ol";
  const items = "ul" in b ? b.ul : b.ol;
  return (
    <List className={`mt-4 space-y-2 pl-5 text-[15px] leading-relaxed text-ink/85 sm:text-[17px] ${List === "ul" ? "list-disc" : "list-decimal"} marker:text-brand`}>
      {items.map((t) => (
        <li key={t} className="pl-1">
          {t}
        </li>
      ))}
    </List>
  );
}

export default async function Article({ params }: Props) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  const url = `${SITE.url}/blog/${post.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];
  const solutions = post.related.map((s) => landingBySlug(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const more = POSTS.filter((p) => p.slug !== post.slug);

  return (
    <PageShell>
      <JsonLd
        graph={[
          breadcrumbLd(crumbs),
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            mainEntityOfPage: url,
            headline: post.title,
            description: post.description,
            datePublished: post.published,
            dateModified: post.updated,
            inLanguage: "en-IN",
            image: `${SITE.url}/opengraph-image`,
            author: { "@type": "Organization", name: AUTHOR.name, url: `${SITE.url}${AUTHOR.url}` },
            publisher: { "@id": `${SITE.url}/#org` },
          },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 pb-14 pt-8 sm:px-6 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        <header>
          <h1 className="text-[1.75rem] font-extrabold leading-[1.15] sm:text-[2.6rem]">{post.title}</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-lg">{post.description}</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-line pb-6 text-[13px] text-muted">
            <span>
              By{" "}
              <a href={AUTHOR.url} className="font-semibold text-ink hover:underline">
                {AUTHOR.name}
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={post.published}>{dateFmt(post.published)}</time>
            </span>
            {post.updated !== post.published && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={post.updated}>{dateFmt(post.updated)}</time>
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{post.readMin} min read</span>
          </p>
        </header>
        <div className="mt-2">
          {post.blocks.map((b, i) => (
            <Render key={i} b={b} />
          ))}
        </div>

        {solutions.length > 0 && (
          <aside aria-label="Related solutions" className="mt-12 rounded-3xl border border-line bg-surface p-5 sm:p-6">
            <p className="font-display text-lg font-bold">See how {SITE.name} does it</p>
            <ul className="mt-3 space-y-2">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <a href={`/${s.slug}`} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline">
                    {s.navLabel} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {more.length > 0 && (
          <nav aria-label="More articles" className="mt-10">
            <p className="mb-3 font-display text-lg font-bold">More guides</p>
            <ul className="space-y-2">
              {more.map((p) => (
                <li key={p.slug}>
                  <a href={`/blog/${p.slug}`} className="text-[15px] text-ink/85 hover:text-brand hover:underline">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
      <CtaBand title={`Run your menu on ${SITE.name}`} />
    </PageShell>
  );
}
