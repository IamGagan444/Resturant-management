import {
  ArrowRight,
  Box,
  CalendarCheck,
  Nfc,
  Star,
  Tags,
  BellRing,
  Check,
  ChefHat,
  IndianRupee,
  Languages,
  LayoutDashboard,
  Menu,
  Plus,
  Sparkles,
  PackageX,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { SITE, demoHref } from "@/site";
import { Motion } from "./Motion";

const STEPS = [
  { n: "1", title: "Guest taps or scans", body: "A tap on the NFC card (or a scan of its QR code) opens your menu in the phone's browser. Nothing to download, no sign-up." },
  { n: "2", title: "Kitchen gets the KOT", body: "The order lands on the right station's screen (tandoor, kitchen, bar) with a chime, in under a second." },
  { n: "3", title: "Waiter serves", body: "When the dish is ready the waiter's phone buzzes. The guest watches every step on their own tracker." },
  { n: "4", title: "Pay by UPI", body: "Guests pay from the table, or at the counter by cash or card. The GST bill goes out on WhatsApp." },
];

const FEATURES = [
  {
    icon: QrCode,
    title: "QR table ordering",
    body: "A fast, photo-rich menu that opens instantly. Friends at the same table join with a 4-digit table code and order together.",
  },
  {
    icon: Nfc,
    title: "Tap-to-order NFC cards",
    body: "Guests tap their phone on a branded card on the table and the menu opens in a second. A QR code on the same card covers phones without NFC.",
  },
  {
    icon: Box,
    title: "3D & AR dishes",
    body: "Add a 3D model to any dish: guests spin it in 3D or place it on their own table in AR before they order. Plus sharp photos for every dish.",
  },
  {
    icon: Tags,
    title: "Smart tags that sell",
    body: "Bestseller, Chef's choice, Must try, New launch and more. Put them on your high-margin dishes and watch those orders grow.",
  },
  {
    icon: Star,
    title: "Google review card",
    body: "When the bill comes, guests tap the review card and land straight on your Google review page. More 5-star reviews, less asking.",
  },
  {
    icon: CalendarCheck,
    title: "Staff attendance, automatic",
    body: "See who came in today, who is on duty right now, and everyone's hours, straight from their sign-ins. Mark leave and week offs in a tap.",
  },
  {
    icon: ChefHat,
    title: "Kitchen display (KDS)",
    body: "Tickets split by station. Cards turn amber, then red, as they age against each dish's prep time, so nothing is forgotten.",
  },
  {
    icon: BellRing,
    title: "Waiter app",
    body: "Each waiter sees only their tables: food ready to pick up, guest requests, and tables waiting to be cleaned.",
  },
  {
    icon: IndianRupee,
    title: "UPI payments & split bills",
    body: "“Pay now” holds an order until the UPI payment succeeds. Split any bill equally, by guest or by item. Money goes to your own account.",
  },
  {
    icon: ReceiptText,
    title: "GST billing",
    body: "Correct GST per rate on every invoice. Send the digital bill by WhatsApp or SMS and skip the printer roll.",
  },
  {
    icon: PackageX,
    title: "Live stock control",
    body: "Mark a dish out of stock and it disappears from every guest's menu at once. If it runs out mid-order, the guest picks a swap.",
  },
  {
    icon: LayoutDashboard,
    title: "Live floor & day report",
    body: "A map of every table: who is seated, for how long, what is cooking and what is due. Daily sales, GST and top items, ready to print.",
  },
  {
    icon: WifiOff,
    title: "Works when the internet doesn't",
    body: "The kitchen keeps working through Wi-Fi drops. Every tap is saved and syncs the moment the connection is back.",
  },
  {
    icon: Languages,
    title: "Menus in your guests' language",
    body: "English, हिन्दी, ଓଡ଼ିଆ and తెలుగు. Guests switch with one tap; your default language shows first.",
  },
];

const ROLES = [
  { who: "Owners", what: "Live floor, day reports, menu and price control, audit log of every void and discount." },
  { who: "Kitchen", what: "One tap to start a dish, one tap when it's ready. Big type, dark screen, made for a busy pass." },
  { who: "Waiters", what: "Alerts on their own phone. Picked up, served, table cleaned. Nothing to write down." },
  { who: "Cashier", what: "Open any table, split the bill, take cash, card or UPI, and send the GST invoice." },
];

const FAQ = [
  {
    q: "Do my guests need to download an app?",
    a: `No. Guests scan the QR code on the table and the menu opens in their phone's browser. They enter a name and order. That's it.`,
  },
  {
    q: "What hardware do I need?",
    a: `Nothing special. ${SITE.name} runs in the browser on the phones, tablets and computers you already have: a tablet or TV for the kitchen, phones for waiters, any computer for the counter. Staff sign in on a paired device with their own PIN.`,
  },
  {
    q: "How do UPI payments work? Who holds the money?",
    a: "Payments go through your own Razorpay account, so your restaurant is the merchant and money settles straight to your bank. Guests can pay before the food is cooked (“Pay now”) or at the end of the meal.",
  },
  {
    q: "What happens if the internet goes down?",
    a: "The kitchen screen keeps working. Taps are saved on the device and sync within seconds once the connection returns. For restaurants with unreliable internet, a small local hub keeps all devices talking over your own Wi-Fi.",
  },
  {
    q: "Does it handle GST?",
    a: "Yes. Prices can be tax-exclusive or inclusive, every invoice shows GST per rate, and the day report totals GST for your filings.",
  },
  {
    q: "Is it only for restaurants?",
    a: "It works for restaurants, cafés, bars and hotel restaurants: anywhere guests sit at a table and order, plus parcel orders at the counter.",
  },
  {
    q: "How does the NFC table card work?",
    a: "Each card holds your table's menu link. Guests tap it with their phone (iPhones and most Android phones read NFC with no app) and the menu opens. The same card has a QR code for phones without NFC. You can write cards yourself from the dashboard on an Android phone.",
  },
  {
    q: "How is staff attendance tracked?",
    a: "Staff already sign in on the kitchen screen, waiter phone or counter with their PIN. Those sign-ins become the attendance register automatically: first in, last seen, hours on duty. Managers mark leave and week offs, and any correction is logged.",
  },
  {
    q: "What plans do you offer?",
    a: "Monthly, quarterly and yearly plans. Quarterly and yearly cost less per month. Book a demo and we'll suggest the right plan for your number of tables.",
  },
  {
    q: "Which languages does the guest menu support?",
    a: "English, Hindi, Odia and Telugu today, with more Indian languages on the way.",
  },
];

// Structured data (schema.org): lets Google show the site as a software product, with FAQ answers.
// No ratings or prices here on purpose: only add them once they are real.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/icon.svg`,
      email: SITE.email,
      areaServed: "IN",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}/#org` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE.name,
      url: SITE.url,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Restaurant management software",
      operatingSystem: "Web browser (Android, iOS, Windows, macOS)",
      description: SITE.description,
      featureList: FEATURES.map((f) => f.title),
      publisher: { "@id": `${SITE.url}/#org` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const btn =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold sm:px-6 sm:py-3 sm:text-[15px] transition-[transform,filter,background-color] duration-200 active:scale-[0.97]";
const btnPrimary = `${btn} bg-brand text-brand-ink shadow-[0_8px_24px_-10px_var(--brand)] hover:brightness-110`;
const btnGhost = `${btn} border border-line bg-surface/80 text-ink backdrop-blur hover:bg-sunken`;

/** Features that are new this season get a "New" badge. */
const NEW = new Set(["Tap-to-order NFC cards", "3D & AR dishes", "Smart tags that sell", "Google review card", "Staff attendance, automatic"]);

const CHIPS = ["NFC tap-to-order", "QR menus", "3D & AR dishes", "UPI payments", "Split bills", "GST invoices", "Kitchen display", "Waiter alerts", "Live stock", "Google reviews", "Staff attendance", "Works offline", "4 languages", "Day reports"];

const STATS = [
  { n: 1, suffix: " sec", label: "from tap to menu" },
  { n: 0, suffix: "", label: "apps for guests to install" },
  { n: 10, suffix: "", label: "smart tags to push dishes" },
  { n: 4, suffix: "", label: "guest languages" },
];

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight" aria-label={`${SITE.name} home`}>
      <img src="/icon.svg" alt="" width={32} height={32} className="rounded-lg" />
      {SITE.name}
    </a>
  );
}

