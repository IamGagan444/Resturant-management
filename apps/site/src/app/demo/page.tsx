import type { Metadata } from "next";
import { CalendarCheck, PhoneCall, Sparkles } from "lucide-react";
import { SITE, pageMeta } from "@/site";
import { Breadcrumbs, JsonLd, PageShell, breadcrumbLd } from "@/components/Chrome";
import { DemoForm } from "@/components/DemoForm";

export const metadata: Metadata = pageMeta({
  title: "Book a Free Demo",
  description: `Book a free 20-minute demo of ${SITE.name}: tell us about your restaurant and we will call you to set up a sample menu, QR and NFC ordering, kitchen display and GST billing.`,
  path: "/demo",
});

const STEPS = [
  { icon: PhoneCall, title: "We call you", text: "Within one working day, at the time that suits you." },
  { icon: Sparkles, title: "We set up a sample", text: "Your menu and tables, so the demo looks like your restaurant." },
  { icon: CalendarCheck, title: "20-minute walkthrough", text: "From a guest's first tap to the kitchen screen and the GST bill." },
];

export default function Demo() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Book a demo", path: "/demo" },
  ];
  return (
    <PageShell>
      <JsonLd graph={[breadcrumbLd(crumbs), { "@type": "WebPage", "@id": `${SITE.url}/demo#page`, url: `${SITE.url}/demo`, name: `Book a ${SITE.name} demo` }]} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="text-[1.9rem] font-extrabold leading-tight sm:text-5xl">Book a free demo</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-lg">Tell us about your restaurant and where it is. We'll call you back to fix a time.</p>
          <ol className="mt-8 space-y-5">
            {STEPS.map((s) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold">{s.title}</span>
                  <span className="block text-sm leading-relaxed text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            Prefer email?{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-ink hover:underline">
              {SITE.email}
            </a>
          </p>
        </div>
        <div className="relative">
          <DemoForm />
        </div>
      </section>
    </PageShell>
  );
}
