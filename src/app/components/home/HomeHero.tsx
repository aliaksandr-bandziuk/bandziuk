import React, { FC } from "react";
import styles from "./Home.module.scss";
import { HeroSection, Seo } from "@/types/homepage";
import Button from "../ui/Button/Button";
import { ModalButton } from "../ui/Button/ModalButton";
import ParticlesBackground from "../animations/ParticlesBackground/ParticlesBackgroundLazy";
import { HI } from "./icons";
import { Arrow, Odometer } from "./parts";

type Props = {
  hero?: HeroSection;
  seo?: Seo;
};

/**
 * Hero: the offer on the left; on the right the «found» illustration, an AI
 * assistant answering a buyer's question with this site among the sources,
 * then the site's own Google result (built from the page's meta title and
 * description). The answer types in word by word with CSS animation delays
 * alone: no client code, and without animation it simply stands. The fact
 * cards roll their figures in once (HomeMotion).
 */
/**
 * A fact card shows one big figure and the words after it. Facts saved as a
 * single line ("16+ years, since 2010", the format before 12.2026) are split
 * at the first figure; a fact without a figure ("English · Polish · Russian")
 * shows as words only, so a card never rolls a whole sentence.
 */
function splitFact(value: string, rest?: string): { num?: string; rest?: string } {
  if (rest) return { num: value, rest };
  const m = value.match(/^(\d[\d.,]*\s?[+×%]?)\s*[,:–-]?\s*(.*)$/u);
  if (m && m[1].trim().length <= 6) return { num: m[1].trim(), rest: m[2] || undefined };
  return { rest: value };
}

const HomeHero: FC<Props> = ({ hero, seo }) => {
  if (!hero) return null;
  const { eyebrow, title, subtitle, text, facts, heroButtons, visual } = hero;
  const words = visual?.answer?.split(/\s+/).filter(Boolean) ?? [];

  return (
    <section className={styles.hero}>
      <div className={styles.heroParticles} aria-hidden="true">
        <ParticlesBackground />
      </div>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1 className={styles.h1}>{title}</h1>
          {subtitle && <p className={styles.heroLead}>{subtitle}</p>}
          {text && <p className={styles.heroNote}>{text}</p>}
          {heroButtons?.length > 0 && (
            <div className={styles.heroCta}>
              {heroButtons.map((btn) =>
                btn.type === "popup" ? (
                  <ModalButton key={btn._key} variant="secondary" size="lg">
                    {btn.label}
                  </ModalButton>
                ) : (
                  <Button key={btn._key} href={btn.link} variant="primary" size="lg" className={styles.btnArrow}>
                    {btn.label}
                    <Arrow />
                  </Button>
                )
              )}
            </div>
          )}
        </div>

        {visual?.answer && (
          <figure className={styles.found} style={{ "--n": words.length } as React.CSSProperties}>
            {visual.label && <figcaption className={styles.foundLabel}>{visual.label}</figcaption>}
            <div className={styles.ai}>
              <div className={styles.cardHead}>
                <span className={styles.aiIc}>{HI.sparkles}</span>
                {visual.ai}
              </div>
              {visual.question && <p className={styles.aiQ}>{visual.question}</p>}
              <p className={styles.aiA}>
                {words.map((w, i) => (
                  <span key={i} className={styles.word} style={{ "--i": i } as React.CSSProperties}>
                    {w}{" "}
                  </span>
                ))}
                <span className={styles.caret} aria-hidden="true" />
              </p>
              {visual.sources && visual.sources.length > 0 && (
                <div className={styles.aiSrc}>
                  {visual.sourcesLabel && <span className={styles.aiSrcLabel}>{visual.sourcesLabel}</span>}
                  {visual.sources.map((s, i) => (
                    <span
                      key={s}
                      className={`${styles.src} ${i === 0 ? styles.srcOwn : ""}`}
                      style={{ "--i": i } as React.CSSProperties}
                    >
                      <span className={styles.srcIc}>{HI.link}</span>
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
            {seo?.metaTitle && (
              <div className={styles.g}>
                <div className={styles.cardHead}>
                  <span className={styles.gLogo} aria-hidden="true">
                    G
                  </span>
                  {visual.google}
                </div>
                <div className={styles.gRes}>
                  <span className={styles.gFav} aria-hidden="true">
                    b
                  </span>
                  <div>
                    <span className={styles.gUrl}>bandziuk.com</span>
                    <span className={styles.gTitle}>{seo.metaTitle}</span>
                    {seo.metaDescription && <span className={styles.gSnip}>{seo.metaDescription}</span>}
                  </div>
                </div>
              </div>
            )}
          </figure>
        )}
      </div>

      {facts && facts.length > 0 && (
        <div className="container">
          <dl className={styles.facts} data-roll="">
            {facts.map((fact) => {
              const f = splitFact(fact.value, fact.rest);
              return (
                <div key={fact._key} className={styles.fact}>
                  <dt className={styles.factLabel}>{fact.label}</dt>
                  <dd className={styles.factValue}>
                    {f.num && (
                      <>
                        <span className={styles.factNum}>
                          <Odometer value={f.num} />
                        </span>{" "}
                      </>
                    )}
                    {f.rest && <span className={f.num ? styles.factRest : styles.factWords}>{f.rest}</span>}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      )}
    </section>
  );
};

export default HomeHero;
