import React, { FC } from "react";
import Link from "next/link";
import styles from "./PricePickerBlock.module.scss";
import PickerShell from "./PickerShell";
import type { PricePickerBlock as PricePickerBlockType } from "@/types/blog";

type Props = { block: PricePickerBlockType; lang?: string };

const OTHER: Record<string, string> = { en: "Other options", pl: "Inne warianty", ru: "Другие варианты" };

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const Up = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 15 6-6 6 6" />
  </svg>
);

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

// Server component. Every track, every option card and every «what moves it»
// line is printed into the HTML, so the full price list is readable by a
// crawler that does not run JavaScript — which is most of the AI crawlers.
// PickerShell, the only client code here, decides what is on screen and keeps
// the URL fragment in step; it never creates or removes content.
//
// The picker computes nothing. Each answer names the option ids it selects,
// and every figure was typed into the block by hand.
//
// Layout (pricing page v2, 2026-11-30): segmented tabs; in each panel the
// questions on the left and the options on the right. The options the answers
// select are full cards; the rest fold into short rows (name, price, term)
// under «Other options», and a row opens into its full card on click. All
// cards are complete in the HTML either way; only CSS folds them. The
// disclaimer stands once, under all tabs.
const PricePickerBlock: FC<Props> = ({ block, lang = "en" }) => {
  const tracks = block.tracks ?? [];
  if (!tracks.length) return null;

  const href = block.ctaHref || "#quote";

  return (
    <section className={styles.picker} id="pick">
      <div className="container">
        <div className={styles.head}>
          {block.eyebrow && <div className={styles.eyebrow}>{block.eyebrow}</div>}
          <h2 className={styles.title}>{block.title}</h2>
          {block.intro && <p className={styles.intro}>{block.intro}</p>}
        </div>

        <PickerShell className={styles.shell}>
          <div className={styles.tabsWrap} data-tabs-wrap>
            <nav className={styles.tabs} role="tablist" aria-label={block.title} data-tabs>
              {tracks.map((t, i) => (
                <a
                  key={t._key}
                  href={`#${t.id}`}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-controls={t.id}
                  aria-selected={i === 0}
                  className={styles.tab}
                  data-tab={t.id}
                  {...(i === 0 ? { "data-on": "" } : {})}
                >
                  {t.label}
                </a>
              ))}
            </nav>
          </div>

          {tracks.map((t, i) => (
            <div
              key={t._key}
              id={t.id}
              role="tabpanel"
              aria-labelledby={`tab-${t.id}`}
              className={styles.panel}
              data-panel={t.id}
              {...(i === 0 ? { "data-on": "" } : {})}
            >
              <div className={styles.ask}>
                <h3 className={styles.panelTitle}>{t.heading}</h3>
                {t.lead && <p className={styles.panelLead}>{t.lead}</p>}
                {(t.questions ?? []).map((q) => (
                  <div key={q._key} className={styles.question} data-question-row={q.id}>
                    <span className={styles.qLabel} id={`pick-${t.id}-${q.id}`}>
                      {q.label}
                    </span>
                    <div className={styles.choices} role="group" aria-labelledby={`pick-${t.id}-${q.id}`} data-choices>
                      {(q.choices ?? []).map((c, ci) => (
                        <button
                          key={c._key}
                          type="button"
                          className={styles.choice}
                          aria-pressed={ci === 0}
                          data-choice
                          data-track={t.id}
                          data-question={q.id}
                          data-index={ci}
                          data-picks={(c.picks ?? []).join(",")}
                          {...(ci === 0 ? { "data-on": "" } : {})}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.out}>
                <div className={styles.options}>
                  <span className={styles.otherLabel}>{block.otherLabel || OTHER[lang] || OTHER.en}</span>
                  {(t.options ?? []).map((o) => (
                    <article key={o._key} className={styles.option} data-option={o.id}>
                      <div className={styles.optionHead}>
                        <h4 className={styles.optionName}>{o.name}</h4>
                        <div className={styles.optionRow}>
                          <span className={styles.optionPrice}>{o.price}</span>
                          {o.term && <span className={styles.optionTerm}>{o.term}</span>}
                        </div>
                        <button
                          type="button"
                          className={styles.expand}
                          data-expand
                          aria-expanded="false"
                          aria-label={`${o.name}: ${block.coversLabel || "Included in the price"}`}
                        >
                          <Chevron />
                        </button>
                      </div>
                      <span className={styles.colTitle}>{block.coversLabel || "Included in the price"}</span>
                      <ul className={styles.includes}>
                        {(o.includes ?? []).map((line) => (
                          <li key={line}>
                            <i>
                              <Check />
                            </i>
                            {line}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className={styles.moves}>
                  <span className={styles.movesTitle}>{block.movesLabel || "What moves your price"}</span>
                  <ul>
                    {(t.questions ?? []).flatMap((q) =>
                      (q.choices ?? [])
                        .map((c, ci) =>
                          c.push ? (
                            <li key={`${q.id}-${ci}`} data-push={`${q.id}:${ci}`}>
                              <i>
                                <Up />
                              </i>
                              <span>{c.push}</span>
                            </li>
                          ) : null,
                        )
                        .filter(Boolean),
                    )}
                    {block.noPushText && (
                      <li data-nopush className={styles.noPush}>
                        {block.noPushText}
                      </li>
                    )}
                  </ul>
                </div>

                <div className={styles.actions}>
                  {block.ctaLabel && (
                    <Link href={href} className={styles.button}>
                      {block.ctaLabel}
                      <Arrow />
                    </Link>
                  )}
                  {t.linkLabel && t.linkHref && (
                    <Link href={t.linkHref} className={styles.moreLink}>
                      {t.linkLabel}
                      <Arrow />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </PickerShell>

        {block.disclaimer && <p className={styles.disclaimer}>{block.disclaimer}</p>}
      </div>
    </section>
  );
};

export default PricePickerBlock;
