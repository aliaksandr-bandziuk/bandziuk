import React, { FC } from "react";
import styles from "./Home.module.scss";
import { ProcessSection } from "@/types/homepage";
import Icon from "../ui/Icon/Icon";
import { SectionHead } from "./parts";

type Props = {
  section?: ProcessSection;
};

/**
 * The work in six steps on one track: columns on wide screens, a vertical
 * line on phones. HomeMotion measures the rail from the first node to the
 * last, fills it as the section scrolls with a glowing head, and lights each
 * step the head reaches. Without JavaScript the rail stays empty and every
 * step reads normally.
 */
const HomeProcess: FC<Props> = ({ section }) => {
  const steps = section?.stepItems ?? [];
  if (!section || !steps.length) return null;

  return (
    <section className={styles.sec} aria-labelledby="home-process-title">
      <div className="container">
        <SectionHead pretitle={section.pretitle} title={section.title} id="home-process-title" />
        <div className={styles.track} data-track="">
          <span className={styles.rail} data-rail="" aria-hidden="true">
            <span className={styles.railFill} />
            <span className={styles.railHead} />
          </span>
          <ol className={styles.steps}>
            {steps.map((s) => (
              <li key={s._key} className={styles.step} data-step="">
                <span className={styles.node} data-node="" aria-hidden="true">
                  <Icon name={s.iconName || "target"} size={17} />
                </span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default HomeProcess;