const NAV = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
];

function Header() {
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
          <a href={demoHref} className="hidden whitespace-nowrap rounded-full bg-brand px-3.5 py-1.5 text-[13px] font-semibold text-brand-ink transition hover:brightness-110 min-[400px]:inline-flex sm:px-4 sm:py-2 sm:text-sm">
            Book a demo
          </a>
          {/* phones: a menu that needs no JavaScript */}
          <details data-mobile-menu className="mobile-menu relative md:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-line bg-surface" aria-label="Menu">
              <Menu className="size-5" aria-hidden="true" />
            </summary>
            <div className="menu-panel absolute right-0 top-12 w-60 rounded-2xl border border-line bg-surface p-2 shadow-lift">
              {NAV.map((l) => (
                <a key={l.href} href={l.href} className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-sunken">
                  {l.label}
                </a>
              ))}
              <a href={SITE.consoleUrl} className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-sunken">
                Sign in
              </a>
              <a href={demoHref} className="mt-1 block rounded-xl bg-brand px-4 py-3 text-center text-[15px] font-semibold text-brand-ink">
                Book a demo
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

/** Live product preview built from markup: a guest's phone ordering and the kitchen ticket it creates. */
function HeroVisual() {
  const lines: [string, string][] = [
    ["Paneer Tikka", "₹280"],
    ["Dal Makhani", "₹240"],
    ["Butter Naan ×2", "₹120"],
  ];
  return (
    <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none" aria-hidden="true">
      <div className="grid grid-cols-[0.95fr_1.1fr] items-center gap-3 sm:gap-5">
        {/* phone */}
        <div className="float fade-up" style={{ "--d": "300ms" } as React.CSSProperties}>
          <div className="rounded-[1.8rem] border border-line bg-surface p-2 shadow-lift sm:rounded-[2.2rem] sm:p-2.5">
            <div className="rounded-[1.4rem] bg-sunken p-2.5 sm:rounded-[1.7rem] sm:p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-display text-xs font-bold sm:text-sm">Table 4</span>
                <span className="flex items-center gap-1 rounded-full bg-surface px-1.5 py-0.5 text-[9px] font-semibold text-muted sm:text-[10px]">
                  <Nfc className="size-3 text-brand" /> tapped
                </span>
              </div>
              {lines.map(([dish, price], i) => (
                <div
                  key={dish}
                  className="fade-up mb-1.5 flex items-center justify-between gap-1 rounded-lg bg-surface px-2 py-1.5 text-[10px] sm:mb-2 sm:rounded-xl sm:px-2.5 sm:py-2 sm:text-[11px]"
                  style={{ "--d": `${600 + i * 180}ms` } as React.CSSProperties}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="grid size-2.5 shrink-0 place-items-center rounded-[2px] border border-fresh">
                      <span className="size-1 rounded-full bg-fresh" />
                    </span>
                    <span className="truncate">{dish}</span>
                  </span>
                  <span className="font-semibold">{price}</span>
                </div>
              ))}
              <div className="shimmer mt-2.5 rounded-full bg-brand py-1.5 text-center text-[10px] font-bold text-brand-ink sm:py-2 sm:text-[11px]">Pay ₹640 by UPI</div>
            </div>
          </div>
        </div>

        {/* kitchen ticket + alert */}
        <div className="flex flex-col gap-3">
          <div className="float fade-up rounded-2xl border border-line bg-surface p-3 shadow-lift sm:p-4" style={{ "--d": "500ms" } as React.CSSProperties}>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="whitespace-nowrap font-display text-sm font-extrabold sm:text-base">
                <span className="hidden sm:inline">KOT </span>#128 · T4
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-fresh/15 px-2 py-0.5 text-[10px] font-bold text-fresh sm:text-[11px]">
                <span className="pulse-dot size-1.5 rounded-full bg-fresh" />
                live
              </span>
            </div>
            <ul className="space-y-2 text-[11px] sm:text-[13px]">
              <li>
                <div className="flex items-center justify-between">
                  <span>Paneer Tikka</span>
                  <span className="rounded-full bg-warn/15 px-2 py-0.5 text-[10px] font-semibold text-warn sm:text-[11px]">Cooking</span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-sunken">
                  <div className="cook-bar h-full rounded-full bg-warn" />
                </div>
              </li>
              <li className="flex items-center justify-between">
                <span>Dal Makhani</span>
                <span className="rounded-full bg-fresh/15 px-2 py-0.5 text-[10px] font-semibold text-fresh sm:text-[11px]">Ready</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Butter Naan ×2</span>
                <span className="rounded-full bg-sunken px-2 py-0.5 text-[10px] font-semibold text-muted sm:text-[11px]">New</span>
              </li>
            </ul>
          </div>
          <div className="toast-loop flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-2.5 shadow-soft sm:gap-3 sm:p-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-brand-ink sm:size-9">
              <BellRing className="size-4" />
            </span>
            <div className="min-w-0 text-[11px] leading-snug sm:text-[12px]">
              <div className="truncate font-semibold">Dal Makhani ready</div>
              <div className="truncate text-muted">Ravi · pick up for T4</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: string; id: string }) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-14" data-reveal>
      <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-semibold sm:text-xs uppercase tracking-wider text-brand">
        <Sparkles className="size-3.5" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-[1.45rem] font-extrabold leading-tight sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {intro && <p className="mt-3 text-[15px] text-muted sm:mt-4 sm:text-lg">{intro}</p>}
    </div>
  );
}

