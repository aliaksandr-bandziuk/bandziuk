"use client";

import React, { useEffect, useRef } from "react";

// The only client part of the About timeline: a wrapper around markup the
// server already rendered in full. It marks the milestone in view
// (data-active), rolls the big year and the years list, and on narrow screens
// lets each milestone rise in once (data-seen) and roll its own year. It never
// re-renders its children; it only sets attributes and one CSS variable.
export default function TimelineMotion({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 1024px)");
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-tl-item]"));
    const big = root.querySelector<HTMLElement>("[data-tl-big]");
    const years = Array.from(root.querySelectorAll<HTMLElement>("[data-tl-year]"));
    const roll = (odo: Element | null, year: string | undefined) => {
      if (!odo || !year) return;
      year.split("").forEach((d, i) => {
        const strip = odo.children[i]?.firstElementChild as HTMLElement | null;
        strip?.style.setProperty("--n", d);
      });
    };
    const timers: number[] = [];

    root.setAttribute("data-live", "");

    const activate = (item: HTMLElement) => {
      const index = items.indexOf(item);
      items.forEach((el, j) => el.toggleAttribute("data-active", j === index));
      years.forEach((a, j) => (j === index ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")));
      roll(big, item.dataset.year);
      root.toggleAttribute("data-now", item.hasAttribute("data-ongoing"));
    };

    // Wide screens: the milestone crossing the middle band of the screen.
    const center = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && wide.matches && activate(e.target as HTMLElement)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    // Narrow screens: once per milestone, as it comes into view.
    const enter = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.setAttribute("data-seen", "");
          const year = el.dataset.year;
          const odo = el.querySelector("[data-tl-odo]");
          timers.push(window.setTimeout(() => roll(odo, year), reduce ? 0 : 250));
          enter.unobserve(el);
        }),
      { threshold: 0.35 },
    );
    items.forEach((el) => {
      center.observe(el);
      enter.observe(el);
    });

    return () => {
      center.disconnect();
      enter.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      root.removeAttribute("data-live");
    };
  }, []);

  return (
    <div ref={ref} className={className} data-timeline="">
      {children}
    </div>
  );
}
