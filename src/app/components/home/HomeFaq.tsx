import React, { FC } from "react";
import styles from "./Home.module.scss";
import { FaqSection } from "@/types/homepage";
import AccordionContainer from "../shared/AccordionContainer/AccordionContainer";

type Props = {
  section?: FaqSection;
};

/**
 * FAQ with the title on the side (it stays in view on wide screens) and the
 * site's accordion, as cards (main[data-page-type="home"]); the accordion also
 * emits the FAQPage data.
 */
const HomeFaq: FC<Props> = ({ section }) => {
  if (!section?.faq?.items?.length) return null;

  return (
    <section className={`${styles.sec} ${styles.surface}`} id="faq" aria-labelledby="home-faq-title">
      <div className={`container ${styles.faqGrid}`}>
        <div className={styles.faqSide}>
          {section.pretitle && <p className={styles.eyebrow}>{section.pretitle}</p>}
          <h2 className={styles.h2} id="home-faq-title">
            {section.title}
          </h2>
          {section.subtitle && <p className={styles.intro}>{section.subtitle}</p>}
        </div>
        <div>
          <AccordionContainer block={section.faq} />
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
