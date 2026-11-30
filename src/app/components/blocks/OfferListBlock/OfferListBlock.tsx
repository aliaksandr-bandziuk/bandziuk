import React, { FC } from "react";
import styles from "./OfferListBlock.module.scss";
import Icon from "../../ui/Icon/Icon";
import { PortableText } from "@portabletext/react";
import { RichText } from "../../shared/RichText/RichText";
import { OfferListBlock as OfferListBlockType } from "@/types/blog";

type Props = {
  block: OfferListBlockType;
  /** Industry landing (2026-11-29): rows in two columns, no eyebrow; the
   * prices move to the short-answer screen and the guide's card. */
  variant?: "landing";
};

// "What you get" on a landing page (variant A, 2026-10). Rows instead of big
// centred cards: on a phone six rows take about one screen, the old card grid
// took three. Prices sit right under the list, because the price is the first
// thing a buyer looks for.
const OfferListBlock: FC<Props> = ({ block, variant }) => {
  const landing = variant === "landing";
  const items = block.items ?? [];
  const prices = landing ? [] : block.prices ?? [];
  if (!items.length && !prices.length) return null;

  return (
    <section className={landing ? `${styles.offerList} ${styles.landing}` : styles.offerList}>
      <div className="container">
        {block.eyebrow && !landing && <div className={styles.eyebrow}>{block.eyebrow}</div>}
        <h2 className={block.answer ? `${styles.title} ${styles.titleTight}` : styles.title}>{block.title}</h2>
        {block.answer && <p className={styles.answer}>{block.answer}</p>}

        {items.length > 0 && (
          <ul className={styles.list} data-count={items.length}>
            {items.map((item) => (
              <li key={item._key} className={styles.item}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon name={item.iconName || "check"} size={landing ? 24 : 20} />
                </span>
                <span className={styles.itemText}>
                  <span className={styles.itemTitle}>{item.title}</span>
                  {item.text && <span className={styles.itemLine}>{item.text}</span>}
                </span>
              </li>
            ))}
          </ul>
        )}

        {prices.length > 0 && (
          <div className={block.pricesIntro ? styles.pricesRow : undefined}>
          {block.pricesIntro && (
            <div className={styles.pricesIntro}>
              <PortableText value={block.pricesIntro} components={RichText} />
            </div>
          )}
          <div className={block.pricesIntro ? styles.prices : `${styles.prices} ${styles.pricesCards}`}>
            {prices.map((price) => (
              <div
                key={price._key}
                className={[styles.price, price.highlight ? styles.priceHighlight : ""].filter(Boolean).join(" ")}
              >
                <div className={styles.priceLabel}>{price.label}</div>
                <div className={styles.priceValue}>{price.value}</div>
                {price.note && <div className={styles.priceNote}>{price.note}</div>}
              </div>
            ))}
          </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default OfferListBlock;
