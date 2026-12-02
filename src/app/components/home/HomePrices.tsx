import React, { FC } from "react";
import styles from "./Home.module.scss";
import { FeaturedPricing, PricingSection } from "@/types/homepage";
import { localePrefix } from "@/utils/hreflang";
import Button from "../ui/Button/Button";
import { ModalButton } from "../ui/Button/ModalButton";
import LiveHours from "../contacts/LiveHours";
import { formatPrice } from "../sections/PricingHomepage/PricingHomepage";
import { Arrow, Odometer, SectionHead } from "./parts";

type Props = {
  section?: PricingSection;
  pricing: FeaturedPricing | null;
  lang: string;
};

const TERM: Record<string, { oneOff: string; month: string }> = {
  en: { oneOff: "one-off", month: "a month" },
  pl: { oneOff: "jednorazowo", month: "miesięcznie" },
  ru: { oneOff: "разово", month: "в месяц" },
};

/**
 * The offers ticked "Show on the homepage" on the pricing page (one source for
 * every price), in that page's order, their figures rolling in once. The
 * largest one-off offer (the website) carries the accent. Under them the
 * buttons and a live pill: the time in Warsaw and whether it is working time
 * (LiveHours, Mon–Sat 09:00–17:00).
 */
const HomePrices: FC<Props> = ({ section, pricing, lang }) => {
  if (!pricing?.offers?.length) return null;
  const term = TERM[lang] ?? TERM.en;
  const offers = pricing.offers;
  const oneOff = offers.filter((o) => o.unit !== "month");
  const main = oneOff.reduce<(typeof offers)[number] | undefined>((a, o) => (!a || o.price > a.price ? o : a), undefined);

  return (
    <section className={styles.sec} id="pricing" aria-labelledby="home-pricing-title">
      <div className="container">
        <SectionHead pretitle={section?.pretitle} title={section?.title} id="home-pricing-title" />
        {section?.subtitle && (
          <p className={styles.intro} data-reveal="">
            {section.subtitle}
          </p>
        )}
        <ul className={styles.prices} data-roll="">
          {offers.map((o) => {
            const full = formatPrice(o, lang);
            // "from €2,000" → a small "from" and the rolling figure.
            const m = full.match(/^([^\d€$]*\p{L})\s+(.+)$/u);
            return (
              <li key={o._key} className={`${styles.price} ${o === main ? styles.priceMain : ""}`}>
                <span className={styles.priceName}>{o.name}</span>
                <span className={styles.priceVal}>
                  {m && <small>{m[1]} </small>}
                  <Odometer value={m ? m[2] : full} />
                </span>
                <span className={styles.priceTerm}>{o.unit === "month" ? term.month : term.oneOff}</span>
              </li>
            );
          })}
        </ul>
        <div className={styles.pricingFoot}>
          {section?.buttonLabel && (
            <ModalButton variant="primary" size="lg" className={styles.btnArrow}>
              {section.buttonLabel}
              <Arrow />
            </ModalButton>
          )}
          {section?.linkLabel && (
            <Button href={`${localePrefix(lang)}/${pricing.path}`} variant="secondary" size="lg">
              {section.linkLabel}
            </Button>
          )}
          {section?.statusCity && (
            <LiveHours
              timezone="Europe/Warsaw"
              days={[1, 2, 3, 4, 5, 6]}
              from={9}
              to={17}
              openText={section.statusOpen}
              closedText={section.statusClosed}
              className={styles.live}
            >
              <i aria-hidden="true" />
              <span className={styles.liveTime}>
                {section.statusCity} <b data-now="">--:--</b>
              </span>
              <span data-status-text="" />
            </LiveHours>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomePrices;
