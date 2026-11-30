import React, { FC } from "react";
import Link from "next/link";
import styles from "./AboutFacts.module.scss";
import { Arrow } from "./AboutWork";
import type { AboutFactsBlock } from "@/types/blog";

// Real marks in their own colours (CC0: gilbarbara/logos, simple-icons for
// Dev.to), files in public/icons/profiles. A platform without a permitted mark
// gets a plain link glyph and its name, never a drawn look-alike.
const MARKS: Record<string, string> = {
  linkedin: "/icons/profiles/linkedin.svg",
  x: "/icons/profiles/x.svg",
  devto: "/icons/profiles/devto.svg",
  medium: "/icons/profiles/medium.svg",
  google: "/icons/profiles/google.svg",
};

const LinkGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
);

function CardLink({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

// "Facts you can check" on the About page (2026-11-30): the published study
// as one big number, the profiles on other sites, the portfolio and the
// working languages, as a bento grid.
const AboutFacts: FC<{ block: AboutFactsBlock }> = ({ block }) => {
  const { study, portfolio, languages } = block;
  const profiles = block.profiles ?? [];
  return (
    <section className={styles.facts}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        <div className={styles.grid}>
          {study?.number && (
            <CardLink href={study.href} className={`${styles.card} ${styles.study}`}>
              <span className={styles.num}>{study.number}</span>
              {study.text && <span className={styles.txt}>{study.text}</span>}
              {study.linkLabel && (
                <span className={styles.more}>
                  {study.linkLabel}
                  <Arrow />
                </span>
              )}
            </CardLink>
          )}
          {profiles.length > 0 && (
            <div className={`${styles.card} ${styles.profiles}`}>
              {block.profilesTitle && <h3 className={styles.h3}>{block.profilesTitle}</h3>}
              <ul className={styles.list}>
                {profiles.map((p) => {
                  const mark = MARKS[p.platform ?? ""];
                  return (
                    <li key={p._key}>
                      <a className={styles.profile} href={p.href} target="_blank" rel="me noopener noreferrer">
                        {mark ? (
                          <span className={styles.mark}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={mark} alt="" width={22} height={22} loading="lazy" />
                          </span>
                        ) : (
                          <span className={`${styles.mark} ${styles.markLink}`}>
                            <LinkGlyph />
                          </span>
                        )}
                        <span className={styles.pt}>
                          <b>{p.name}</b>
                          {p.note && <small>{p.note}</small>}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {portfolio?.text && (
            <CardLink href={portfolio.href} className={`${styles.card} ${styles.portfolio}`}>
              <span className={styles.txt}>{portfolio.text}</span>
              {portfolio.linkLabel && (
                <span className={styles.more}>
                  {portfolio.linkLabel}
                  <Arrow />
                </span>
              )}
            </CardLink>
          )}
          {(languages?.big || languages?.text) && (
            <div className={`${styles.card} ${styles.languages}`}>
              {languages.big && <span className={styles.big}>{languages.big}</span>}
              {languages.text && <span className={styles.txt}>{languages.text}</span>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutFacts;
