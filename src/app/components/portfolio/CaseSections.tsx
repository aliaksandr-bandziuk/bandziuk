import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { ArrowRight, Layers } from "lucide-react";
import { urlFor } from "@/sanity/imageUrl";
import { RichText } from "@/app/components/shared/RichText/RichText";
import { ModalButton } from "@/app/components/ui/Button/ModalButton";
import FadeInOnScroll from "@/app/components/animations/FadeInOnScroll/FadeInOnScroll";
import type { Portfolio, PortfolioCard as Card } from "@/types/portfolio";
import PortfolioCard from "./PortfolioCard";
import { casePath, caseSlug, pagePath, type CaseLabels } from "./labels";
import styles from "./portfolio.module.scss";

/** The client site as shown in the browser frame and in the key facts. */
export function siteLabel(doc: Portfolio): { text: string; href?: string } | null {
  const w = doc.keyFeatures?.website;
  if (!w) return null;
  if (w.type === "link" && w.linkDestination) {
    const host = w.linkDestination.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return { text: w.linkLabel || host, href: w.linkDestination };
  }
  if (w.type === "text" && w.text) return { text: w.text };
  return null;
}

export function CaseHero({
  doc,
  labels,
  stageLabel,
}: {
  doc: Portfolio;
  labels: CaseLabels;
  stageLabel?: string;
}) {
  const tags = (doc.cardTags ?? []).filter(Boolean).slice(0, 3);
  const site = siteLabel(doc);
  const services = doc.keyFeatures?.services?.map((s) => s.title).join(", ");

  return (
    <section className={`container ${styles.chero}`}>
      <div className={styles.enter}>
        {stageLabel && (
          <p className={styles.stage}>
            <Layers className={styles.ico} aria-hidden="true" />
            {stageLabel}
          </p>
        )}
        <h1>{doc.fullTitle || doc.title}</h1>
        {doc.excerpt && <p className={styles.lead}>{doc.excerpt}</p>}
        {tags.length > 0 && (
          <ul className={styles.heroTags}>
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <ModalButton>{labels.cta}</ModalButton>
      </div>

      <dl className={styles.keyfacts}>
        {doc.keyFeatures?.clientName && (
          <div>
            <dt>{labels.client}</dt>
            <dd>{doc.keyFeatures.clientName}</dd>
          </div>
        )}
        {doc.keyFeatures?.industry && (
          <div>
            <dt>{labels.industry}</dt>
            <dd>{doc.keyFeatures.industry}</dd>
          </div>
        )}
        {services && (
          <div>
            <dt>{labels.services}</dt>
            <dd>{services}</dd>
          </div>
        )}
        {site && (
          <div>
            <dt>{labels.website}</dt>
            <dd>
              {site.href ? (
                <a href={site.href} target="_blank" rel="noopener">
                  {site.text}
                </a>
              ) : (
                site.text
              )}
            </dd>
          </div>
        )}
      </dl>
    </section>
  );
}

export function CaseBrief({ text, label }: { text?: string; label: string }) {
  if (!text?.trim()) return null;
  return (
    <section className={`container ${styles.section}`}>
      <FadeInOnScroll>
        <div className={styles.briefBox}>
          <p className={styles.briefLabel}>{label}</p>
          <p className={styles.briefText}>{text}</p>
        </div>
      </FadeInOnScroll>
    </section>
  );
}

function storyBlock(title: string, value: unknown, extra?: string) {
  return value ? (
    <article className={[styles.panel, extra].filter(Boolean).join(" ")}>
      <h2>{title}</h2>
      <PortableText value={value as any} components={RichText} />
    </article>
  ) : null;
}

/** Problem and goal, side by side. */
export function CaseProblemGoal({ doc, labels }: { doc: Portfolio; labels: CaseLabels }) {
  const c = doc.challenges;
  if (!c?.problem && !c?.task) return null;
  const t = doc.sectionTitles ?? {};
  const f = labels.fallbackTitles;
  return (
    <section className={`container ${styles.section}`}>
      <FadeInOnScroll>
        <div className={styles.two}>
          {storyBlock(t.problem || f.problem, c.problem)}
          {storyBlock(t.goal || f.goal, c.task)}
        </div>
      </FadeInOnScroll>
    </section>
  );
}

/** Results, then the work done. */
export function CaseOutcome({ doc, labels }: { doc: Portfolio; labels: CaseLabels }) {
  const c = doc.challenges;
  if (!c?.results && !c?.workDone) return null;
  const t = doc.sectionTitles ?? {};
  const f = labels.fallbackTitles;
  return (
    <section className={`container ${styles.section} ${styles.outcome}`}>
      <FadeInOnScroll>{storyBlock(t.results || f.results, c.results, styles.results)}</FadeInOnScroll>
      <FadeInOnScroll>{storyBlock(t.work || f.work, c.workDone, `${styles.workdone} ${styles.cols}`)}</FadeInOnScroll>
    </section>
  );
}

// In the long read the case headings are the section headings of the page, so
// they render as H2 (they are written to stand on their own).
const READ_COMPONENTS = {
  ...RichText,
  block: { ...(RichText as any).block, h3: (RichText as any).block.h2 },
} as typeof RichText;

export function CaseRead({ doc, labels }: { doc: Portfolio; labels: CaseLabels }) {
  if (!doc.mainContent?.length) return null;
  return (
    <section className={`container ${styles.section} ${styles.read}`}>
      <div className={styles.article}>
        {doc.mainContent.map((item: any, i: number) => (
          <PortableText key={item?._key ?? i} value={item?.content} components={READ_COMPONENTS} />
        ))}
      </div>
      <aside className={styles.aside}>
        <div className={styles.asideCard}>
          <p className={styles.asideTitle}>{labels.asideTitle}</p>
          <p className={styles.asideText}>{labels.asideText}</p>
          <ModalButton>{labels.cta}</ModalButton>
        </div>
      </aside>
    </section>
  );
}

export function CaseNext({
  item,
  label,
  lang,
  openLabel,
}: {
  item?: Card;
  label: string;
  lang: string;
  openLabel: string;
}) {
  if (!item) return null;
  const img = item.previewImage?.asset ? urlFor(item.previewImage).width(900).url() : null;
  const tags = (item.cardTags ?? []).filter(Boolean).slice(0, 3);
  return (
    <section className={`container ${styles.section}`}>
      <FadeInOnScroll>
        <Link href={casePath(lang, caseSlug(item.slug, lang, item.language))} className={styles.nextCard}>
          <div className={styles.nextText}>
            <p className={styles.stage}>
              <Layers className={styles.ico} aria-hidden="true" />
              {label}
            </p>
            <p className={styles.nextTitle}>{item.title}</p>
            {tags.length > 0 && (
              <ul className={styles.tags}>
                {tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            <span className={styles.more}>
              {openLabel}
              <ArrowRight className={styles.ico} aria-hidden="true" />
            </span>
          </div>
          <div className={styles.shot}>
            {img && <Image src={img} alt={item.title} fill sizes="(max-width: 640px) 100vw, 50vw" />}
          </div>
        </Link>
      </FadeInOnScroll>
    </section>
  );
}

export function CaseServices({ doc, lang, label }: { doc: Portfolio; lang: string; label: string }) {
  const links = (doc.relatedPages ?? [])
    .map((p) => ({ title: p.title, href: pagePath(lang, p) }))
    .filter((p): p is { title: string; href: string } => Boolean(p.href && p.title));
  if (!links.length) return null;
  return (
    <section className={`container ${styles.section}`}>
      <p className={styles.pillsLabel}>{label}</p>
      <div className={styles.pills}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={styles.pill}>
            {l.title}
            <ArrowRight className={styles.ico} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CaseSimilar({
  items,
  title,
  lang,
  openLabel,
}: {
  items: Card[];
  title: string;
  lang: string;
  openLabel: string;
}) {
  if (!items.length) return null;
  return (
    <section className={`container ${styles.section}`}>
      <h2 className={styles.h2}>{title}</h2>
      <div className={`${styles.grid} ${styles.grid3}`}>
        {items.map((it) => (
          <PortfolioCard key={it._id} item={it} lang={lang} openLabel={openLabel} />
        ))}
      </div>
    </section>
  );
}
