import React, { FC } from "react";
import styles from "./Home.module.scss";
import { ProblemsSection } from "@/types/homepage";
import { ModalButton } from "../ui/Button/ModalButton";
import Icon from "../ui/Icon/Icon";
import { Arrow } from "./parts";

type Props = {
  section?: ProblemsSection;
  lang: string;
};

const QUOTES: Record<string, [string, string]> = { en: ["“", "”"], pl: ["„", "”"], ru: ["«", "»"] };

/**
 * Problems as a stack of sticky cards: each card slides up over the one
 * before, opens its answer when it comes up, and the covered card steps back
 * (HomeMotion sets data-on / data-past). The title and the button stay in
 * view on the left on wide screens. Without JavaScript every answer is open.
 */
const HomeProblems: FC<Props> = ({ section, lang }) => {
  const items = section?.problemsItems ?? [];
  if (!section || !items.length) return null;
  const [open, close] = QUOTES[lang] ?? QUOTES.en;

  return (
    <section className={styles.sec} aria-labelledby="home-problems-title">
      <div className={`container ${styles.problemsGrid}`}>
        <div className={styles.problemsSide}>
          {section.pretitle && <p className={styles.eyebrow}>{section.pretitle}</p>}
          <h2 className={styles.h2} id="home-problems-title">
            {section.title}
          </h2>
          {section.fullButtonLabel && (
            <ModalButton variant="primary" size="lg" className={styles.btnArrow}>
              {section.fullButtonLabel}
              <Arrow />
            </ModalButton>
          )}
        </div>
        <ol className={styles.stack}>
          {items.map((p, i) => (
            <li key={p._key} className={styles.card} data-stack="" style={{ "--i": i } as React.CSSProperties}>
              {p.iconName && (
                <span className={styles.cardIc}>
                  <Icon name={p.iconName} size={19} />
                </span>
              )}
              <h3 className={styles.cardQ}>
                {open}
                {p.problem}
                {close}
              </h3>
              <div className={styles.cardA}>
                <div>
                  <p>{p.solution}</p>
                  {p.buttonLabel && (
                    <ModalButton variant="secondary" className={styles.cardBtn}>
                      {p.buttonLabel}
                    </ModalButton>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HomeProblems;
