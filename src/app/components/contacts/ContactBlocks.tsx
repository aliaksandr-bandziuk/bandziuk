import React from "react";
import Link from "next/link";
import styles from "./Contacts.module.scss";
import ShortText from "../about/ShortText";
import TrackedLink from "../ui/TrackedLink/TrackedLink";
import { WHATSAPP_URL } from "../ui/WhatsAppButton/WhatsAppButton";
import LiveHours from "./LiveHours";
import CopyButton from "./CopyButton";
import { I } from "./icons";
import { faqPageJsonLd } from "../pricing/PriceBlocks";
import type { WorkHoursBlock, ContactStepsBlock, ContactBriefBlock, ContactTermsBlock, FaqBlock } from "@/types/blog";

// Server components of the contacts page blocks (2026-12-01). The only client
// code is LiveHours (the time, the hands, the status line) and CopyButton.

// 24-hour dial, noon at the top, clockwise; the working hours are the arc.
function Dial({ from, to }: { from: number; to: number }) {
  const R = 150;
  const pt = (hour: number, r: number) => {
    const a = (((hour / 24) * 360 + 90) * Math.PI) / 180;
    return [200 + r * Math.cos(a), 200 + r * Math.sin(a)].map((n) => n.toFixed(1));
  };
  const [ax, ay] = pt(from, R);
  const [bx, by] = pt(to, R);
  const large = ((to - from + 24) % 24) * 15 > 180 ? 1 : 0;
  return (
    <svg className={styles.dialSvg} viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="200" r={R} className={styles.dialRing} />
      <path d={`M ${ax} ${ay} A ${R} ${R} 0 ${large} 1 ${bx} ${by}`} className={styles.dialArc} />
      {Array.from({ length: 24 }, (_, i) => {
        const [x1, y1] = pt(i, i % 6 === 0 ? 128 : 136);
        const [x2, y2] = pt(i, 142);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={i % 6 === 0 ? styles.tickMain : styles.tick} />;
      })}
      {[0, 3, 6, 9, 12, 15, 18, 21].map((n) => {
        const [x, y] = pt(n, 172);
        return (
          <text key={n} x={x} y={y} className={n >= from && n <= to ? styles.hourOn : styles.hour}>
            {String(n).padStart(2, "0")}
          </text>
        );
      })}
      <g className={`${styles.hand} ${styles.handYou}`}>
        <line x1="200" y1="200" x2="200" y2="74" />
        <circle cx="200" cy="74" r="6" />
      </g>
      <g className={`${styles.hand} ${styles.handNow}`}>
        <line x1="200" y1="200" x2="200" y2="62" />
        <circle cx="200" cy="62" r="9" />
      </g>
      <circle cx="200" cy="200" r="7" className={styles.dialHub} />
    </svg>
  );
}

export function WorkHours({ block }: { block: WorkHoursBlock }) {
  const from = block.from ?? 9;
  const to = block.to ?? 17;
  return (
    <section className={styles.hours}>
      <LiveHours
        className={`container ${styles.hoursGrid}`}
        timezone={block.timezone || "Europe/Warsaw"}
        days={block.days ?? [1, 2, 3, 4, 5, 6]}
        from={from}
        to={to}
        openText={block.openText}
        closedText={block.closedText}
      >
        <div>
          <h2 className={styles.h2}>{block.title}</h2>
          {block.text && <p className={styles.intro}>{block.text}</p>}
          <ul className={styles.legend}>
            {block.daysLabel && (
              <li>
                <i className={styles.swArc} aria-hidden="true" />
                {block.daysLabel}
              </li>
            )}
            <li>
              <i className={styles.swNow} aria-hidden="true" />
              {block.cityLabel ? `${block.cityLabel} · ` : ""}
              {block.timezone || "Europe/Warsaw"}
            </li>
            {block.yourLabel && (
              <li className={styles.legendYou}>
                <i className={styles.swYou} aria-hidden="true" />
                {block.yourLabel} · <span data-you-zone />
              </li>
            )}
            {block.fasterLabel && (
              <li>
                <span className={styles.wa} aria-hidden="true">
                  {I.whatsapp}
                </span>
                {block.fasterLabel}
              </li>
            )}
          </ul>
        </div>
        <div className={styles.dial}>
          <Dial from={from} to={to} />
          <div className={styles.dialMid}>
            {block.cityLabel && <span className={styles.dialCity}>{block.cityLabel}</span>}
            <span className={styles.dialTime} data-now />
            {block.yourLabel && (
              <span className={styles.dialYou}>
                {block.yourLabel} <b data-you-now />
              </span>
            )}
          </div>
          <p className={styles.dialStatus}>
            <i aria-hidden="true" />
            <span data-status-text />
          </p>
        </div>
      </LiveHours>
    </section>
  );
}

