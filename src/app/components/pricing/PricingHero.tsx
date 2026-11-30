import React, { FC } from "react";
import styles from "./Pricing.module.scss";
import Breadcrumbs from "../layout/Breadcrumbs/Breadcrumbs";
import { ModalButton } from "../ui/Button/ModalButton";
import WhatsAppButton from "../ui/WhatsAppButton/WhatsAppButton";
import PriceRoll from "./PriceRoll";
import type { Singlepage } from "@/types/singlepage";

type Props = {
  title: string;
  heading?: string;
  excerpt?: string;
  lang: string;
  segments?: string[];
  crumbTitles?: Record<string, string>;
  prices?: Singlepage["heroPrices"];
};

const OFFER: Record<string, string> = {
  en: "Request Personal Offer",
  pl: "Poproś o ofertę",
  ru: "Запросить предложение",
};

// Hero of the pricing page (heroLayout "pricing", 2026-11-30): the heading and
// one paragraph, then the three main prices as the picture, the middle one on
// the accent. Every figure is in the HTML as text; PriceRoll only rolls the
// digit strips once on load.
const PricingHero: FC<Props> = ({ title, heading, excerpt, lang, segments, crumbTitles, prices }) => {
  const cards = (prices ?? []).filter((p) => p?.amount).slice(0, 3);
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.heroText}>
          {segments && segments.length > 0 && (
            <Breadcrumbs lang={lang} segments={segments} currentTitle={title} titles={crumbTitles} />
          )}
          <h1 className={styles.heroTitle}>{heading || title}</h1>
          <div className={styles.heroRow}>
            {excerpt && <p className={styles.heroLead}>{excerpt}</p>}
            <div className={styles.heroButtons}>
              <ModalButton variant="primary">{OFFER[lang] ?? OFFER.en}</ModalButton>
              <WhatsAppButton lang={lang} placement="hero" variant="secondary" />
            </div>
          </div>
        </div>
        {cards.length > 0 && (
          <PriceRoll className={styles.figures}>
            {cards.map((p, i) => {
              const spoken = [p.before, p.amount, p.after].filter(Boolean).join(" ");
              // "from €": the word stays small, a currency sign joins the big figure.
              const m = (p.before ?? "").match(/^(.*?)\s*([€$£])$/);
              const word = (m ? m[1] : p.before ?? "").trim();
              const sign = m ? m[2] : "";
              return (
                <li key={p._key ?? i} className={i === 1 ? `${styles.figure} ${styles.figureMain}` : styles.figure}>
                  {p.label && <span className={styles.figureLabel}>{p.label}</span>}
                  {p.term && <span className={styles.figureTerm}>{p.term}</span>}
                  <span className={styles.figureNum}>
                    <span className={styles.visuallyHidden}>{spoken}</span>
                    {word && (
                      <span className={styles.figureBefore} aria-hidden="true">
                        {word}
                      </span>
                    )}
                    <span className={styles.figureValue} aria-hidden="true">
                      {sign}
                      {[...p.amount].map((ch, k) =>
                        /\d/.test(ch) ? (
                          <span key={k} className={styles.digit}>
                            <span className={styles.strip} data-strip="" style={{ "--n": ch } as React.CSSProperties} />
                          </span>
                        ) : (
                          <span key={k}>{ch}</span>
                        ),
                      )}
                      {p.after && <span className={styles.figureAfter}>{" " + p.after}</span>}
                    </span>
                  </span>
                </li>
              );
            })}
          </PriceRoll>
        )}
      </div>
    </section>
  );
};

export default PricingHero;
