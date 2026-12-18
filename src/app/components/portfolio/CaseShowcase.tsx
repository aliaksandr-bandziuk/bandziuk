"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./portfolio.module.scss";

type Props = { src: string; alt: string };

/**
 * The case preview image under the hero (many previews already carry their
 * own browser frame, so no frame is added here). On desktop it grows
 * from 88% to full size and rises slightly while it scrolls into view; on
 * phones and with reduced motion it stays still. A rAF-throttled scroll
 * listener writes two CSS variables, nothing else.
 */
export default function CaseShowcase({ src, alt }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!mq.matches) {
        el.style.removeProperty("--sc-scale");
        el.style.removeProperty("--sc-y");
        return;
      }
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      // 0 when the frame's top enters the viewport, 1 when it reaches 15% from the top.
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.85)));
      el.style.setProperty("--sc-scale", String(0.94 + 0.06 * p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={`container ${styles.showcase}`}>
      <div ref={ref} className={styles.showcaseFrame}>
        <Image src={src} alt={alt} width={1600} height={1000} sizes="(max-width: 1440px) 100vw, 1400px" priority />
      </div>
    </section>
  );
}