const HEADLINE = ["Tap.", "Order.", "Cook.", "Pay."];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <Motion />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-ink">
        Skip to content
      </a>
      <Header />

      <main id="main" className="overflow-x-clip">
        {/* ── Hero ── */}
        <section className="relative isolate">
          <div className="aurora" />
          <div className="grid-bg" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-14 pt-9 sm:px-6 sm:pb-24 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-24">
            <div className="text-center lg:text-left">
              <p className="fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-[11px] sm:mb-5 sm:text-xs font-semibold text-muted backdrop-blur">
                <span className="pulse-dot size-1.5 rounded-full bg-brand" /> Restaurant software made for India
              </p>
              <h1 className="text-[2.1rem] font-extrabold leading-[1.05] min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[4.2rem]">
                <span className="sr-only">Tap, order, cook, pay: </span>
                <span aria-hidden="true">
                  {HEADLINE.map((w, i) => (
                    <span key={w} className={`word ${i === 3 ? "text-brand" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                      {w}&nbsp;
                    </span>
                  ))}
                </span>
                <span className="fade-up mt-2.5 block text-[1.05rem] font-bold leading-snug text-muted sm:mt-3 sm:text-2xl lg:text-[2rem]" style={{ "--d": "520ms" } as React.CSSProperties}>
                  QR &amp; NFC ordering, kitchen display and billing in one app.
                </span>
              </h1>
              <p className="fade-up mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px] sm:mt-6 sm:text-lg lg:mx-0" style={{ "--d": "650ms" } as React.CSSProperties}>
                Guests tap the table card, order and pay by UPI. Orders reach the kitchen in a second, waiters know exactly what to pick up, and you close the day
                with GST-ready reports. Even when the Wi-Fi drops.
              </p>
              <div className="fade-up mx-auto mt-6 flex max-w-xs flex-col justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:gap-3 lg:justify-start" style={{ "--d": "780ms" } as React.CSSProperties}>
                <a href={demoHref} className={`${btnPrimary} group`}>
                  Book a free demo <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#how-it-works" className={btnGhost}>
                  See how it works
                </a>
              </div>
              <ul className="fade-up mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[13px] text-muted sm:mt-8 sm:gap-x-6 sm:text-sm lg:justify-start" style={{ "--d": "900ms" } as React.CSSProperties}>
                {["No app for guests", "Runs on phones you have", "UPI to your own bank"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="size-4 text-brand" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroVisual />
          </div>

          {/* endless feature strip */}
          <div className="marquee overflow-hidden border-y border-line bg-surface/70 py-3 sm:py-4 backdrop-blur" aria-hidden="true">
            <div className="marquee-track gap-3">
              {[...CHIPS, ...CHIPS].map((c, i) => (
                <span key={i} className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-bg px-3 py-1.5 text-[13px] font-medium sm:px-4 sm:py-2 sm:text-sm">
                  <span className="size-1.5 rounded-full bg-brand" />
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Numbers ── */}
        <section aria-label="At a glance" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-20">
          <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} data-reveal="scale" style={{ "--i": i } as React.CSSProperties} className="card flex flex-col-reverse rounded-2xl p-4 text-center sm:p-7" data-spotlight>
                <dt className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold tabular-nums text-ink sm:text-5xl">
                  <span data-count={s.n}>{s.n}</span>
                  <span className="text-brand">{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── How it works ── */}
        <section aria-labelledby="how-title" id="how-it-works" className="border-y border-line bg-surface py-12 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHead id="how-title" eyebrow="How it works" title="From table to kitchen to bill, without a single paper KOT" intro="Every order follows four steps, and everyone (guest, cook, waiter, cashier) sees it move live." />
            <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
              {/* the line that draws itself behind the step numbers (desktop) */}
              <span className="draw-line absolute left-[12.5%] right-[12.5%] top-11 hidden h-0.5 rounded-full bg-gradient-to-r from-brand via-[#f5b638] to-brand lg:block" aria-hidden="true" />
              {STEPS.map((s, i) => (
                <li key={s.n} data-reveal style={{ "--i": i + 1 } as React.CSSProperties} className="card relative rounded-3xl bg-bg p-5 text-center sm:p-6 lg:text-left" data-spotlight>
                  <span className="card-icon relative mx-auto mb-4 grid size-10 place-items-center rounded-full bg-brand font-display text-base sm:mb-5 sm:size-11 sm:text-lg font-extrabold text-brand-ink shadow-[0_0_0_6px_var(--bg)] lg:mx-0">
                    {s.n}
                  </span>
                  <h3 className="mb-1.5 text-base font-bold sm:mb-2 sm:text-lg">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-muted sm:text-[15px]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Features ── */}
        <section aria-labelledby="features-title" id="features" className="py-12 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHead id="features-title" eyebrow="Features" title="Everything a busy restaurant needs on a Saturday night" intro="Built so staff learn it in minutes: one or two taps for everything they do all day." />
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, body }, i) => (
                <article key={title} data-reveal data-spotlight style={{ "--i": i % 3 } as React.CSSProperties} className="card rounded-3xl p-5 shadow-soft sm:p-6">
                  <div className="mb-4 flex items-center justify-between sm:mb-5">
                    <span className="card-icon grid size-11 sm:size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    {NEW.has(title) && <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand-ink">New</span>}
                  </div>
                  <h3 className="mb-1.5 text-base font-bold sm:mb-2 sm:text-lg">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted sm:text-[15px]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Roles ── */}
        <section aria-labelledby="roles-title" className="border-y border-line bg-surface py-12 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div data-reveal className="text-center lg:text-left">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                <Sparkles className="size-3.5" aria-hidden="true" />
                For your whole team
              </p>
              <h2 id="roles-title" className="text-[1.45rem] font-extrabold leading-tight sm:text-4xl">
                Every person gets a screen made for their job
              </h2>
              <p className="mt-3 text-[15px] text-muted sm:mt-4 sm:text-lg">Pair a device once, then staff tap their name and enter a PIN. No shared passwords, and owners can see who did what.</p>
              <ul className="mx-auto mt-5 max-w-md space-y-3 text-left text-sm sm:mt-6 sm:text-[15px] lg:mx-0">
                <li className="flex gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <span>Audit log of every void, cancellation, discount and price change, with who, when and why.</span>
                </li>
                <li className="flex gap-3">
                  <Smartphone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <span>Works on any Android or iPhone, tablet, laptop or kitchen TV with a browser.</span>
                </li>
              </ul>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {ROLES.map((r, i) => (
                <div key={r.who} data-reveal="scale" data-spotlight style={{ "--i": i } as React.CSSProperties} className="card rounded-3xl bg-bg p-5 sm:p-6">
                  <dt className="mb-1 font-display text-base font-bold sm:mb-1.5 sm:text-lg">{r.who}</dt>
                  <dd className="text-sm leading-relaxed text-muted sm:text-[15px]">{r.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section aria-labelledby="faq-title" id="faq" className="py-12 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionHead id="faq-title" eyebrow="FAQ" title="Questions restaurant owners ask us" />
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details key={f.q} data-reveal style={{ "--i": i % 4 } as React.CSSProperties} className="faq group rounded-2xl border border-line bg-surface px-4 py-3.5 transition-colors open:border-brand/40 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-0.5 font-display text-[15px] font-bold sm:gap-4 sm:py-1 sm:text-[17px] [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sunken text-muted transition-transform duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-brand-ink" aria-hidden="true">
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <p className="pb-2 pt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section aria-labelledby="cta-title" className="px-4 pb-20 sm:px-6 sm:pb-28">
          <div data-reveal="scale" className="ring relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-5 py-11 text-center text-bg sm:px-12 sm:py-20">
            <div className="aurora opacity-60" />
            <h2 id="cta-title" className="text-[1.45rem] font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              See your own menu running in {SITE.name}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] opacity-75 sm:mt-4 sm:text-lg">
              Book a 20-minute demo. We set up your menu and tables and show you the full flow, from the first tap to the GST bill.
            </p>
            <a href={demoHref} className={`${btnPrimary} group mt-8`}>
              Book a free demo <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-col gap-2">
            <Logo />
            <p>Restaurant ordering, kitchen display and billing software for India.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#features" className="hover:text-ink">
              Features
            </a>
            <a href="#faq" className="hover:text-ink">
              FAQ
            </a>
            <a href={`mailto:${SITE.email}`} className="hover:text-ink">
              {SITE.email}
            </a>
            <a href={SITE.consoleUrl} className="hover:text-ink">
              Sign in
            </a>
          </nav>
        </div>
        <p className="pb-8 text-center text-xs text-muted">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </footer>
    </>
  );
}
