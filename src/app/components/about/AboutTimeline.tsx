import React, { FC } from "react";
import styles from "./AboutTimeline.module.scss";
import TimelineMotion from "./TimelineMotion";
import ShortText from "./ShortText";
import type { TimelineBlock } from "@/types/blog";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// A year drawn as four rolling digit strips, like an odometer. Decorative: the
// real year is in each milestone's heading. `from` is the year it shows before
// the client wrapper rolls it (the server output stands on its own).
function Odometer({ year, from, className, mark }: { year: string; from?: string; className?: string; mark: "big" | "item" }) {
  const start = (from ?? year).split("");
  return (
    <span
      className={`${styles.odo} ${className ?? ""}`}
      aria-hidden="true"
      data-tl-big={mark === "big" ? "" : undefined}
      data-tl-odo={mark === "item" ? "" : undefined}
    >
      {year.split("").map((_, i) => (
        <span key={i} className={styles.digit}>
          <span className={styles.strip} style={{ "--n": start[i] ?? "0" } as React.CSSProperties}>
            {DIGITS.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

// Career timeline of the About page (2026-11-30). Rendered complete on the
// server: every year, heading and text is in the HTML. TimelineMotion (client)
// only marks the milestone in view and rolls the years; without it, or with
// reduced motion, the timeline is a plain list.
// Wide screens: a sticky big year on the left rolls to the milestone crossing
// the middle of the screen; the others are dimmed. Phones and tablets: each
// milestone shows its own year, which rolls from the previous year once as it
// comes into view.
const AboutTimeline: FC<{ block: TimelineBlock }> = ({ block }) => {
  const items = (block.items ?? []).filter((m) => /^\d{4}$/.test(m?.year ?? ""));
  if (!items.length) return null;
  const now = block.nowLabel?.trim();
  const anchor = (m: { year: string; _key: string }) => `m-${m.year}-${m._key.slice(0, 4)}`;

  return (
    <section className={styles.timeline}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        <TimelineMotion className={styles.grid}>
          <div className={styles.pin}>
            <div className={styles.big}>
              <Odometer year={items[0].year} className={styles.odoBig} mark="big" />
              {now && <span className={styles.now}>– {now}</span>}
            </div>
            <ol className={styles.years}>
              {items.map((m, i) => (
                <li key={m._key}>
                  <a href={`#${anchor(m)}`} data-tl-year="" aria-current={i === 0 ? "step" : undefined}>
                    {m.year}
                    {m.ongoing ? "+" : ""}
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <ol className={styles.list}>
            {items.map((m, i) => (
              <li
                key={m._key}
                id={anchor(m)}
                className={styles.item}
                data-tl-item=""
                data-year={m.year}
                data-ongoing={m.ongoing ? "" : undefined}
                data-active={i === 0 ? "" : undefined}
              >
                <div className={styles.mob}>
                  <Odometer year={m.year} from={i ? items[i - 1].year : m.year} className={styles.odoItem} mark="item" />
                  {m.ongoing && now && <span className={styles.mobNow}>– {now}</span>}
                </div>
                <h3 className={styles.h3}>
                  <span className={styles.yr}>{m.ongoing && now ? `${m.year} – ${now}` : m.year}</span>
                  <span className={styles.sep}>: </span>
                  <span className={styles.t}>{m.title}</span>
                </h3>
                <div className={styles.text}>
                  <ShortText value={m.text} />
                </div>
              </li>
            ))}
          </ol>
        </TimelineMotion>
      </div>
    </section>
  );
};

export default AboutTimeline;
