"use client";

import { useEffect } from "react";

/**
 * All landing-page motion in one small client script (the page itself stays server-rendered HTML):
 *  - [data-reveal]     fades/slides in once when scrolled into view (CSS does the animating)
 *  - [data-count]      counts up to its number when it appears
 *  - [data-spotlight]  cards get a cursor-following glow (sets --mx / --my)
 *  - header[data-elevate] gets a shadow once the page scrolls
 * Reduced-motion users get the final state straight away. If this script never runs, the inline head script
 * reveals everything after a short delay, so content is never stuck hidden.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motionReady = "1";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const count = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target) || reduced) return;
      const start = performance.now();
      const ms = 1100;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / ms);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3)))); // ease-out cubic
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = "0";
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.shown = "";
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          if (el.dataset.count !== undefined) count(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    // one delegated listener for every spotlight card (cheap: only CSS variables change)
    const onMove = (ev: PointerEvent) => {
      const card = (ev.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      card.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    const header = document.querySelector<HTMLElement>("header[data-elevate]");
    const onScroll = () => header?.toggleAttribute("data-scrolled", scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    // close the mobile menu after a link inside it is used
    const menu = document.querySelector<HTMLDetailsElement>("details[data-mobile-menu]");
    const closeMenu = (ev: Event) => {
      if (menu?.open && (ev.target as Element).closest("a")) menu.open = false;
    };
    menu?.addEventListener("click", closeMenu);

    return () => {
      io.disconnect();
      document.removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      menu?.removeEventListener("click", closeMenu);
    };
  }, []);
  return null;
}
