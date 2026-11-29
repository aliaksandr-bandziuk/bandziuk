import React, { FC } from "react";
import styles from "./LandingFaq.module.scss";
import AccordionContainer from "../shared/AccordionContainer/AccordionContainer";
import { WHATSAPP_URL } from "../ui/WhatsAppButton/WhatsAppButton";
import { LANDING_TEXTS } from "./landingTexts";

type Props = { lang: string; title?: string; faq: any };

// FAQ of an industry landing (2026-11-29): the heading and a way to ask
// directly on the left, the questions on the right. Mockup: text7.html #faq.
const LandingFaq: FC<Props> = ({ lang, title, faq }) => {
  if (!faq) return null;
  const t = LANDING_TEXTS[lang] ?? LANDING_TEXTS.en;
  return (
    <section className={styles.faq}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          {title && <h2 className={styles.h2}>{title}</h2>}
          <p className={styles.note}>
            {t.faqNoteBefore}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              {t.faqNoteLink}
            </a>
            {t.faqNoteAfter}
          </p>
        </div>
        <div className={styles.list}>
          <AccordionContainer block={faq} />
        </div>
      </div>
    </section>
  );
};

export default LandingFaq;
