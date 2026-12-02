import React, { FC } from "react";
import Link from "next/link";
import styles from "./Home.module.scss";
import { ServicesSection } from "@/types/homepage";
import Icon from "../ui/Icon/Icon";
import { Arrow, SectionHead, delay } from "./parts";

type Props = {
  section?: ServicesSection;
};

/**
 * Three service directions, each listing every service page with its price;
 * the GEO and AEO definitions sit under the columns, then the link to all
 * services. Cards carry the pointer light ([data-spot]).
 */
const HomeServices: FC<Props> = ({ section }) => {
  const pillars = section?.pillars ?? [];
  if (!section || !pillars.length) return null;
  const { pretitle, title, subtitle, definitions, fullLink } = section;

  return (
    <section className={`${styles.sec} ${styles.surface}`} id="services" aria-labelledby="home-services-title">
      <div className="container">
        <SectionHead pretitle={pretitle} title={title} id="home-services-title" />
        {subtitle && (
          <p className={styles.intro} data-reveal="">
            {subtitle}
          </p>
        )}

        <ul className={styles.pillars}>
          {pillars.map((p, i) => (
            <li key={p._key} className={styles.pillar} data-spot="" data-reveal="" style={delay(i)}>
              {p.iconName && (
                <span className={styles.pillarIc}>
                  <Icon name={p.iconName} size={22} />
                </span>
              )}
              <h3 className={styles.h3}>{p.title}</h3>
              {p.description && <p className={styles.pillarDesc}>{p.description}</p>}
              {p.items && p.items.length > 0 && (
                <ul className={styles.pillarList}>
                  {p.items.map((item) => (
                    <li key={item._key}>
                      {item.link ? <Link href={item.link}>{item.label}</Link> : <span>{item.label}</span>}
                      {item.price && <span className={styles.pillarPrice}>{item.price}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {definitions && definitions.length > 0 && (
          <dl className={styles.defs} data-reveal="">
            {definitions.map((d) => (
              <div key={d._key}>
                <dt>{d.term}</dt> <dd>{d.text}</dd>
              </div>
            ))}
          </dl>
        )}

        {fullLink?.url && fullLink.label && (
          <Link href={fullLink.url} className={styles.pill} data-reveal="">
            {fullLink.label}
            <Arrow className={styles.pillIc} />
          </Link>
        )}
      </div>
    </section>
  );
};

export default HomeServices;
