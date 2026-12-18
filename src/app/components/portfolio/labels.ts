import type { PortfolioCaseLabels, PortfolioPage } from "@/types/portfolioPage";

/**
 * Defaults for the portfolio UI strings. The live values come from the
 * portfolioPage document of each language (caseLabels, filterLabels, …); these
 * only fill a field that is still empty there, so a page never shows a blank.
 */
type Required<T> = { [K in keyof T]-?: NonNullable<T[K]> };
export type CaseLabels = Required<Omit<PortfolioCaseLabels, "fallbackTitles">> & {
  fallbackTitles: Required<NonNullable<PortfolioCaseLabels["fallbackTitles"]>>;
};

const CASE_DEFAULTS: Record<string, CaseLabels> = {
  en: {
    crumbHome: "Home",
    crumbPortfolio: "Portfolio",
    client: "Client",
    industry: "Industry",
    services: "Services",
    website: "Website",
    cta: "Discuss a similar project",
    brief: "The project in brief",
    stage: "Stage {n} of {total}",
    nextStage: "Next project for the same client",
    prevStage: "Previous project for the same client",
    relatedServices: "Related services",
    similarTitle: "Similar website and SEO case studies",
    asideTitle: "Want a similar result for your website?",
    asideText:
      "Tell me about your site and your goals, and I will say what I would do first and what it would cost.",
    fallbackTitles: {
      problem: "Problem",
      goal: "Goal",
      results: "Results",
      work: "Work done",
      screens: "Screens of the project",
      tech: "Technologies used",
    },
  },
  pl: {
    crumbHome: "Strona główna",
    crumbPortfolio: "Portfolio",
    client: "Klient",
    industry: "Branża",
    services: "Usługi",
    website: "Strona",
    cta: "Porozmawiajmy o podobnym projekcie",
    brief: "Projekt w skrócie",
    stage: "Etap {n} z {total}",
    nextStage: "Kolejny projekt dla tego samego klienta",
    prevStage: "Poprzedni projekt dla tego samego klienta",
    relatedServices: "Powiązane usługi",
    similarTitle: "Podobne realizacje stron i case study SEO",
    asideTitle: "Chcesz podobny efekt na swojej stronie?",
    asideText:
      "Opisz swoją stronę i cele, a powiem, od czego bym zaczął i ile by to kosztowało.",
    fallbackTitles: {
      problem: "Problem",
      goal: "Cel",
      results: "Wyniki",
      work: "Wykonane prace",
      screens: "Zrzuty ekranu projektu",
      tech: "Użyte technologie",
    },
  },
  ru: {
    crumbHome: "Главная",
    crumbPortfolio: "Портфолио",
    client: "Клиент",
    industry: "Отрасль",
    services: "Услуги",
    website: "Сайт",
    cta: "Обсудить похожий проект",
    brief: "Суть проекта",
    stage: "Этап {n} из {total}",
    nextStage: "Следующий проект для того же клиента",
    prevStage: "Предыдущий проект для того же клиента",
    relatedServices: "Связанные услуги",
    similarTitle: "Похожие кейсы по созданию и продвижению сайтов",
    asideTitle: "Хотите похожий результат для своего сайта?",
    asideText:
      "Расскажите о сайте и целях, и я скажу, с чего бы начал и сколько это будет стоить.",
    fallbackTitles: {
      problem: "Проблема",
      goal: "Задача",
      results: "Результаты",
      work: "Работы",
      screens: "Скриншоты проекта",
      tech: "Технологии",
    },
  },
};

export function caseLabels(lang: string, page?: PortfolioPage | null): CaseLabels {
  const d = CASE_DEFAULTS[lang] ?? CASE_DEFAULTS.en;
  const s = page?.caseLabels ?? {};
  const pick = <K extends keyof Omit<CaseLabels, "fallbackTitles">>(k: K) =>
    ((s[k] as string | undefined)?.trim() || d[k]) as CaseLabels[K];
  const f = s.fallbackTitles ?? {};
  return {
    crumbHome: pick("crumbHome"),
    crumbPortfolio: pick("crumbPortfolio"),
    client: pick("client"),
    industry: pick("industry"),
    services: pick("services"),
    website: pick("website"),
    cta: pick("cta"),
    brief: pick("brief"),
    stage: pick("stage"),
    nextStage: pick("nextStage"),
    prevStage: pick("prevStage"),
    relatedServices: pick("relatedServices"),
    similarTitle: pick("similarTitle"),
    asideTitle: pick("asideTitle"),
    asideText: pick("asideText"),
    fallbackTitles: {
      problem: f.problem?.trim() || d.fallbackTitles.problem,
      goal: f.goal?.trim() || d.fallbackTitles.goal,
      results: f.results?.trim() || d.fallbackTitles.results,
      work: f.work?.trim() || d.fallbackTitles.work,
      screens: f.screens?.trim() || d.fallbackTitles.screens,
      tech: f.tech?.trim() || d.fallbackTitles.tech,
    },
  };
}

/** /portfolio/<slug> for EN, /<lang>/portfolio/<slug> otherwise. */
export function casePath(lang: string, slug: string) {
  return `${lang === "en" ? "" : `/${lang}`}/portfolio/${slug}`;
}

/** A case slug in the page language, falling back to the document's own one. */
export function caseSlug(
  slug: { [lang: string]: { current: string } } | undefined,
  lang: string,
  docLang?: string,
) {
  return (
    slug?.[lang]?.current ??
    (docLang ? slug?.[docLang]?.current : undefined) ??
    Object.values(slug ?? {}).find((v) => v && typeof v === "object" && "current" in v)?.current ??
    ""
  );
}

/** Path of a landing/service page from its slug chain (up to three parents). */
export function pagePath(
  lang: string,
  p: { slug?: string; parentSlug?: string; grandparentSlug?: string; greatGrandparentSlug?: string },
) {
  const segs = [p.greatGrandparentSlug, p.grandparentSlug, p.parentSlug, p.slug].filter(Boolean);
  if (!p.slug) return null;
  return `${lang === "en" ? "" : `/${lang}`}/${segs.join("/")}`;
}

export const fill = (tpl: string, vars: Record<string, string | number>) =>
  tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
