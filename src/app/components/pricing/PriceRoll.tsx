"use client";

import React, { useEffect, useRef } from "react";

// The only client part of the pricing hero: a wrapper around price cards the
// server already rendered with their real figures. On load it sets every
// digit strip to 0 and rolls it back to its figure once. Without JavaScript,
// or with reduced motion, the figures simply stand.
export default function PriceRoll({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const strips = Array.from(root.querySelectorAll<HTMLElement>("[data-strip]"));
    const target = strips.map((s) => s.style.getPropertyValue("--n"));
    strips.forEach((s) => s.style.setProperty("--n", "0"));
    root.setAttribute("data-live", "");
    const timer = window.setTimeout(() => strips.forEach((s, i) => s.style.setProperty("--n", target[i])), 350);
    return () => {
      window.clearTimeout(timer);
      strips.forEach((s, i) => s.style.setProperty("--n", target[i]));
    };
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
