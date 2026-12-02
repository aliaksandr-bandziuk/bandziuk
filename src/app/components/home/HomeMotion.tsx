"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  className?: string;
  children: React.ReactNode;
};

/**
 * The homepage's <main> and the only client code of its sections. Every text,
 * figure and picture is server HTML passed in as children; this effect only
 * sets data attributes and CSS custom properties on it:
 *
 *   data-motion            on <main>: JavaScript runs, so the CSS may hide
 *                          what fades in later
 *   [data-reveal], [data-rings], [data-rows]
 *                          get data-in when they scroll into view (or at once
 *                          when already on screen at load)
 *   [data-roll]            gets data-rolled: the odometer digits roll in
 *   [data-spot]            --mx / --my: the soft light under the pointer
 *   [data-stack] cards     data-on when a problem card comes up (its answer
 *                          opens), data-past when the next card covers it
 *   [data-track]           --p (0…1) and --show for the process rail, rail
 *                          geometry from the first node to the last, data-on
 *                          on each [data-step] the rail head has reached
 *
 * With reduced motion everything is shown in its end state at once.
 */
export default function HomeMotion({ className, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];

    // Fade-ins. Blocks already on screen are marked before data-motion is
    // set, so nothing visible blinks out.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    root.querySelectorAll("[data-reveal],[data-rings],[data-rows]").forEach((el) => {
      if (reduce || el.getBoundingClientRect().top < window.innerHeight * 0.9) el.setAttribute("data-in", "");
      else io.observe(el);
    });
    root.setAttribute("data-motion", "");

    // Odometers roll once, a moment after they come into view.
    const ro = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          timers.push(window.setTimeout(() => el.setAttribute("data-rolled", ""), 250));
          ro.unobserve(el);
        }),
      { threshold: 0.3 }
    );
    root.querySelectorAll("[data-roll]").forEach((el) => {
      if (reduce) el.setAttribute("data-rolled", "");
      else ro.observe(el);
    });

    // Light under the pointer on cards.
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-spot]") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    root.addEventListener("pointermove", onMove, { passive: true });

    // Problems: a card opens its answer when it comes up and steps back when
    // the next one covers it.
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-stack]"));
    const stack = () => {
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        if (reduce || r.top < window.innerHeight * 0.62) card.setAttribute("data-on", "");
        const next = cards[i + 1];
        const past = !reduce && !!next && next.getBoundingClientRect().top < r.top + 70;
        card.toggleAttribute("data-past", past);
      });
    };

    // Process: the rail runs from the first node to the last, fills as the
    // section scrolls (eased, so it glides) and lights each step it reaches.
    const track = root.querySelector<HTMLElement>("[data-track]");
    const rail = track?.querySelector<HTMLElement>("[data-rail]");
    const nodes = track ? Array.from(track.querySelectorAll<HTMLElement>("[data-node]")) : [];
    const steps = track ? Array.from(track.querySelectorAll<HTMLElement>("[data-step]")) : [];
    let cur = 0;
    let target = 0;
    let raf = 0;
    const wide = () => window.innerWidth >= 1100;
    const layout = () => {
      if (!track || !rail || nodes.length < 2) return;
      const tb = track.getBoundingClientRect();
      const a = nodes[0].getBoundingClientRect();
      const b = nodes[nodes.length - 1].getBoundingClientRect();
      const s = rail.style;
      if (wide()) {
        s.left = `${a.left + a.width / 2 - tb.left}px`;
        s.width = `${b.left - a.left}px`;
        s.top = `${a.top + a.height / 2 - tb.top - 2}px`;
        s.height = "4px";
      } else {
        s.top = `${a.top + a.height / 2 - tb.top}px`;
        s.height = `${b.top - a.top}px`;
        s.left = `${a.left + a.width / 2 - tb.left - 2}px`;
        s.width = "4px";
      }
    };
    const glide = () => {
      raf = 0;
      if (!track) return;
      cur += (target - cur) * (reduce ? 1 : 0.12);
      if (Math.abs(target - cur) < 0.001) cur = target;
      track.style.setProperty("--p", cur.toFixed(4));
      track.style.setProperty("--show", cur > 0.001 && cur < 0.999 ? "1" : "0");
      const n = steps.length;
      steps.forEach((step, k) => step.toggleAttribute("data-on", n > 1 && cur >= k / (n - 1) - 0.002));
      if (cur !== target) raf = requestAnimationFrame(glide);
    };
    const follow = () => {
      if (!track) return;
      const r = track.getBoundingClientRect();
      const h = window.innerHeight;
      const start = h * 0.85;
      const end = wide() ? h * 0.35 : h * 0.55 - r.height;
      target = reduce ? 1 : Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      if (!raf) raf = requestAnimationFrame(glide);
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        stack();
        follow();
        ticking = false;
      });
    };
    const onResize = () => {
      layout();
      onScroll();
    };
    const resizeObserver = track ? new ResizeObserver(onResize) : null;
    if (track) resizeObserver?.observe(track);
    layout();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      io.disconnect();
      ro.disconnect();
      resizeObserver?.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      if (raf) cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <main ref={ref} data-page-type="home" className={className}>
      {children}
    </main>
  );
}
