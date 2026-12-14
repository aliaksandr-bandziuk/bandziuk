// app/[lang]/[[...slug]]/page.tsx
import { assertLocale } from "@/lib/assertLocale";
import React from "react";
import groq from "groq";
import styles from "./page.module.scss";
import { notFound, permanentRedirect } from "next/navigation";
import { pageTag } from "@/sanity/cacheTags";
import { client } from "@/sanity/sanity.client";
import { i18n } from "@/i18n.config";
import {
  getFormStandardDocumentByLang,
  getSinglePageByLang,
  getAllPathsForLang,
  getPathForSlug,
  getPageTitlesByLang,
} from "@/sanity/sanity.utils";
import { BASE_URL, localePrefix, findAltSlug, buildLanguageAlternates } from "@/utils/hreflang";
import {
  AccordionBlock,
  TextContent,
  ContactMethodsBlock,
  TeamBlock,
  LocationBlock,
  ImageFullBlock,
  DoubleTextBlock,
  ButtonBlock,
  ImageBulletsBlock,
  ReviewsFullBlock,
  PortfolioBlock,
  FaqBlock,
  FormMinimalBlock,
  WorkProcessBlock,
  BulletsBlock,
  TableBlock,
  ServiceFeaturesBlock,
  GridBlock,
  PricePickerBlock as PricePickerBlockType,
  AnimationBulletsBlock,
  FormFullBlock,
  StepsBlock,
  RelatedServicesBlock,
  LandingCtaBlock as LandingCtaBlockType,
} from "@/types/blog";
import { FormStandardDocument } from "@/types/formStandardDocument";
import {
  BenefitsBlock as BenefitsBlockType,
  FaqSection,
  Translation,
} from "@/types/homepage";
import { Singlepage } from "@/types/singlepage";
import { Metadata } from "next";
import { devFixtureParams, devFixturePath, getDevFixturePage } from "@/dev-fixtures/registry";
import TextContentComponent from "@/app/components/blocks/TextContentComponent/TextContentComponent";
import { StructuredData } from "@/app/components/seo/StructuredData/StructuredData";
import AccordionContainer from "@/app/components/shared/AccordionContainer/AccordionContainer";
import Header from "@/app/components/layout/Header/Header";
import Footer from "@/app/components/layout/Footer/Footer";
import ModalFull from "@/app/components/modals/ModalFull/ModalFull";
import PropertyIntro from "@/app/components/blocks/PropertyIntro/PropertyIntro";
import TableBlockComponent from "@/app/components/blocks/TableBlockComponent/TableBlockComponent";
import ServiceFeaturesBlockComponent from "@/app/components/blocks/ServiceFeaturesBlockComponent/ServiceFeaturesBlockComponent";
import ImageFullBlockComponent from "@/app/components/blocks/ImageFullBlockComponent/ImageFullBlockComponent";
import FaqHomepage from "@/app/components/sections/FaqHomepage/FaqHomepage";
import ServiceList from "@/app/components/sections/ServiceList/ServiceList";
import DoubleTextBlockComponent from "@/app/components/blocks/DoubleTextBlockComponent/DoubleTextBlockComponent";
import GridBlockComponent from "@/app/components/blocks/GridBlockComponent/GridBlockComponent";
import PricePickerBlock from "@/app/components/blocks/PricePickerBlock/PricePickerBlock";
import AnimationBulletsBlockComponent from "@/app/components/blocks/AnimationBulletsBlock/AnimationBulletsBlock";
import WorkProcessBlockComponent from "@/app/components/blocks/WorkProcessBlockComponent/WorkProcessBlockComponent";
import PortfolioBlockComponent from "@/app/components/blocks/PortfolioBlockComponent/PortfolioBlockComponent";
import FormBlockOnView from "@/app/components/blocks/FormBlockOnView/FormBlockOnView";
import ContactMethodsBlockComponent from "@/app/components/blocks/ContactMethodsBlockComponent/ContactMethodsBlockComponent";
import LocationBlockComponent from "@/app/components/blocks/LocationBlockComponent/LocationBlockComponent";
import BenefitsBlock from "@/app/components/blocks/BenefitsBlock/BenefitsBlock";
import LandingCtaBlock from "@/app/components/blocks/LandingCtaBlock/LandingCtaBlock";
import StepsBlockComponent from "@/app/components/blocks/StepsBlockComponent/StepsBlockComponent";
import RelatedServicesBlockComponent from "@/app/components/blocks/RelatedServicesBlockComponent/RelatedServicesBlockComponent";
import ReviewsFullBlockComponent from "@/app/components/blocks/ReviewsFullBlockComponent/ReviewsFullBlockComponent";
import FloatingWhatsAppButton from "@/app/components/ui/FloatingWhatsAppButton/FloatingWhatsAppButton";
import StickyCtaBar from "@/app/components/ui/StickyCtaBar/StickyCtaBar";
import OfferListBlock from "@/app/components/blocks/OfferListBlock/OfferListBlock";
import PortfolioPickBlock from "@/app/components/blocks/PortfolioPickBlock/PortfolioPickBlock";
import QuoteFormBlock from "@/app/components/blocks/QuoteFormBlock/QuoteFormBlock";
import GuideTextContent from "@/app/components/blocks/GuideTextContent/GuideTextContent";
import ChaptersTextContent from "@/app/components/blocks/ChaptersTextContent/ChaptersTextContent";
import LandingHero from "@/app/components/blocks/LandingHero/LandingHero";
import LandingGlance, { type LandingAuthor, type LandingPrice } from "@/app/components/landing/LandingGlance";
import LandingGuide from "@/app/components/landing/LandingGuide";
import LandingFaq from "@/app/components/landing/LandingFaq";
import LandingRelated, { type RelatedLink } from "@/app/components/landing/LandingRelated";
import AboutHero from "@/app/components/about/AboutHero";
import AboutTimeline from "@/app/components/about/AboutTimeline";
import AboutWork from "@/app/components/about/AboutWork";
import AboutFacts from "@/app/components/about/AboutFacts";
import type { TimelineBlock, AboutWorkBlock, AboutFactsBlock, PriceListBlock, PriceAnswersBlock, PriceTermsBlock, PriceFitBlock } from "@/types/blog";
import type { WorkHoursBlock, ContactStepsBlock, ContactBriefBlock, ContactTermsBlock, QuoteFormBlock as QuoteFormBlockType } from "@/types/blog";
import PricingHero from "@/app/components/pricing/PricingHero";
import { PriceList, PriceAnswers, PriceTerms, PriceFit, FaqOpen } from "@/app/components/pricing/PriceBlocks";
import ContactsHero from "@/app/components/contacts/ContactsHero";
import { WorkHours, ContactSteps, ContactBrief, ContactTerms, FaqSide } from "@/app/components/contacts/ContactBlocks";

