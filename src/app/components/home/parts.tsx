import React from "react";
import styles from "./Home.module.scss";
import { HI } from "./icons";

/**
 * A figure whose digits roll into place once (odometer). The real value is
 * text in a visually hidden span; the rolling digits are CSS generated
 * content (signs and separators too, from data-ch), so crawlers and screen
 * readers read "16+" once, never "0123456789".
 * The roll is started by HomeMotion on the nearest [data-roll] ancestor.
 */
export function Odometer({ value }: { value: string }) {
  return (
    <>
      <span className={styles.vh}>{value}</span>
      <span aria-hidden="true">
        {Array.from(value).map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className={styles.digit}>
              <span className={styles.strip} style={{ "--n": ch } as React.CSSProperties} />
            </span>
          ) : (
            <span key={i} className={styles.sep} data-ch={ch} />
          )
        )}
      </span>
    </>
  );
}

/** Eyebrow and H2 of a section, each fading in on scroll. */
export function SectionHead({ pretitle, title, id, reveal = true }: { pretitle?: string; title?: string; id?: string; reveal?: boolean }) {
  const r = reveal ? { "data-reveal": "" } : {};
  return (
    <>
      {pretitle && (
        <p className={styles.eyebrow} {...r}>
          {pretitle}
        </p>
      )}
      {title && (
        <h2 className={styles.h2} id={id} {...r}>
          {title}
        </h2>
      )}
    </>
  );
}

/** The arrow that slides on hover, for buttons and text links. */
export const Arrow = ({ className }: { className?: string }) => (
  <span className={className ?? styles.btnIc} aria-hidden="true">
    {HI.arrow}
  </span>
);

/** Inline delay index for staggered fade-ins. */
export const delay = (i: number) => ({ "--d": i }) as React.CSSProperties;
