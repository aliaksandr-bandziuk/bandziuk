import { BarChart3, Gauge, Search, Sparkles } from "lucide-react";
import type { Portfolio } from "@/types/portfolio";
import type { PortfolioPage } from "@/types/portfolioPage";
import FadeInOnScroll from "@/app/components/animations/FadeInOnScroll/FadeInOnScroll";
import PortfolioCard from "./PortfolioCard";
import PortfolioFilter from "./PortfolioFilter";
import { fill } from "./labels";
import styles from "./portfolio.module.scss";

const H1_FALLBACK: Record<string, string> = {
  en: "Web design and development portfolio with SEO case studies",
  pl: "Realizacje stron internetowych i case study SEO",
  ru: "Портфолио: примеры сайтов и кейсы SEO-продвижения",
};
const OPEN_FALLBACK: Record<string, string> = { en: "Read the case", pl: "Zobacz case study", ru: "Открыть кейс" };
const ALL_FALLBACK: Record<string, string> = { en: "All projects", pl: "Wszystkie projekty", ru: "Все проекты" };
const CHIP_ORDER = ["web", "landing", "seo", "ai", "tools"] as const;
const MEASURE_ICONS = { search: Search, chart: BarChart3, spark: Sparkles, gauge: Gauge } as const;

type Props = { items: Portfolio[]; page: PortfolioPage | null; lang: string };

export default function PortfolioList({ items, page, lang }: Props) {
  const openLabel = page?.openCaseLabel || OPEN_FALLBACK[lang] || OPEN_FALLBACK.en;

  // Featured cases first (two large cards per row), then the rest by date.
  const featured = items.filter((i) => i.featured);
  const rest = items.filter((i) => !i.featured);

  const seriesCount = items.reduce<Record<string, number>>((acc, i) => {
    if (i.series) acc[i.series] = (acc[i.series] ?? 0) + 1;
    return acc;
  }, {});
  const badge = (i: Portfolio) =>
    i.series && seriesCount[i.series] > 1 && page?.seriesLabel
      ? fill(page.seriesLabel, { total: seriesCount[i.series] })
      : undefined;

  const used = new Set(items.flatMap((i) => i.categories ?? []));
  const chips = [
    { key: "all", label: page?.filterLabels?.all || ALL_FALLBACK[lang] || ALL_FALLBACK.en },
    ...CHIP_ORDER.filter((k) => used.has(k) && page?.filterLabels?.[k]).map((k) => ({
      key: k,
      label: page!.filterLabels![k]!,
    })),
  ];

  return (
    <div className={styles.pf}>
      <section className={`container ${styles.hero} ${styles.enter}`}>
        {page?.eyebrow && <p className={styles.eyebrow}>{page.eyebrow}</p>}
        <h1>{page?.h1 || H1_FALLBACK[lang] || H1_FALLBACK.en}</h1>
        {page?.lead && <p className={styles.lead}>{page.lead}</p>}
        {!!page?.facts?.length && (
          <ul className={styles.facts}>
            {page.facts.map((f) => (
              <li key={f._key}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={`container ${styles.section}`} id="work">
        {page?.gridTitle && <h2 className={styles.h2}>{page.gridTitle}</h2>}
        <PortfolioFilter chips={chips}>
          {[...featured, ...rest].map((item) => (
            <PortfolioCard
              key={item._id}
              item={item}
              lang={lang}
              openLabel={openLabel}
              seriesBadge={badge(item)}
              feature={Boolean(item.featured)}
            />
          ))}
        </PortfolioFilter>
      </section>

      {!!page?.measureItems?.length && (
        <section className={`${styles.section} ${styles.measure}`}>
          <div className="container">
            {page.measureTitle && <h2 className={styles.h2}>{page.measureTitle}</h2>}
            {page.measureLead && <p className={styles.sub}>{page.measureLead}</p>}
            <ul className={styles.mgrid}>
              {page.measureItems.map((m, i) => {
                const Ico = MEASURE_ICONS[(m.icon ?? "search") as keyof typeof MEASURE_ICONS] ?? Search;
                return (
                  <li key={m._key} className={styles.m}>
                    <FadeInOnScroll index={i}>
                      <span className={styles.mIco}>
                        <Ico size={22} aria-hidden="true" />
                      </span>
                      <h3>{m.title}</h3>
                      <p>{m.text}</p>
                    </FadeInOnScroll>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {!!page?.faq?.length && (
        <section className={`container ${styles.section}`}>
          {page.faqTitle && <h2 className={styles.h2}>{page.faqTitle}</h2>}
          <div className={styles.qs}>
            {page.faq.map((q, i) => (
              <details key={q._key} className={styles.q} open={i === 0}>
                <summary>
                  <h3>{q.question}</h3>
                  <span className={styles.qMark} aria-hidden="true" />
                </summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
