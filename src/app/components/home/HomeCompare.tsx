import React, { FC } from "react";
import styles from "./Home.module.scss";
import { CompareSection } from "@/types/homepage";
import { HI } from "./icons";
import { SectionHead } from "./parts";

type Props = {
  section?: CompareSection;
};

/**
 * Specialist or agency, row by row. The "with me" column carries the accent;
 * the rows slide in one after another once the table is in view ([data-rows]).
 * A real table, so the pairs stay tied to their criterion for crawlers and
 * screen readers; on phones each row becomes a card.
 */
const HomeCompare: FC<Props> = ({ section }) => {
  const rows = section?.rows ?? [];
  if (!section || !rows.length) return null;

  return (
    <section className={`${styles.sec} ${styles.surface}`} aria-labelledby="home-compare-title">
      <div className="container">
        <SectionHead pretitle={section.pretitle} title={section.title} id="home-compare-title" />
        <table className={styles.ctable} data-rows="">
          <thead>
            <tr className={styles.crowHead}>
              <th scope="col">
                <span className={styles.vh}>{section.criterionLabel}</span>
              </th>
              <th scope="col">{section.agencyLabel}</th>
              <th scope="col" className={styles.me}>
                {section.meLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r._key} className={styles.crow} style={{ "--i": i } as React.CSSProperties}>
                <th scope="row">{r.criterion}</th>
                <td className={styles.ag}>
                  <i aria-hidden="true">{HI.x}</i>
                  <span>{r.agency}</span>
                </td>
                <td className={styles.me}>
                  <i aria-hidden="true">{HI.check}</i>
                  <span>{r.me}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {section.note && (
          <p className={styles.compareNote} data-reveal="">
            {section.note}
          </p>
        )}
      </div>
    </section>
  );
};

export default HomeCompare;
