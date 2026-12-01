import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import { SITE, demoHref, pageMeta } from "@/site";
import { LANDINGS, landingBySlug } from "@/content/landings";
import { POSTS } from "@/content/blog";
import { Breadcrumbs, CtaBand, JsonLd, PageShell, breadcrumbLd, btnGhost, btnPrimary } from "@/components/Chrome";

// Static export: exactly these solution pages exist; anything else is a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => LANDINGS.map((p) => ({ landing: p.slug }));

type Props = { params: Promise<{ landing: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = landingBySlug((await params).landing);
  if (!page) return {};
  return pageMeta({ title: page.title, description: page.description, path: `/${page.slug}` });
}

export default async function SolutionPage({ params }: Props) {
  const page = landingBySlug((await params).landing);
  if (!page) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: page.navLabel, path: `/${page.slug}` },
  ];
  const related = page.related.map((s) => landingBySlug(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const articles = POSTS.filter((a) => a.related.includes(page.slug));

  return (
    <PageShell>
      <JsonLd
        graph={[
          breadcrumbLd(crumbs),
          {
            "@type": "WebPage",
            "@id": `${SITE.url}/${page.slug}#page`,
            url: `${SITE.url}/${page.slug}`,
            name: page.title,
            description: page.description,
            inLanguage: "en-IN",
            dateModified: page.updated,
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}/#software` },
          },
          {
            "@type": "FAQPage",
            mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />

      <section className="relative isolate">
        <div className="aurora opacity-70" />
        <div className="mx-auto max-w-3xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
          <Breadcrumbs items={crumbs} />
          <p className="mb-3 inline-flex items-center rounded-full border border-line bg-surface/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand sm:text-xs">
            {page.eyebrow}
          </p>
          <h1 className="text-[1.9rem] font-extrabold leading-[1.1] sm:text-5xl">{page.h1}</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted sm:mt-5 sm:text-lg">{page.intro}</p>
          <div className="mt-6 flex flex-col gap-2.5 min-[420px]:flex-row sm:mt-8">
            <a href={demoHref} className={`${btnPrimary} group`}>
              Book a free demo <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/#features" className={btnGhost}>
              See all features
            </a>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        {page.sections.map((s, i) => (
          <section key={s.h2} data-reveal style={{ "--i": 0 } as React.CSSProperties} className={i ? "mt-10 sm:mt-14" : "mt-4"}>
            <h2 className="text-[1.3rem] font-extrabold leading-snug sm:text-[1.75rem]">{s.h2}</h2>
            {s.paras.map((p) => (
              <p key={p.slice(0, 40)} className="mt-3 text-[15px] leading-relaxed text-muted sm:text-[17px]">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-4 space-y-2.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[15px] leading-relaxed sm:text-[17px]">
                    <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      <section aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 id="faq-title" className="mb-5 text-[1.3rem] font-extrabold sm:text-[1.75rem]">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {page.faq.map((f) => (
            <details key={f.q} className="faq group rounded-2xl border border-line bg-surface px-4 py-3.5 transition-colors open:border-brand/40 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-[15px] font-bold sm:text-[17px] [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sunken text-muted transition-transform duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-brand-ink" aria-hidden="true">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="pb-2 pt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="related-title" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <h2 id="related-title" className="mb-5 text-center text-[1.3rem] font-extrabold sm:text-[1.75rem]">
          Related solutions
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {related.map((r, i) => (
            <a key={r.slug} href={`/${r.slug}`} data-reveal data-spotlight style={{ "--i": i } as React.CSSProperties} className="card group block rounded-3xl p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">{r.eyebrow}</p>
              <p className="mt-2 font-display text-base font-bold sm:text-lg">{r.navLabel}</p>
              <p className="mt-2 line-clamp-3 text-sm text-muted">{r.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Learn more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
        {articles.length > 0 && (
          <div className="mx-auto mt-10 max-w-3xl">
            <h2 className="mb-3 text-lg font-bold">From the blog</h2>
            <ul className="space-y-2">
              {articles.map((a) => (
                <li key={a.slug}>
                  <a href={`/blog/${a.slug}`} className="text-[15px] font-medium text-brand hover:underline">
                    {a.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <CtaBand title={`Try ${SITE.name} in your restaurant`} />
    </PageShell>
  );
}