type Props = {
  params: Promise<{
    lang: string;
    slug: string[];
  }>;
};

export const dynamicParams = false;
// Must be a literal (Next reads it statically). Keep equal to
// SANITY_REVALIDATE_SECONDS; publishes refresh pages through revalidateTag.
export const revalidate = 2592000;

/**
 * Собираем все combinations [lang, slug[]] для SSG
 */
export async function generateStaticParams(): Promise<{ lang: string; slug: string[] }[]> {
  const langs = i18n.languages.map((l) => l.id);
  const paths: { lang: string; slug: string[] }[] = [];

  for (const lang of langs) {
    // получаем у каждого документа current и parent
    const items: { current: string; parent?: string }[] = await client.fetch(
      groq`*[_type=='singlepage' && language==$lang]{
        "current": slug[$lang].current,
        "parent": parentPage->slug[$lang].current
      }`,
      { lang },
      // no-store on purpose. Every other query is cached for a day, but this
      // one decides which addresses the build creates at all, and Vercel keeps
      // the Next data cache between builds: on 07.11.2026 fifteen new pages
      // stayed 404 through two deploys because every build re-read the page
      // list the first build of that day had cached. With dynamicParams = false
      // a missing address is a 404 for a day, so this list is always fetched.
      { cache: "no-store" },
    );

    // строим вложенные массивы slug
    const map: Record<string, string[]> = {};
    items.forEach(({ current, parent }) => {
      if (!parent) map[current] = [current];
    });
    let added = true;
    while (added) {
      added = false;
      items.forEach(({ current, parent }) => {
        if (parent && map[parent] && !map[current]) {
          map[current] = [...map[parent], current];
          added = true;
        }
      });
    }

    // теперь пушим только:
    // • root-страницы (parent undefined) — slugArr.length === 1
    // • реальные дочерние (slugArr.length > 1)
    Object.values(map).forEach((slugArr) => {
      const last = slugArr[slugArr.length - 1];
      const hadParent = items.find((i) => i.current === last)?.parent;
      if (!hadParent || slugArr.length > 1) {
        paths.push({ lang, slug: slugArr });
      }
    });
  }

  // dev only: written-but-unpublished landing pages (src/dev-fixtures)
  for (const p of devFixtureParams()) {
    if (!paths.some((q) => q.lang === p.lang && q.slug.join("/") === p.slug.join("/"))) paths.push(p);
  }

  return paths;
}

/**
 * The page and its real ancestor path. On `npm run dev` a page that is not in
 * Sanity yet falls back to its fixture (src/dev-fixtures/registry.ts); in
 * production that fallback always returns null.
 */
async function loadPage(
  lang: string,
  current: string,
): Promise<{ page: Singlepage | null; realPath: string[] | null }> {
  const page = (await getSinglePageByLang(lang, current)) as Singlepage | null;
  if (page) return { page, realPath: await getPathForSlug(lang, current) };
  const fixture = (await getDevFixturePage(lang, current)) as unknown as Singlepage | null;
  return { page: fixture, realPath: fixture ? devFixturePath(lang, current) : null };
}

