import React, { FC } from "react";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import styles from "./LandingGlance.module.scss";
import { RichText } from "../shared/RichText/RichText";
import { urlFor } from "@/sanity/sanity.client";
import { LANDING_TEXTS } from "./landingTexts";

export type LandingAuthor = { name?: string; role?: string; photo?: any } | null;
export type LandingPrice = { _key: string; label?: string; value?: string; note?: string; highlight?: boolean };

type Props = {
  lang: string;
  title: string;
  /** The guide's opening paragraphs (before its first H2), moved here. */
  intro: any[];
  prices: LandingPrice[];
  author: LandingAuthor;
};

// Screen two of an industry landing (2026-11-29): the short answer. One
// paragraph that answers the query on its own, the author, and a
// facts table an assistant can quote as it stands. Mockup: cro-proto/text7.html.
const LandingGlance: FC<Props> = ({ lang, title, intro, prices, author }) => {
  const t = LANDING_TEXTS[lang];
  if (!t) return null;
  const [first, ...more] = prices;

  return (
    <section className={styles.glance}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <h2 className={styles.h2}>{t.glanceHeading(title)}</h2>
          {intro.length > 0 && (
            <div className={styles.answer}>
              <PortableText value={intro} components={RichText} />
            </div>
          )}
          {author?.name && (
            <div className={styles.by}>
              {author.photo?.asset && (
                <Image
                  src={urlFor(author.photo).width(120).fit("max").auto("format").url()}
                  alt=""
                  width={52}
                  height={65}
                  className={styles.avatar}
                />
              )}
              <div>
                <b>{author.name}</b>
                <span>{author.role || t.bylineRole}</span>
              </div>
            </div>
          )}
        </div>
        <dl className={styles.facts}>
          {first && (
            <div>
              <dt>{t.priceLabel}</dt>
              <dd>
                <b>{first.value}</b>
                {[first.label, ...more.map((p) => [p.label, p.value].filter(Boolean).join(": "))].filter(Boolean).join(" · ")}
              </dd>
            </div>
          )}
          <div>
            <dt>{t.foundLabel}</dt>
            <dd>{t.foundValue}</dd>
          </div>
          <div>
            <dt>{t.replyLabel}</dt>
            <dd>{t.replyValue}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default LandingGlance;
