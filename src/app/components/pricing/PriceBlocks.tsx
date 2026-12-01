import React from "react";
import Link from "next/link";
import styles from "./Pricing.module.scss";
import ShortText from "../about/ShortText";
import type { PriceListBlock, PriceAnswersBlock, PriceTermsBlock, PriceFitBlock, FaqBlock } from "@/types/blog";

// Server components of the pricing page blocks (2026-11-30). Nothing here
// runs in the browser: every price, answer and term is plain HTML.

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const TERMS_ICONS: Record<string, React.ReactNode> = {
  ads: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
      <path d="M15 9a4 4 0 0 1 0 6" />
      <path d="M18 6a8 8 0 0 1 0 12" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  image: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-4.5-4.5L7 20" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  ),
};

// Titled tables: the explanation beside each table stays in view on wide
// screens; on phones every row becomes a card with its column labels.
export function PriceList({ block }: { block: PriceListBlock }) {
  return (
    <section className={styles.list}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        {block.intro && <p className={styles.intro}>{block.intro}</p>}
        {(block.sections ?? []).map((s) => {
          const cols = s.columns ?? [];
          return (
            <div key={s._key} className={styles.listSection}>
              <div className={styles.listText}>
                <h3>{s.title}</h3>
                {s.text && <p>{s.text}</p>}
                {s.noteTitle && (
                  <div className={styles.listNote}>
                    <h3>{s.noteTitle}</h3>
                    {s.noteText && <p>{s.noteText}</p>}
                  </div>
                )}
              </div>
              <table className={styles.table}>
                <caption className={styles.visuallyHidden}>{s.title}</caption>
                {cols.length > 0 && (
                  <thead>
                    <tr>
                      {cols.map((c) => (
                        <th key={c} scope="col">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody>
                  {(s.rows ?? []).map((r) => (
                    <tr key={r._key}>
                      {(r.cells ?? []).map((cell, k) =>
                        k === 0 ? (
                          <th key={k} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={k} data-label={cols[k] ?? ""} className={k === 1 ? styles.price : undefined}>
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function PriceAnswers({ block }: { block: PriceAnswersBlock }) {
  return (
    <section className={styles.answers}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        <ul className={styles.answersGrid}>
          {(block.items ?? []).map((a) => {
            const body = (
              <>
                {a.figure && <span className={styles.badge}>{a.figure}</span>}
                <h3>{a.question}</h3>
                {a.text && <p>{a.text}</p>}
                {a.linkLabel && (
                  <span className={styles.more}>
                    {a.linkLabel}
                    <Arrow />
                  </span>
                )}
              </>
            );
            return (
              <li key={a._key}>
                {a.href ? (
                  <Link href={a.href} className={styles.answer}>
                    {body}
                  </Link>
                ) : (
                  <div className={styles.answer}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function PriceTerms({ block }: { block: PriceTermsBlock }) {
  return (
    <section className={styles.terms}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        <div className={styles.termsGrid}>
          <div className={styles.termsPay}>
            {block.payTitle && <h3>{block.payTitle}</h3>}
            {block.payText && <p>{block.payText}</p>}
            {!!block.links?.length && (
              <div className={styles.termsLinks}>
                <ShortText value={block.links} />
              </div>
            )}
          </div>
          {!!block.others?.length && (
            <div className={styles.termsOthers}>
              {block.othersTitle && <h3>{block.othersTitle}</h3>}
              {block.othersIntro && <p>{block.othersIntro}</p>}
              <ul>
                {block.others.map((o) => (
                  <li key={o._key}>
                    <i aria-hidden="true">{TERMS_ICONS[o.icon ?? ""] ?? TERMS_ICONS.globe}</i>
                    <span>{o.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function PriceFit({ block }: { block: PriceFitBlock }) {
  return (
    <section className={styles.fit}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        {block.intro && <p className={styles.intro}>{block.intro}</p>}
        <div className={styles.fitGrid}>
          <div className={styles.fitCard}>
            {block.yesTitle && <h3>{block.yesTitle}</h3>}
            <ul>
              {(block.yes ?? []).map((x) => (
                <li key={x}>
                  <span className={styles.tick} aria-hidden="true">
                    <Check />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${styles.fitCard} ${styles.fitNo}`}>
            {block.noTitle && <h3>{block.noTitle}</h3>}
            <ul>
              {(block.no ?? []).map((x) => (
                <li key={x}>
                  <span className={styles.tick} aria-hidden="true">
                    <Cross />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// Same FAQPage the accordion emits (shared/Accordion), for the layouts that do
// not go through it (open cards here, title-on-the-side on the contacts page):
// paragraphs joined with a space.
export function faqPageJsonLd(items: Array<{ question: string; answer?: unknown }>) {
  const plain = (answer: any) =>
    Array.isArray(answer)
      ? answer
          .map((b: any) => (Array.isArray(b?.children) ? b.children.map((c: any) => c.text || "").join("") : ""))
          .filter(Boolean)
          .join(" ")
      : "";
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: plain(it.answer) },
    })),
  };
}

// FAQ with every answer open (faqBlock layout "open"): no accordion, so all
// answers are on screen and in the HTML. FAQPage JSON-LD still comes from the
// same faqBlock.
export function FaqOpen({ block }: { block: FaqBlock }) {
  const items = block.faq?.items ?? [];
  if (!items.length) return null;
  const faqPage = faqPageJsonLd(items);
  return (
    <section className={styles.faq}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
      <div className="container">
        {block.title && <h2 className={styles.h2}>{block.title}</h2>}
        <ul className={styles.faqGrid}>
          {items.map((it) => (
            <li key={it._key} className={styles.faqCard}>
              <h3>{it.question}</h3>
              <div className={styles.faqAnswer}>
                <ShortText value={Array.isArray(it.answer) ? it.answer : undefined} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