/**
 * Динамическая SEO-мета
 */
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;

  assertLocale(params.lang);
  const { lang, slug = [] } = params;
  const current = slug[slug.length - 1] || "";
  const { page, realPath: loadedPath } = await loadPage(lang, current);

  // Canonical must describe the page's REAL path, never the requested one.
  // This route resolves a page by its LAST slug segment, so /anything/<slug>
  // also reaches it; echoing the request back as canonical would turn every
  // such URL into a self-canonical duplicate of the same page.
  // Status and redirects must be decided HERE, not in the component below:
  // loading.tsx puts a Suspense boundary above the page, so the response is
  // already streaming with status 200 by the time the component runs — a
  // notFound() down there renders 404 content under a 200 header.
  const realPath = page ? loadedPath : null;

  if (!page || !realPath) {
    notFound();
  }

  // A mismatched path is NOT redirected from here on purpose. generateMetadata
  // runs while the response already streams, so a redirect thrown here cannot
  // set a status — and throwing would also drop the canonical. Point the
  // canonical at the real path instead: that consolidates duplicates whatever
  // the status ends up being. The component below still redirects when routing
  // lets it.
  const pathname = `/${realPath.join("/")}`;
  const canonicalPath = pathname
    ? `${localePrefix(lang)}${pathname}`
    : localePrefix(lang) || "/";

  // Build hreflang alternates — only emit locales whose translation exists.
  // Singlepage slugs may be nested (e.g. /services/web-dev), so we resolve
  // the full path via getAllPathsForLang, same as the LocaleSwitcher.
  const altEntries: Record<string, string> = {
    [lang]: `${BASE_URL}${localePrefix(lang)}${pathname || "/"}`,
  };

  const translations = page?._translations ?? [];
  for (const locale of ["en", "pl", "ru"]) {
    if (locale === lang) continue;
    const childSlug = findAltSlug(translations, locale);
    if (!childSlug) continue;
    const allPaths = await getAllPathsForLang(locale);
    const match = allPaths.find((arr) => arr[arr.length - 1] === childSlug);
    if (!match) continue;
    altEntries[locale] = `${BASE_URL}${localePrefix(locale)}/${match.join("/")}`;
  }

  return {
    title: page?.seo?.metaTitle,
    description: page?.seo?.metaDescription,
    // A hidden test page (singlepage.noIndex) opens by URL but is never indexed.
    ...((page as { noIndex?: boolean } | null)?.noIndex ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical: canonicalPath,
      languages: buildLanguageAlternates(altEntries),
    },
    openGraph: {
      title: page?.seo?.metaTitle,
      description: page?.seo?.metaDescription,
      url: canonicalPath,
    },
    twitter: {
      title: page?.seo?.metaTitle,
      description: page?.seo?.metaDescription,
    },
  };
}

