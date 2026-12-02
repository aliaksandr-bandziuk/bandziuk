import React, { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Home.module.scss";
import { ProofSection } from "@/types/homepage";
import { urlFor } from "@/sanity/imageUrl";
import { localePrefix } from "@/utils/hreflang";
import ScrambleOnView from "../animations/ScrambleOnView/ScrambleOnView";
import { HI } from "./icons";
import { Arrow, SectionHead, delay } from "./parts";

type Props = {
  section?: ProofSection;
  lang: string;
};

/**
 * Results wall: up to four cases, each with its picture, industry, one big
 * figure and two more facts. The facts are the case's own card tags (one
 * source for the case card here and on landing pages); the editor only picks
 * which tag is the big one. Verified directory profiles follow in one row.
 * id="portfolio" keeps the hero's "See the work" anchor.
 */
const HomeResults: FC<Props> = ({ section, lang }) => {
  const results = (section?.results ?? []).filter((r) => r.case?.slug);
  if (!section || !results.length) return null;
  const prefix = localePrefix(lang);
  const allHref = section.allLink || `${prefix}/portfolio`;

  return (
    <section className={styles.sec} id="portfolio" aria-labelledby="home-results-title">
      <div className="container">
        <div className={styles.resultsHead}>
          <div>
            <SectionHead pretitle={section.pretitle} title={section.title} id="home-results-title" />
          </div>
          {section.allLabel && (
            <Link href={allHref} className={styles.pill} data-reveal="">
              {section.allLabel}
              <Arrow className={styles.pillIc} />
            </Link>
          )}
        </div>

        <ul className={styles.results}>
          {results.map((r, i) => {
            const c = r.case!;
            const tags = c.cardTags ?? [];
            const big = Math.min(Math.max((r.metric ?? 1) - 1, 0), Math.max(tags.length - 1, 0));
            const rest = tags.filter((_, k) => k !== big);
            return (
              <li key={r._key} className={styles.result} data-reveal="" data-spot="" style={delay(i)}>
                <Link href={`${prefix}/portfolio/${c.slug}`}>
                  {c.previewImage && (
                    <span className={styles.resultImg}>
                      <Image
                        src={urlFor(c.previewImage).width(800).height(500).fit("crop").url()}
                        alt=""
                        width={800}
                        height={500}
                        sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </span>
                  )}
                  {c.industry && <span className={styles.resultInd}>{c.industry}</span>}
                  {tags[big] && (
                    <b className={styles.resultMetric}>
                      <ScrambleOnView>{tags[big]}</ScrambleOnView>
                    </b>
                  )}
                  {rest.length > 0 && (
                    <span className={styles.resultTags}>
                      {rest.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </span>
                  )}
                  <span className={styles.resultMore}>
                    {section.viewLabel}
                    <span className={styles.vh}>: {c.title}</span>
                    <Arrow className={styles.pillIc} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {section.profiles && section.profiles.length > 0 && (
          <div className={styles.profiles} data-reveal="">
            {section.profilesLabel && <span className={styles.profilesLabel}>{section.profilesLabel}</span>}
            <ul>
              {section.profiles.map((p) => (
                <li key={p._key}>
                  <a href={p.url} target="_blank" rel="me noopener noreferrer">
                    {p.label}
                    <span className={styles.profilesIc} aria-hidden="true">
                      {HI.arrow}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeResults;
