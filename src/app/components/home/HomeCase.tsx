import React, { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Home.module.scss";
import { CaseSection } from "@/types/homepage";
import { urlFor } from "@/sanity/imageUrl";
import ScrambleOnView from "../animations/ScrambleOnView/ScrambleOnView";
import { Arrow, SectionHead } from "./parts";

type Props = {
  section?: CaseSection;
};

/**
 * One full-cycle case: the site in a browser frame, the story, the scope,
 * three figures and the link to the full case. The client is not named.
 */
const HomeCase: FC<Props> = ({ section }) => {
  if (!section?.title) return null;
  const { pretitle, title, image, lead, text, scopeLabel, scope, metrics, note, link, linkLabel } = section;

  return (
    <section className={`${styles.sec} ${styles.surface}`} id="work" aria-labelledby="home-case-title">
      <div className="container">
        <SectionHead pretitle={pretitle} title={title} id="home-case-title" />
        <article className={styles.casecard} data-reveal="">
          {image && (
            <div className={styles.caseShot}>
              <div className={styles.browser} aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <Image
                src={urlFor(image).width(1600).url()}
                alt=""
                width={1600}
                height={900}
                sizes="(min-width: 1000px) 55vw, 100vw"
              />
            </div>
          )}
          <div className={styles.caseBody}>
            {lead && <p className={styles.caseLead}>{lead}</p>}
            {text && <p className={styles.caseText}>{text}</p>}
            {scope && scope.length > 0 && (
              <div className={styles.chips}>
                {scopeLabel && <span className={styles.chipsLabel}>{scopeLabel}</span>}
                {scope.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            )}
          </div>
          {metrics && metrics.length > 0 && (
            <ul className={styles.metrics}>
              {metrics.map((m) => (
                <li key={m._key}>
                  <b>
                    <ScrambleOnView>{m.value}</ScrambleOnView>
                  </b>
                  <span>{m.label}</span>
                </li>
              ))}
            </ul>
          )}
          {(note || (link && linkLabel)) && (
            <div className={styles.caseFoot}>
              {note && <p>{note}</p>}
              {link && linkLabel && (
                <Link href={link} className={styles.more}>
                  {linkLabel}
                  <Arrow className={styles.moreIc} />
                </Link>
              )}
            </div>
          )}
        </article>
      </div>
    </section>
  );
};

export default HomeCase;