const SinglePage = async (props: Props) => {
  const params = await props.params;

  assertLocale(params.lang);
  const { lang, slug } = params;
  const current = slug[slug.length - 1] || "";
  const { page, realPath: loadedPath } = await loadPage(lang, current);

  if (!page) {
    notFound();
  }

  // A page is looked up by its LAST slug segment, so every path ending in a
  // valid slug reaches this route — /foo/bar/<slug> included. Compare the
  // requested path with the page's real ancestor chain and send anything else
  // to the canonical URL with a permanent redirect; without this check each
  // variant renders the full page and declares itself canonical.
  const realPath = loadedPath;

  if (!realPath) {
    notFound();
  }

  if (realPath.join("/") !== slug.join("/")) {
    permanentRedirect(`${localePrefix(lang)}/${realPath.join("/")}`);
  }

  const parentSlug = page.parentPage?.slug[lang]?.current;
  const parentTitle = page.parentPage?.title;

  // Full ancestor-chain path of the CURRENT page (e.g. "services/locations"),
  // not just its own slug — needed as the prefix for any children it lists
  // (ServiceList, the servicesIndex JSON-LD ItemList) once it's nested itself.
  const fullPath = slug.join("/");

  const formDocument: FormStandardDocument =
    await getFormStandardDocumentByLang(lang);

  // Real page titles for intermediate breadcrumb segments, so a slug like
  // "uae" shows its actual Sanity title instead of a humanized guess ("Uae").
  const crumbTitles =
    slug.length > 1 ? await getPageTitlesByLang(lang) : undefined;

  const allBlocks = page.contentBlocks || [];

  // Industry landings (pageType "page" with the landing hero, 2026-11-29) get
  // their own composition: hero → short answer → package → portfolio → quote →
  // guide as a long read with a pinned price card → FAQ → related services.
  // Mockup: cro-proto/text7.html. Service pages and other pages are untouched.
  const landing = page.pageType === "page" && page.heroLayout === "landing";
  // The page about the person (2026-11-30): its own hero, and every section
  // below draws its own ground (timeline, work, facts, cases grid, FAQ).
  const about = page.heroLayout === "about";
  // The pricing page (2026-11-30): its own hero with the three main prices;
  // the picker and the pricing blocks draw their own grounds.
  const pricing = page.heroLayout === "pricing";
  // The contacts page (2026-12-01): its own hero with the contacts and the
  // first quote form; the hours dial, steps, brief, terms and FAQ draw their
  // own grounds.
  const contacts = page.heroLayout === "contacts";
  const contactsForm = contacts
    ? ((page.contentBlocks || []).find((b: any) => b._type === "quoteFormBlock") as QuoteFormBlockType | undefined)
    : undefined;
  const contactsHours = contacts
    ? ((page.contentBlocks || []).find((b: any) => b._type === "workHoursBlock") as WorkHoursBlock | undefined)
    : undefined;
  const h2Of = (b: any) =>
    (b?.content || []).filter((n: any) => n?._type === "block" && n.style === "h2").length;
  const guideBlock: any = landing
    ? (allBlocks.find((b: any) => b._type === "textContent" && b.layout === "guide") ??
      allBlocks
        .filter((b: any) => b._type === "textContent" && h2Of(b) >= 2)
        .sort((x: any, y: any) => h2Of(y) - h2Of(x))[0])
    : undefined;
  const guideContent: any[] = Array.isArray(guideBlock?.content) ? guideBlock.content : [];
  const firstH2At = guideContent.findIndex((n: any) => n?._type === "block" && n.style === "h2");
  const guideIntro = firstH2At > 0 ? guideContent.slice(0, firstH2At) : [];
  const guideRest = firstH2At > 0 ? guideContent.slice(firstH2At) : guideContent;
  // Website and design landings show the work right after the short answer:
  // people searching "cafe website design" judge by examples first, the price
  // is already on screen two. SEO landings keep the package first — their
  // portfolio shows sites, not rankings (owner, 2026-11-29).
  const seoLanding =
    landing && (page.heroVisual === "serp" || /seo|pozycjon|продвиж/i.test(`${page.title} ${fullPath}`));
  const landingBlocks: typeof allBlocks = (() => {
    if (!landing || seoLanding) return allBlocks;
    const pi = allBlocks.findIndex((b: any) => b._type === "portfolioPickBlock");
    const oi = allBlocks.findIndex((b: any) => b._type === "offerListBlock");
    if (pi < 0 || oi < 0 || pi < oi) return allBlocks;
    const out = allBlocks.filter((_, i) => i !== pi);
    out.splice(oi, 0, allBlocks[pi]);
    return out;
  })();
  const faqIndex = landingBlocks.findIndex((b: any) => b._type === "faqBlock");
  const landingPrices: LandingPrice[] =
    ((allBlocks.find((b: any) => b._type === "offerListBlock") as any)?.prices ?? []) as LandingPrice[];
  const landingAuthor: LandingAuthor = landing
    ? await client.fetch(
        groq`coalesce(*[_type == "author" && language == $lang][0], *[_type == "author"][0]){ name, role, photo }`,
        { lang },
      )
    : null;
  // Related services: the internal pages the landing's own text links to, in
  // the order they appear, up to four, with their title and a short line.
  let landingRelated: RelatedLink[] = [];
  if (landing) {
    const own = `/${lang === "en" ? "" : `${lang}/`}${fullPath}`;
    const hrefs: string[] = [];
    for (const b of allBlocks as any[]) {
      if (b._type !== "textContent") continue;
      for (const n of b.content || []) {
        for (const m of n?.markDefs || []) {
          const h = typeof m?.href === "string" ? m.href.split("#")[0].replace(/\/$/, "") : "";
          if (h.startsWith("/") && h !== own && !hrefs.includes(h)) hrefs.push(h);
        }
      }
    }
    const slugs = hrefs.map((h) => h.split("/").pop() as string).filter(Boolean);
    if (slugs.length) {
      const docs: { title?: string; slug?: string; excerpt?: string }[] = await client.fetch(
        groq`*[_type == "singlepage" && language == $lang && slug[$lang].current in $slugs && !(_id in path("drafts.**"))]{ title, "slug": slug[$lang].current, excerpt }`,
        { lang, slugs },
        // Tagged with every linked page, so editing one of them refreshes the
        // cards here too (see src/sanity/cacheTags.ts).
        { next: { tags: slugs.map((s) => pageTag(lang, s)) } },
      );
      // The card's line: the excerpt's first clause (up to a colon or a dash),
      // else its first sentence when short; never a cut-off with an ellipsis.
      const shortLine = (t?: string) => {
        const first = ((t || "").split(/(?<=[.!?])\s/)[0] || "").trim();
        const clause = first.split(/:\s|\s[—–]\s/)[0].replace(/[.!?]$/, "");
        if (clause.length <= 100) return clause;
        return first.length <= 110 ? first.replace(/[.!?]$/, "") : "";
      };
      landingRelated = hrefs
        .map((h): RelatedLink | null => {
          const d = docs.find((x) => x.slug === h.split("/").pop());
          return d?.title ? { href: h, title: d.title, text: shortLine(d.excerpt) } : null;
        })
        .filter((x): x is RelatedLink => x !== null)
        .slice(0, 4);
    }
  }
  const sdBlocks = allBlocks.filter(
    (
      b,
    ): b is
      | ContactMethodsBlock
      | TeamBlock
      | LocationBlock
      | ReviewsFullBlock =>
      [
        "contactMethodsBlock",
        "locationBlock",
        "teamBlock",
        "reviewsFullBlock",
      ].includes(b._type),
  );

  // Canonical URL for this page's own JSON-LD — must be the FULL ancestor
  // path (fullPath), not just this page's own slug segment. Using `current`
  // alone previously produced a wrong url on every nested page (e.g. a
  // 2-level service reporting itself at the site root).
  const url =
    lang === "en"
      ? `https://www.bandziuk.com/${fullPath}`
      : `https://www.bandziuk.com/${lang}/${fullPath}`;
  const structuredDataProps = {
    slug: current,
    lang,
    metaTitle: page.seo.metaTitle,
    metaDescription: page.seo.metaDescription,
    url,
    blocks: sdBlocks,
    pageType: page.pageType,
    pageTitle: page.title,
    excerpt: page.excerpt,
    servicesParentSlug: fullPath,
    services: page.childrenServices || [],
    areaServed: page.areaServed,
    offers: page.offers,
    contactChannels: contacts ? page.heroContacts?.items : undefined,
    workHours: contactsHours,
  };

  // Правильный маппинг переводов без ошибки TS
  const translations: Translation[] = [];
  for (const { id: code } of i18n.languages) {
    if (code === lang) continue; // пропускаем текущий язык

    // находим перевод слуга текущей страницы
    const childSlug = page._translations.find((t) => Boolean(t.slug[code]))
      ?.slug[code].current;
    if (!childSlug) continue;

    // получаем все пути для этого языка
    const allPaths = await getAllPathsForLang(code);
    // ищем путь, у которого последний сегмент === childSlug
    const match = allPaths.find((arr) => arr[arr.length - 1] === childSlug);
    if (!match) continue;

    translations.push({
      language: code,
      path: `/${code}/${match.join("/")}`,
    });
  }

  // Only the longest text on a service page (most H2s) can get the automatic
  // form band; ChaptersTextContent adds it only from six chapters up.
  const h2Count = (b: any) =>
    (b.content || []).filter((n: any) => n?._type === "block" && n.style === "h2").length;
  const firstChaptersKey = allBlocks
    .filter(
      (b: any) =>
        b._type === "textContent" &&
        (b.layout === "chapters" || (page.pageType === "service" && b.layout !== "default" && h2Count(b) >= 1)),
    )
    .sort((x: any, y: any) => h2Count(y) - h2Count(x))[0]?._key;

  const renderContentBlock = (block: any) => {
    switch (block._type) {
      case "textContent": {
        const text = block as TextContent;
        if (landing && guideBlock && block._key === guideBlock._key) {
          return <LandingGuide key={block._key} lang={lang} title={page.title} content={guideRest} prices={landingPrices} />;
        }
        // Other texts with headings on a landing read the same way, without
        // a second price card.
        if (landing && h2Of(block) >= 1) {
          return <LandingGuide key={block._key} lang={lang} title={page.title} content={text.content as any[]} prices={[]} withRail={false} />;
        }
        // Service pages (stage 2, 2026-11-28): every text with an H2 reads as
        // chapters — heading pinned on the left, text on the right, snippets
        // inside — unless the block is set to "default", so a page never mixes
        // the two heading styles. A text without H2 stays a plain block.
        // Other pages keep "guide" opt-in.
        const h2s = Array.isArray(text.content)
          ? text.content.filter((n: any) => n?._type === "block" && n.style === "h2").length
          : 0;
        const useChapters =
          text.layout === "chapters" ||
          (page.pageType === "service" && text.layout !== "default" && h2s >= 1);
        if (useChapters) {
          // The short form between chapters uses the quote card's form texts
          // when the page has one, otherwise the site's standard form texts.
          const quoteBlock = allBlocks.find((b: any) => b._type === "quoteFormBlock") as any;
          return (
            <ChaptersTextContent
              key={block._key}
              block={text}
              lang={lang}
              formTexts={quoteBlock?.form?.form ?? (formDocument as any)?.form ?? null}
              formNote={quoteBlock?.note}
              autoForm={block._key === firstChaptersKey}
            />
          );
        }
        const useGuide = text.layout === "guide";
        if (useGuide) {
          return <GuideTextContent key={block._key} block={text} lang={lang} />;
        }
        return <TextContentComponent key={block._key} block={text} />;
      }
      case "offerListBlock":
        return <OfferListBlock key={block._key} block={block} variant={landing ? "landing" : undefined} />;
      case "portfolioPickBlock":
        return <PortfolioPickBlock key={block._key} block={block} lang={lang} />;
      case "timelineBlock":
        return <AboutTimeline key={block._key} block={block as TimelineBlock} />;
      case "aboutWorkBlock":
        return <AboutWork key={block._key} block={block as AboutWorkBlock} />;
      case "aboutFactsBlock":
        return <AboutFacts key={block._key} block={block as AboutFactsBlock} />;
      case "priceListBlock":
        return <PriceList key={block._key} block={block as PriceListBlock} />;
      case "priceAnswersBlock":
        return <PriceAnswers key={block._key} block={block as PriceAnswersBlock} />;
      case "priceTermsBlock":
        return <PriceTerms key={block._key} block={block as PriceTermsBlock} />;
      case "priceFitBlock":
        return <PriceFit key={block._key} block={block as PriceFitBlock} />;
      case "workHoursBlock":
        return <WorkHours key={block._key} block={block as WorkHoursBlock} />;
      case "contactStepsBlock":
        return <ContactSteps key={block._key} block={block as ContactStepsBlock} />;
      case "contactBriefBlock":
        return <ContactBrief key={block._key} block={block as ContactBriefBlock} />;
      case "contactTermsBlock":
        return <ContactTerms key={block._key} block={block as ContactTermsBlock} />;
      case "pricePickerBlock":
        return <PricePickerBlock key={block._key} block={block as PricePickerBlockType} lang={lang} />;
      case "quoteFormBlock":
        return <QuoteFormBlock key={block._key} block={block} lang={lang} pageKey={page._id} />;
      case "serviceFeaturesBlock":
        return (
          <ServiceFeaturesBlockComponent
            key={block._key}
            block={block as ServiceFeaturesBlock}
          />
        );
      // case "accordionBlock":
      //   return (
      //     <AccordionContainer
      //       key={block._key}
      //       block={block as AccordionBlock}
      //     />
      //   );
      // case "contactFullBlock":
      //   return (
      //     <ContactFullBlockComponent
      //       key={block._key}
      //       block={block as ContactFullBlock}
      //       lang={lang}
      //     />
      //   );
      case "imageFullBlock":
        return (
          <ImageFullBlockComponent
            key={block._key}
            block={block as ImageFullBlock}
          />
        );
      case "doubleTextBlock":
        return (
          <DoubleTextBlockComponent
            key={block._key}
            block={block as DoubleTextBlock}
          />
        );
      case "gridBlock":
        return (
          <GridBlockComponent key={block._key} block={block as GridBlock} />
        );
      case "animationBulletsBlock":
        return (
          <AnimationBulletsBlockComponent
            key={block._key}
            block={block as AnimationBulletsBlock}
          />
        );
      case "portfolioBlock":
        return (
          <PortfolioBlockComponent
            key={block._key}
            block={block as PortfolioBlock}
            lang={lang}
          />
        );
      case "workProcessBlock":
        return (
          <WorkProcessBlockComponent
            key={block._key}
            block={block as WorkProcessBlock}
            lang={lang}
          />
        );
      case "stepsBlock":
        return (
          <StepsBlockComponent
            key={block._key}
            block={block as StepsBlock}
          />
        );
      case "relatedServicesBlock":
        return (
          <RelatedServicesBlockComponent
            key={block._key}
            block={block as RelatedServicesBlock}
            lang={lang}
          />
        );
      case "reviewsFullBlock":
        return (
          <ReviewsFullBlockComponent
            key={block._key}
            block={block as ReviewsFullBlock}
            lang={lang}
          />
        );
      case "benefitsBlock":
        return (
          <BenefitsBlock
            key={block._key}
            benefitsBlock={block as BenefitsBlockType}
            lang={lang}
          />
        );
      case "landingCtaBlock":
        return (
          <LandingCtaBlock
            key={block._key}
            lang={lang}
            image={(block as LandingCtaBlockType).image}
          />
        );
      case "formMinimalBlock":
        return (
          <FormBlockOnView
            variant="minimal"
            key={(block as FormMinimalBlock)._key}
            title={(block as FormMinimalBlock).title}
            form={(block as FormMinimalBlock).form}
            lang={lang}
            offerButtonCustomText={(block as FormMinimalBlock).buttonText}
          />
        );
      case "locationBlock":
        return (
          <LocationBlockComponent
            key={block._key}
            block={block as LocationBlock}
            lang={lang}
          />
        );
      case "formFullBlock":
        return (
          <FormBlockOnView
            variant="full"
            key={(block as FormFullBlock)._key}
            title={(block as FormFullBlock).title}
            form={(block as FormFullBlock).form}
            lang={lang}
            offerButtonCustomText={(block as FormFullBlock).buttonText}
          />
        );
      // case "buttonBlock":
      //   return (
      //     <ButtonBlockComponent key={block._key} block={block as ButtonBlock} />
      //   );
      // case "imageBulletsBlock":
      //   return (
      //     <ImageBulletsBlockComponent
      //       key={block._key}
      //       block={block as ImageBulletsBlock}
      //     />
      //   );
      // внутри renderContentBlock
      case "faqBlock": {
        const fb = block as FaqBlock;
        if (fb.layout === "open") return <FaqOpen key={fb._key} block={fb} />;
        if (fb.layout === "side") return <FaqSide key={fb._key} block={fb} />;
        if (about) {
          return (
            <div key={fb._key} className={styles.sectionBanded}>
              <LandingFaq lang={lang} title={fb.title} faq={fb.faq} />
            </div>
          );
        }
        if (landing) {
          return (
            <React.Fragment key={fb._key}>
              <LandingFaq lang={lang} title={fb.title} faq={fb.faq} />
              <LandingRelated lang={lang} title={page.title} links={landingRelated} />
            </React.Fragment>
          );
        }

        // Собираем структуру, которую ждёт FaqHomepage
        const faqSection: FaqSection = {
          _key: fb._key,
          _type: "faqSection",
          title: fb.title ?? "",
          pretitle: fb.pretitle ?? "",
          subtitle: "",
          faq: fb.faq,
        };

        return (
          <FaqHomepage
            key={fb._key}
            faqSection={faqSection}
            noOuterMargin
            compact={fb.compact}
          />
        );
      }
      case "contactMethodsBlock":
        return (
          <ContactMethodsBlockComponent
            key={block._key}
            block={block as ContactMethodsBlock}
            lang={lang}
          />
        );
      case "tableBlock":
        return (
          <TableBlockComponent key={block._key} block={block as TableBlock} />
        );
      default:
        return <p key={block._key}>Unsupported block type</p>;
    }
  };

  // Wrapper-banded: the wrapper div itself turns bg-surface, so its own
  // padding-top remains the internal air. Self-banded: the block's own
  // component already draws a bg-surface card, so the wrapper's padding-top
  // (which would just be extra invisible bg-base space before that card)
  // gets zeroed for the first block instead.
  // gridBlock belongs here with the other card blocks: it was the only one
  // rendered on the page background, which left the question cards on the
  // pricing page sitting in a 3000px stretch of unbroken black.
  const WRAPPER_BANDED_TYPES = new Set(["tableBlock", "serviceFeaturesBlock", "offerListBlock", "gridBlock", "pricePickerBlock"]);
  const SELF_BANDED_TYPES = new Set([
    "landingCtaBlock",
    "formMinimalBlock",
    "formFullBlock",
  ]);
  const ABOUT_OWN_SECTION = new Set(["timelineBlock", "aboutWorkBlock", "aboutFactsBlock", "faqBlock"]);
  // Blocks that always draw their own section, and the picker on the pricing page.
  const PRICING_BLOCKS = new Set(["priceListBlock", "priceAnswersBlock", "priceTermsBlock", "priceFitBlock"]);
  const PRICING_OWN_SECTION = new Set(["pricePickerBlock"]);
  const CONTACTS_BLOCKS = new Set(["workHoursBlock", "contactStepsBlock", "contactBriefBlock", "contactTermsBlock"]);
  const isLandingHero = page.heroLayout === "landing";
  const hasHero = !isLandingHero && !about && !pricing && !contacts && Boolean(page.previewImage && page.allowIntroBlock);
  const firstBlockType = allBlocks[0]?._type;
  const firstBlockIsWrapperBanded =
    hasHero && !!firstBlockType && WRAPPER_BANDED_TYPES.has(firstBlockType);
  const firstBlockIsSelfBanded =
    hasHero && !!firstBlockType && SELF_BANDED_TYPES.has(firstBlockType);

  return (
    <>
      <Header params={params} translations={translations} />
      <StructuredData {...structuredDataProps} />
      <main className="singlepage" data-page-type={landing ? "landing" : about ? "about" : pricing ? "pricing" : contacts ? "contacts" : page.pageType}>
        {isLandingHero && (
          <LandingHero
            title={page.title}
            heading={page.heading}
            excerpt={page.excerpt}
            lang={lang}
            segments={params.slug}
            crumbTitles={crumbTitles}
            chips={page.heroChips}
            phonePoints={page.heroPhonePoints}
            visual={page.heroVisual}
            answer={page.heroAnswer}
            screen={page.heroScreen}
            site={page.heroSite}
            serp={page.heroSerp}
            photo={page.heroPhoto}
          />
        )}
        {pricing && (
          <PricingHero
            title={page.title}
            heading={page.heading}
            excerpt={page.excerpt}
            lang={lang}
            segments={params.slug}
            crumbTitles={crumbTitles}
            prices={page.heroPrices}
          />
        )}
        {contacts && (
          <ContactsHero
            title={page.title}
            heading={page.heading}
            excerpt={page.excerpt}
            lang={lang}
            segments={params.slug}
            crumbTitles={crumbTitles}
            contacts={page.heroContacts}
            hours={contactsHours}
            form={contactsForm}
          />
        )}
        {about && (
          <AboutHero
            title={page.title}
            heading={page.heading}
            excerpt={page.excerpt}
            lang={lang}
            segments={params.slug}
            crumbTitles={crumbTitles}
            chips={page.heroChips}
            photo={page.heroPhoto}
          />
        )}
        {landing && (
          <LandingGlance
            lang={lang}
            title={page.title}
            intro={guideIntro}
            prices={landingPrices}
            author={landingAuthor}
          />
        )}
        {hasHero && (
          <PropertyIntro
            title={page.title}
            heading={page.heading}
            previewImage={page.previewImage}
            excerpt={page.excerpt}
            lang={lang}
            segments={params.slug}
            crumbTitles={crumbTitles}
            collapseBottomGap={firstBlockIsWrapperBanded || firstBlockIsSelfBanded}
          />
        )}
        {page.pageType === "servicesIndex" && (
          <ServiceList
            services={page.childrenServices || []}
            lang={lang}
            parentSlug={fullPath}
            variant={page.parentPage ? "compact" : "default"}
          />
        )}
        {(landing ? landingBlocks : allBlocks).map((block, index) => {
          // "Proof" sections get a surface band so long pages read as
          // chapters — same treatment landingCtaBlock already has.
          // A block may override the band for its type. The default rhythm
          // comes from the type, but a long page sometimes needs a text block
          // on the surface or a card block on the page background so that two
          // neighbours do not merge into one stretch of the same colour.
          const banded = (block as { banded?: boolean }).banded;
          // Set on a block that continues the section above it rather than
          // starting a new one, so the two do not get a full section gap
          // between them.
          const tightTop = (block as { tightTop?: boolean }).tightTop === true;
          // Landings: the guide and the FAQ (with related services) draw their
          // own sections; the rest alternate grounds as in the mockup.
          // The closing «Order … what to send me» text after the FAQ is dropped
          // on landings: the site-wide contact section with its form follows.
          if (landing && index > faqIndex && faqIndex >= 0 && block._type === "textContent" && h2Of(block) <= 1) {
            return null;
          }
          const ownsSection =
            landing &&
            ((guideBlock && block._key === guideBlock._key) ||
              block._type === "faqBlock" ||
              (block._type === "textContent" && h2Of(block) >= 1));
          if (ownsSection) return renderContentBlock(block);
          const aboutOwn =
            about &&
            (ABOUT_OWN_SECTION.has(block._type) ||
              (block._type === "portfolioPickBlock" && (block as { layout?: string }).layout === "grid"));
          if (aboutOwn) return renderContentBlock(block);
          const pricingOwn =
            (pricing && PRICING_OWN_SECTION.has(block._type)) ||
            PRICING_BLOCKS.has(block._type) ||
            (block._type === "faqBlock" && (block as { layout?: string }).layout === "open");
          if (pricingOwn) return renderContentBlock(block);
          // Contacts: the first quote form sits in the hero.
          if (contacts && contactsForm && block._key === contactsForm._key) return null;
          if (CONTACTS_BLOCKS.has(block._type) || (block._type === "faqBlock" && (block as { layout?: string }).layout === "side")) {
            return renderContentBlock(block);
          }
          // Grounds alternate after the short answer (surface): portfolio or
          // package second on the page ground, then the other on the surface.
          const landingBand: Record<string, boolean> = seoLanding
            ? { offerListBlock: false, portfolioPickBlock: true, quoteFormBlock: false }
            : { portfolioPickBlock: false, offerListBlock: true, quoteFormBlock: false };
          const isBanded = landing && block._type in landingBand
            ? landingBand[block._type]
            : banded === undefined ? WRAPPER_BANDED_TYPES.has(block._type) : banded;
          const isSelfBanded = SELF_BANDED_TYPES.has(block._type);
          const isFirstSelfBanded =
            index === 0 && firstBlockIsSelfBanded && isSelfBanded;
          return (
            <div
              key={block._key}
              className={[
                styles.sectionRhythm,
                isBanded ? styles.sectionBanded : "",
                isFirstSelfBanded || tightTop ? styles.noPaddingTop : "",
                isSelfBanded && !isFirstSelfBanded ? styles.noPaddingY : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {renderContentBlock(block)}
            </div>
          );
        })}
      </main>
      <Footer
        params={params}
        formDocument={formDocument}
        hideContactBand={contacts || allBlocks.some((b) => b._type === "contactMethodsBlock")}
      />
      <ModalFull lang={lang} formDocument={formDocument} />
      {page.stickyCta ? <StickyCtaBar lang={lang} /> : <FloatingWhatsAppButton lang={lang} />}
    </>
  );
};

export default SinglePage;
