import React, { FC } from "react";
import Link from "next/link";
import styles from "./LandingRelated.module.scss";
import { LANDING_TEXTS } from "./landingTexts";

export type RelatedLink = { href: string; title: string; text?: string };

type Props = { lang: string; title: string; links: RelatedLink[] };

// Related services at the end of an industry landing (2026-11-29), built from
// the internal links the page's own text already makes, so every landing gets
// it without editing. Desktop: four cards; phone: one panel of rows.
const LandingRelated: FC<Props> = ({ lang, title, links }) => {
  const t = LANDING_TEXTS[lang] ?? LANDING_TEXTS.en;
  if (links.length < 2) return null;
  return (
    <section className={styles.related}>
      <div className="container">
        <h2 className={styles.h2}>{t.relatedHeading(title)}</h2>
        <div className={styles.list} data-count={links.length}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={styles.item}>
              <span>
                <span className={styles.title}>{l.title}</span>
                {l.text && <span className={styles.text}>{l.text}</span>}
              </span>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingRelated;
