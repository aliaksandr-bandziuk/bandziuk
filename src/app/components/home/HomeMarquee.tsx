import React, { FC } from "react";
import styles from "./Home.module.scss";
import { brandIcon } from "./brandIcons";

type Props = {
  label?: string;
  items?: string[];
};

/**
 * "Optimised for": the AI assistants and Google, each with its mark, running
 * in an endless band. Two identical groups, each with its own trailing gap,
 * move by exactly half the row, so the loop has no seam. Only reduced motion
 * stops it. The second group is hidden from assistive technology.
 */
const HomeMarquee: FC<Props> = ({ label, items }) => {
  if (!items?.length) return null;
  return (
    <section className={styles.marquee} aria-label={label}>
      {label && (
        <span className={styles.marqueeLabel} aria-hidden="true">
          {label}
        </span>
      )}
      <div className={styles.marqueeTrack}>
        <div className={styles.marqueeRow}>
          {[0, 1].map((k) => (
            <ul key={k} className={styles.marqueeGroup} aria-hidden={k === 1 ? true : undefined}>
              {items.map((item) => (
                <li key={item} className={styles.mq}>
                  <span className={styles.mqIc}>{brandIcon(item)}</span>
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeMarquee;
