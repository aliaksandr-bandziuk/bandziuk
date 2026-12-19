"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { Screenshot } from "@/types/portfolio";
import ScreenshotLightbox from "@/app/components/sections/PortfolioScreenshots/ScreenshotLightbox";
import styles from "./portfolio.module.scss";

type Props = {
  title: string;
  screenshots: Screenshot[];
  /** "{n} of {total}" in the page language. */
  counterLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
};

/** Plain text of a Portable Text caption (captions are one or two sentences). */
function captionText(caption: unknown): string {
  if (!Array.isArray(caption)) return "";
  return caption
    .map((b: any) => (Array.isArray(b?.children) ? b.children.map((c: any) => c?.text ?? "").join("") : ""))
    .filter(Boolean)
    .join(" ");
}

/**
 * Screenshots of a case: one large frame at a time with the next one peeking
 * (about one and a half frames on screen), native scroll with snap (swipe, trackpad,
 * arrows), a caption under each frame, and the existing lightbox on click.
 *
 * Every frame keeps its screenshot's own proportions (nothing is cropped) and
 * all frames of a case share one height: the height at which a typical
 * screenshot of the case is 900px wide, capped by the typical source height,
 * so low-resolution screenshots are not blown up into a blur. The title of a screenshot is its caption, not a heading.
 */
const FRAME_W = 900; // px, desktop width of a typical frame
const UPSCALE = 1.1; // how far a source may be enlarged before it looks soft

function median(values: number[]): number {
  const v = [...values].sort((a, b) => a - b);
  return v.length ? v[Math.floor(v.length / 2)] : 0;
}

export default function CaseGallery({
  title,
  screenshots,
  counterLabel = "{n} / {total}",
  prevLabel = "Previous screenshot",
  nextLabel = "Next screenshot",
}: Props) {
  const shots = (screenshots ?? []).filter((s) => s?.image?.asset?.url);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  // Slide a smooth scroll is heading to, so quick repeated clicks keep stepping.
  const targetRef = useRef<number | null>(null);

  // Active slide = the one whose left edge is closest to the track's left edge.
  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    let best = 0;
    let dist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft - track.offsetLeft - left);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    // At the end of the track the last slide may never reach the left edge.
    if (left + track.clientWidth >= track.scrollWidth - 4) best = slides.length - 1;
    if (targetRef.current === best) targetRef.current = null;
    setActive(best);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const handler = () => {
      if (!raf) raf = requestAnimationFrame(() => ((raf = 0), onScroll()));
    };
    const settle = () => (targetRef.current = null);
    track.addEventListener("scroll", handler, { passive: true });
    track.addEventListener("scrollend", settle);
    return () => {
      track.removeEventListener("scroll", handler);
      track.removeEventListener("scrollend", settle);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [onScroll]);

  const go = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.max(0, Math.min(shots.length - 1, i));
    const slide = track.children[idx] as HTMLElement | undefined;
    if (!slide) return;
    targetRef.current = idx;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  const step = (dir: 1 | -1) => go((targetRef.current ?? active) + dir);

  if (!shots.length) return null;
  const dims = (s: Screenshot) => s.image.asset.metadata?.dimensions;
  const ratio = (s: Screenshot) => {
    const d = dims(s);
    return d?.width && d?.height ? d.width / d.height : 16 / 9;
  };
  const typicalH = median(shots.map((s) => dims(s)?.height ?? 0).filter(Boolean)) || Infinity;
  const frameH = Math.round(Math.min(FRAME_W / median(shots.map(ratio)), typicalH * UPSCALE));
  const atEnd = active >= shots.length - 1;

  return (
    <section className={`container ${styles.shots}`} style={{ "--frame-h": `${frameH}px` } as CSSProperties}>
      <div className={styles.shotsHead}>
        <h2 className={styles.h2}>{title}</h2>
        {shots.length > 1 && (
          <div className={styles.shotsNav}>
            <span className={styles.shotsCount} aria-live="polite">
              {counterLabel.replace("{n}", String(active + 1)).replace("{total}", String(shots.length))}
            </span>
            <button type="button" className={styles.navBtn} onClick={() => step(-1)} disabled={active === 0} aria-label={prevLabel}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={styles.navBtn} onClick={() => step(1)} disabled={atEnd} aria-label={nextLabel}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className={styles.track}
        tabIndex={0}
        role="region"
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          }
        }}
      >
        {shots.map((s, i) => {
          const text = captionText(s.caption);
          const ar = ratio(s);
          const slotW = Math.min(FRAME_W, Math.round(frameH * ar));
          return (
            <figure key={s._key ?? i} className={styles.slide} style={{ "--ar": ar.toFixed(4) } as CSSProperties}>
              <button type="button" className={styles.frame} onClick={() => setOpen(i)} aria-label={s.title || s.image.alt || title}>
                <Image
                  src={s.image.asset.url}
                  alt={s.image.alt || s.title || ""}
                  fill
                  sizes={`(max-width: 640px) 86vw, (max-width: 1024px) 82vw, ${slotW}px`}
                  quality={85}
                  loading={i < 2 ? "eager" : "lazy"}
                />
                <span className={styles.zoom} aria-hidden="true">
                  <Maximize2 size={18} />
                </span>
              </button>
              {(s.title || text) && (
                <figcaption>
                  {s.title && <span className={styles.capTitle}>{s.title}</span>}
                  {text && <span className={styles.capText}>{text}</span>}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      {shots.length > 1 && (
        <div className={styles.dots} aria-hidden="true">
          {shots.map((s, i) => (
            <span key={s._key ?? i} className={i === active ? styles.dotOn : undefined} />
          ))}
        </div>
      )}

      <ScreenshotLightbox
        screenshots={shots}
        initialSlide={open ?? 0}
        isOpen={open !== null}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}
