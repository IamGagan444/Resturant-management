"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Building2, CreditCard, Inbox, KeySquare, LayoutDashboard, Rocket, type LucideIcon } from "lucide-react";
import { api } from "@/lib/api";
import { useGuard } from "@/lib/auth";
import { TopBar } from "@/components/ui";
import { cn } from "@/lib/utils";

const NAV: { href: string; label: string; icon: LucideIcon; hint: string }[] = [
  { href: "/platform/", label: "Dashboard", icon: LayoutDashboard, hint: "How the platform is doing" },
  { href: "/platform/restaurants/", label: "Restaurants", icon: Building2, hint: "Edit, suspend, delete" },
  { href: "/platform/demo-requests/", label: "Demo requests", icon: Inbox, hint: "Owners who asked for a demo" },
  { href: "/platform/onboard/", label: "Onboarding", icon: Rocket, hint: "Add a new restaurant" },
  { href: "/platform/sessions/", label: "Sessions", icon: KeySquare, hint: "Who is signed in" },
  { href: "/platform/plans/", label: "Plans", icon: CreditCard, hint: "Monthly, quarterly, yearly prices" },
];

/**
 * Super admin shell: sidebar on large screens, a tab strip on phones. Guards every /platform page.
 * Links are client-side (<Link>), so this shell stays mounted and only <main> changes between sections.
 */
export default function PlatformLayout({ children }: { children: ReactNode }) {
  const me = useGuard("platform");
  const path = usePathname();
  // new "Book a demo" requests, shown as a count on the menu item
  const demos = useQuery({
    queryKey: ["p", "demo-requests", "count"],
    queryFn: () => api<{ new: number }>("GET", "/v1/platform/demo-requests/count"),
    enabled: Boolean(me),
    refetchInterval: 60_000,
  });
  const badge = (href: string) =>
    href === "/platform/demo-requests/" && (demos.data?.new ?? 0) > 0 ? (
      <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-brand-ink tabular-nums" aria-label={`${demos.data!.new} new`}>
        {demos.data!.new}
      </span>
    ) : null;
  if (!me) return null;
  const active = (href: string) => (href === "/platform/" ? path === "/platform" || path === "/platform/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <div className="min-h-dvh">
      <TopBar title="Platform" subtitle={`Super admin · ${me.name}`} />
      <nav className="line scroll-x sticky top-16 z-10 flex gap-1 border-b bg-(--bg)/85 px-4 py-2 backdrop-blur-xl sm:px-6 lg:hidden" aria-label="Platform sections">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            aria-current={active(n.href) ? "page" : undefined}
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold whitespace-nowrap transition sm:h-10",
              active(n.href) ? "bg-(--surface) text-brand shadow-soft ring-1 ring-(--line)" : "text-(--muted) hover:bg-(--sunken) hover:text-(--ink)",
            )}
          >
            <n.icon className="h-4 w-4" aria-hidden />
            {n.label}
            {badge(n.href)}
          </Link>
        ))}
      </nav>
      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-5 sm:px-6 sm:py-8">
        <aside className="hidden w-60 shrink-0 lg:block">
          <nav className="sticky top-24 space-y-1" aria-label="Platform sections">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 transition",
                  active(n.href) ? "bg-(--surface) shadow-soft ring-1 ring-(--line)" : "hover:bg-(--sunken)",
                )}
              >
                <span className={cn("grid h-9 w-9 place-items-center rounded-lg", active(n.href) ? "bg-brand text-brand-ink" : "bg-(--sunken) text-(--muted)")}>
                  <n.icon className="h-4.5 w-4.5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block text-sm font-semibold", active(n.href) && "text-brand")}>{n.label}</span>
                  <span className="muted block truncate text-xs">{n.hint}</span>
                </span>
                {badge(n.href)}
              </Link>
            ))}
          </nav>
        </aside>
        <main key={path} className="min-w-0 flex-1 animate-rise">
          {children}
        </main>
      </div>
    </div>
  );
}

