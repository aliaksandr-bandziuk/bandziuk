import React, { FC } from "react";
import Link from "next/link";
import styles from "./Home.module.scss";
import { DesignSection } from "@/types/homepage";
import ScrambleOnView from "../animations/ScrambleOnView/ScrambleOnView";
import { Arrow, SectionHead, delay } from "./parts";

type Props = {
  section?: DesignSection;
};

// A card whose value is a run of scores ("96 · 98 · 100 · 100") is the
// PageSpeed card: it goes first, full width, with four rings.
const isScores = (value?: string) => !!value && /\d+\s*·/.test(value);

/**
 * Design and code: the PageSpeed card with its four rings (they fill once in
 * view, [data-rings]), then the other cards with scrambling values and the
 * pointer light.
 */
const HomeDesign: FC<Props> = ({ section }) => {
  const cards = section?.cards ?? [];
  if (!section || !cards.length) return null;
  const labels = section.ringLabels ?? [];
  const ordered = [...cards.filter((c) => isScores(c.value)), ...cards.filter((c) => !isScores(c.value))];

  return (
    <section className={styles.sec} aria-labelledby="home-design-title">
      <div className="container">
        <SectionHead pretitle={section.pretitle} title={section.title} id="home-design-title" />
        <div className={styles.dgrid}>
          {ordered.map((k, i) => {
            if (isScores(k.value)) {
              const scores = k.value!.split("·").map((x) => x.trim());
              return (
                <article key={k._key} className={`${styles.dcard} ${styles.dcardRings}`} data-reveal="" data-rings="">
                  <h3 className={styles.h3}>{k.title}</h3>
                  <ul className={styles.rings}>
                    {scores.map((n, j) => (
                      <li key={j} className={styles.ring} style={{ "--v": parseInt(n, 10) || 0, "--j": j } as React.CSSProperties}>
                        <span className={styles.ringDial}>
                          <svg viewBox="0 0 100 100" aria-hidden="true">
                            <circle cx="50" cy="50" r="44" className={styles.ringBg} />
                            <circle cx="50" cy="50" r="44" pathLength={100} className={styles.ringFg} />
                          </svg>
                          <b>{n}</b>
                        </span>
                        {labels[j] && <span className={styles.ringLabel}>{labels[j]}</span>}
                      </li>
                    ))}
                  </ul>
                  {k.text && <p>{k.text}</p>}
                  {k.link && k.linkLabel && (
                    <Link href={k.link} className={styles.more}>
                      {k.linkLabel}
                      <Arrow className={styles.moreIc} />
                    </Link>
                  )}
                </article>
              );
            }
            return (
              <article key={k._key} className={styles.dcard} data-reveal="" data-spot="" style={delay(i)}>
                {k.value && (
                  <span className={styles.dcardValue}>
                    <ScrambleOnView>{k.value}</ScrambleOnView>
                  </span>
                )}
                <h3 className={styles.h3}>{k.title}</h3>
                {k.text && <p>{k.text}</p>}
                {k.link && k.linkLabel && (
                  <Link href={k.link} className={styles.more}>
                    {k.linkLabel}
                    <Arrow className={styles.moreIc} />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeDesign;
