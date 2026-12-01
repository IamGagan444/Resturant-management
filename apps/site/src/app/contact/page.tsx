import type { Metadata } from "next";
import { CalendarCheck, Mail, MonitorSmartphone } from "lucide-react";
import { SITE, demoHref, pageMeta } from "@/site";
import { Breadcrumbs, JsonLd, PageShell, breadcrumbLd, btnPrimary } from "@/components/Chrome";

export const metadata: Metadata = pageMeta({
  title: "Contact & Book a Demo",
  description: `Contact ${SITE.name} or book a free 20-minute demo of digital menus, QR and NFC table ordering, kitchen display and billing for your restaurant.`,
  path: "/contact",
});

export default function Contact() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];
  return (
    <PageShell>
      <JsonLd
        graph={[
          breadcrumbLd(crumbs),
          {
            "@type": "ContactPage",
            "@id": `${SITE.url}/contact#page`,
            url: `${SITE.url}/contact`,
            name: `Contact ${SITE.name}`,
            about: { "@id": `${SITE.url}/#org` },
          },
        ]}
      />
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-[1.9rem] font-extrabold leading-tight sm:text-5xl">Talk to us</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-lg">
          Questions about {SITE.name}, pricing for your number of tables, or want to see it working with your own menu? Write to us and we will reply within one
          working day.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="card rounded-3xl p-5 sm:p-6">
            <CalendarCheck className="size-6 text-brand" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold">Book a free demo</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">20 minutes. We set up a sample of your menu and tables and walk you through ordering, the kitchen screen and billing.</p>
            <a href={demoHref} className={`${btnPrimary} mt-5`}>
              Book a demo
            </a>
          </div>
          <div className="card rounded-3xl p-5 sm:p-6">
            <Mail className="size-6 text-brand" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold">Email</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">For pricing, partnerships or support.</p>
            <a href={`mailto:${SITE.email}`} className="mt-5 inline-block break-all text-[15px] font-semibold text-brand hover:underline">
              {SITE.email}
            </a>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-3xl border border-line bg-surface p-5 text-sm sm:p-6">
          <MonitorSmartphone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
          <p className="text-muted">
            Already a customer?{" "}
            <a href={SITE.consoleUrl} className="font-semibold text-ink hover:underline">
              Sign in to your dashboard
            </a>
            .
          </p>
        </div>
      </section>
    </PageShell>
  );
}