export function ContactSteps({ block }: { block: ContactStepsBlock }) {
  const steps = block.steps ?? [];
  if (!steps.length) return null;
  return (
    <section className={styles.steps}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        <ol className={styles.stepsList}>
          {steps.map((s) => (
            <li key={s._key} className={styles.step}>
              {s.tag && <span className={styles.stepTag}>{s.tag}</span>}
              <h3 className={styles.h3}>{s.title}</h3>
              {s.text && <p>{s.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ContactBrief({ block }: { block: ContactBriefBlock }) {
  const items = (block.items ?? []).filter(Boolean);
  return (
    <section className={styles.brief}>
      <div className={`container ${styles.briefGrid}`}>
        <div>
          <h2 className={styles.h2}>{block.title}</h2>
          {block.intro && <p className={styles.intro}>{block.intro}</p>}
          {!!block.links?.length && (
            <div className={styles.links}>
              {block.links.map((l) => (
                <Link key={l._key} href={l.href} className={styles.pill}>
                  {l.label}
                  <span className={styles.pillIcon}>{I.arrow}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
        {items.length > 0 && (
          <div className={styles.bubble}>
            <ul className={styles.bubbleList}>
              {items.map((x) => (
                <li key={x}>
                  <span className={styles.tick2} aria-hidden="true">
                    {I.check}
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            {block.copyLabel && (
              <CopyButton
                className={styles.copyList}
                icon={<span className={styles.actionIcon}>{I.copy}</span>}
                text={items.map((x) => `— ${x}`).join("\n")}
                label={block.copyLabel}
                copiedLabel={block.copiedLabel}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export function ContactTerms({ block }: { block: ContactTermsBlock }) {
  const cards = block.cards ?? [];
  if (!cards.length) return null;
  return (
    <section className={styles.terms}>
      <div className="container">
        <h2 className={styles.h2}>{block.title}</h2>
        <ul className={styles.termsGrid}>
          {cards.map((c) => (
            <li key={c._key} className={styles.term}>
              <span className={styles.termIcon} aria-hidden="true">
                {I[c.icon ?? "globe"] ?? I.globe}
              </span>
              <h3 className={styles.h3sm}>{c.title}</h3>
              {c.text && <p>{c.text}</p>}
              {!!c.chips?.length && (
                <span className={styles.termChips}>
                  {c.chips.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// FAQ with the title on the side (faqBlock layout "side"): the title and a
// WhatsApp button stay in view on wide screens; every answer is open.
export function FaqSide({ block }: { block: FaqBlock }) {
  const items = block.faq?.items ?? [];
  if (!items.length) return null;
  return (
    <section className={styles.faq}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(items)) }} />
      <div className={`container ${styles.faqGrid}`}>
        <div className={styles.faqSide}>
          {block.title && <h2 className={styles.h2}>{block.title}</h2>}
          {block.sideButtonLabel && (
            <TrackedLink
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.faqButton}
              trackAs="whatsapp_click"
              trackParams={{ placement: "contacts_faq" }}
            >
              <span className={styles.wa} aria-hidden="true">
                {I.whatsapp}
              </span>
              {block.sideButtonLabel}
            </TrackedLink>
          )}
        </div>
        <div className={styles.faqList}>
          {items.map((it) => (
            <div key={it._key} className={styles.qa}>
              <h3 className={styles.qaQ}>{it.question}</h3>
              <div className={styles.qaA}>
                <ShortText value={Array.isArray(it.answer) ? it.answer : undefined} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
