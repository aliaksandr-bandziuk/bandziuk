import React, { FC } from "react";
import { PortableText } from "@portabletext/react";
import styles from "./LandingGuide.module.scss";
import { prepare, componentsFor, plainText } from "../blocks/ChaptersTextContent/ChaptersTextContent";
import { ModalButton } from "../ui/Button/ModalButton";
import WhatsAppButton from "../ui/WhatsAppButton/WhatsAppButton";
import { slugifyHeading } from "@/utils/tableOfContents";
import { LANDING_TEXTS } from "./landingTexts";
import type { LandingPrice } from "./LandingGlance";

type Props = {
  lang: string;
  title: string;
  /** The guide text without its opening paragraphs (those sit in LandingGlance). */
  content: any[];
  prices: LandingPrice[];
  /** The price card beside the text; only the page's main guide carries it. */
  withRail?: boolean;
};

const OFFER: Record<string, string> = {
  en: "Request Personal Offer",
  pl: "Poproś o ofertę",
  ru: "Запросить предложение",
};

const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);

// The guide of an industry landing (2026-11-29) reads as a long article: one
// text column (7/12) with the chapter headings inside it, the first sentence
// of each chapter larger, snippets in place. Beside it a card with the prices
// and the two buttons stays pinned while the text is read. No contents list,
// no numbering, no form between chapters. Mockup: cro-proto/text7.html #guide.
const LandingGuide: FC<Props> = ({ lang, title, content, prices, withRail = true }) => {
  const t = LANDING_TEXTS[lang] ?? LANDING_TEXTS.en;
  const components = componentsFor(lang);
  const chapters: { id: string; title: string; body: any[] }[] = [];
  const before: any[] = [];
  for (const node of content) {
    if (node?._type === "block" && node.style === "h2") {
      const h = plainText(node);
      chapters.push({ id: slugifyHeading(h, node._key), title: h, body: [] });
    } else if (chapters.length) {
      chapters[chapters.length - 1].body.push(node);
    } else {
      before.push(node);
    }
  }
  const drop = (nodes: any[]) => nodes.filter((n) => !(n?._type === "pageSnippet" && n.kind === "shortForm"));

  return (
    <section className={withRail ? styles.guide : `${styles.guide} ${styles.plain}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          {before.length > 0 && (
            <div className={styles.chapter}>
              <PortableText value={prepare(drop(before))} components={components} />
            </div>
          )}
          {chapters.map((c) => (
            <article key={c.id} className={styles.chapter} aria-labelledby={c.id}>
              <h2 id={c.id} className={styles.h2}>
                {c.title}
              </h2>
              <PortableText value={prepare(drop(c.body))} components={components} />
            </article>
          ))}
        </div>
        {withRail && (
        <aside className={styles.rail}>
          <div className={styles.card}>
            <p className={styles.cardTitle}>{cap(title)}</p>
            {prices.length > 0 && (
              <div className={styles.prices}>
                {prices.map((p) => (
                  <div key={p._key} className={p.highlight ? styles.priceHl : undefined}>
                    <span>{p.label}</span>
                    <b>{p.value}</b>
                  </div>
                ))}
              </div>
            )}
            <p className={styles.note}>{t.railNote}</p>
            <div className={styles.buttons}>
              <ModalButton variant="primary">{OFFER[lang] ?? OFFER.en}</ModalButton>
              <WhatsAppButton lang={lang} placement="landing_rail" variant="secondary" />
            </div>
          </div>
        </aside>
        )}
      </div>
    </section>
  );
};

export default LandingGuide;
