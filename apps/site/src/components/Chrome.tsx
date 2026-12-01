import type { ReactNode } from "react";
import { ArrowRight, ChevronRight, Menu } from "lucide-react";
import { SITE, demoHref } from "@/site";
import { LANDINGS } from "@/content/landings";
import { Motion } from "@/app/Motion";

/**
 * Shared page chrome for every public page: header, footer, breadcrumbs, call-to-action band and JSON-LD.
 * All navigation is plain <a href> links, so crawlers can follow every page from every other page.
 */

export const btnBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-[transform,filter,background-color] duration-200 active:scale-[0.97] sm:px-6 sm:py-3 sm:text-[15px]";
export const btnPrimary = `${btnBase} bg-brand text-brand-ink shadow-[0_8px_24px_-10px_var(--brand)] hover:brightness-110`;
export const btnGhost = `${btnBase} border border-line bg-surface/80 text-ink backdrop-blur hover:bg-sunken`;

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight" aria-label={`${SITE.name} home`}>
      <img src="/icon.svg" alt="" width={32} height={32} className="rounded-lg" />
      {SITE.name}
    </a>
  );
}

const NAV = [
  { href: "/#features", label: "Features" },
  { href: "/digital-menu", label: "Digital menu" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header data-elevate className="sticky top-0 z-30 border-b border-line/60 bg-bg/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium text-muted md:flex">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-3.5 py-2 transition-colors hover:bg-sunken hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={SITE.consoleUrl} className="hidden rounded-full px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-sunken sm:inline-flex">
            Sign in
          </a>
          <a
            href={demoHref}
            className="hidden whitespace-nowrap rounded-full bg-brand px-3.5 py-1.5 text-[13px] font-semibold text-brand-ink transition hover:brightness-110 min-[400px]:inline-flex sm:px-4 sm:py-2 sm:text-sm"
          >
            Book a demo
          </a>
          {/* phones: a menu that needs no JavaScript */}
          <details data-mobile-menu className="mobile-menu relative md:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-line bg-surface" aria-label="Menu">
              <Menu className="size-5" aria-hidden="true" />
            </summary>
            <div className="menu-panel absolute right-0 top-12 w-64 rounded-2xl border border-line bg-surface p-2 shadow-lift">
              {NAV.map((l) => (
                <a key={l.href} href={l.href} className="block rounded-xl px-4 py-2.5 text-[15px] font-medium hover:bg-sunken">
                  {l.label}
                </a>
              ))}
              <p className="px-4 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Solutions</p>
              {LANDINGS.filter((p) => p.slug !== "digital-menu").map((p) => (
                <a key={p.slug} href={`/${p.slug}`} className="block rounded-xl px-4 py-2 text-sm hover:bg-sunken">
                  {p.navLabel}
                </a>
              ))}
              <a href={SITE.consoleUrl} className="mt-1 block rounded-xl px-4 py-2.5 text-[15px] font-medium hover:bg-sunken">
                Sign in
              </a>
              <a href={demoHref} className="mt-1 block rounded-xl bg-brand px-4 py-2.5 text-center text-[15px] font-semibold text-brand-ink">
                Book a demo
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-xs text-muted">Digital menus, QR and NFC ordering, kitchen display and billing for restaurants in India.</p>
          <a href={`mailto:${SITE.email}`} className="text-muted hover:text-ink">
            {SITE.email}
          </a>
        </div>
        <nav aria-label="Solutions">
          <p className="mb-3 font-semibold">Solutions</p>
          <ul className="space-y-2 text-muted">
            {LANDINGS.map((p) => (
              <li key={p.slug}>
                <a href={`/${p.slug}`} className="hover:text-ink">
                  {p.navLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="mb-3 font-semibold">Company</p>
          <ul className="space-y-2 text-muted">
            <li>
              <a href="/#features" className="hover:text-ink">
                Features
              </a>
            </li>
            <li>
              <a href="/blog" className="hover:text-ink">
                Blog
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-ink">
                Contact
              </a>
            </li>
            <li>
              <a href={SITE.consoleUrl} className="hover:text-ink">
                Sign in
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="pb-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} {SITE.name}
      </p>
    </footer>
  );
}

export interface Crumb {
  name: string;
  path: string;
}

/** Visible breadcrumb trail; the matching BreadcrumbList JSON-LD comes from breadcrumbLd(). */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-ink">
                {c.name}
              </span>
            ) : (
              <a href={c.path} className="hover:text-ink">
                {c.name}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const breadcrumbLd = (items: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE.url}${c.path === "/" ? "/" : c.path}` })),
});

/** One JSON-LD script per page; `<` escaped so content can never close the script tag. */
export function JsonLd({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function CtaBand({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section aria-label="Book a demo" className="px-4 pb-20 sm:px-6 sm:pb-28">
      <div data-reveal="scale" className="ring relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-5 py-11 text-center text-bg sm:px-12 sm:py-16">
        <div className="aurora opacity-60" />
        <h2 className="text-[1.45rem] font-extrabold leading-tight sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] opacity-75 sm:mt-4 sm:text-lg">
          {children ?? "Book a 20-minute demo. We set up your menu and tables and show you the full flow, from the first tap to the GST bill."}
        </p>
        <a href={demoHref} className={`${btnPrimary} group mt-7`}>
          Book a free demo <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}

/** Standard page frame: header, main content, footer, plus the motion script. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-ink">
        Skip to content
      </a>
      <Header />
      <main id="main" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
      <Motion />
    </>
  );
}
