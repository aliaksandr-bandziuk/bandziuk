import { assertLocale } from "@/lib/assertLocale";
import Footer from "@/app/components/layout/Footer/Footer";
import { BASE_URL } from "@/utils/hreflang";
import Header from "@/app/components/layout/Header/Header";
import PortfolioList from "@/app/components/portfolio/PortfolioList";
import { casePath, caseSlug } from "@/app/components/portfolio/labels";
import { WEBSITE_ID } from "@/lib/schema/identity";
import ModalFull from "@/app/components/modals/ModalFull/ModalFull";
import { i18n } from "@/i18n.config";
import {
  getPortfolioPageByLang,
  getFormStandardDocumentByLang,
  getPortfolioItemsByLang,
} from "@/sanity/sanity.utils";
import { FormStandardDocument } from "@/types/formStandardDocument";
import { Translation } from "@/types/homepage";
import { Metadata } from "next";
import React from "react";

type Props = {
  params: Promise<{ lang: string }>;
};

// Without this the portfolio index renders on every request and is never cached.
export function generateStaticParams() {
  return i18n.languages.map((l) => ({ lang: l.id }));
}

// Dynamic metadata for SEO
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;

  assertLocale(params.lang);
  const data = await getPortfolioPageByLang(params.lang);

  const langPrefix = params.lang === "en" ? "" : `/${params.lang}`;
  const pathname = "/portfolio";
  const canonicalPath = `${langPrefix}${pathname}`;

  return {
    title: data?.metaTitle,
    description: data?.metaDescription,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `${BASE_URL}/portfolio`,
        pl: `${BASE_URL}/pl/portfolio`,
        ru: `${BASE_URL}/ru/portfolio`,
        "x-default": `${BASE_URL}/portfolio`,
      },
    },
    openGraph: {
      title: data?.metaTitle,
      description: data?.metaDescription,
      url: canonicalPath,
    },
    twitter: {
      title: data?.metaTitle,
      description: data?.metaDescription,
    },
  };
}

const PortfolioAll = async (props: Props) => {
  const params = await props.params;

  assertLocale(params.lang);
  const [totalProjects, portfolioPage, formDocument] = await Promise.all([
    getPortfolioItemsByLang(params.lang),
    getPortfolioPageByLang(params.lang),
    getFormStandardDocumentByLang(params.lang) as Promise<FormStandardDocument>,
  ]);

  // CollectionPage with the cases as an ItemList, the breadcrumb, and the FAQ
  // shown on the page. Site identity (Person, Organization, WebSite) comes
  // from the layout graph.
  const prefix = params.lang === "en" ? "" : `/${params.lang}`;
  const listUrl = `${BASE_URL}${prefix}/portfolio`;
  const homeLabel = portfolioPage?.caseLabels?.crumbHome || (params.lang === "pl" ? "Strona główna" : params.lang === "ru" ? "Главная" : "Home");
  const listLabel = portfolioPage?.caseLabels?.crumbPortfolio || (params.lang === "ru" ? "Портфолио" : "Portfolio");
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${listUrl}#webpage`,
      url: listUrl,
      name: portfolioPage?.metaTitle,
      description: portfolioPage?.metaDescription,
      inLanguage: params.lang,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: totalProjects.length,
        itemListElement: totalProjects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${BASE_URL}${casePath(params.lang, caseSlug(p.slug, params.lang, p.language))}`,
          name: p.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: homeLabel, item: `${BASE_URL}${prefix || "/"}` },
        { "@type": "ListItem", position: 2, name: listLabel, item: listUrl },
      ],
    },
  ];
  if (portfolioPage?.faq?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: portfolioPage.faq.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    });
  }

  const portfolioPageTranslationSlugs: {
    [key: string]: { current: string };
  }[] = portfolioPage?._translations.map((item) => {
    const newItem: { [key: string]: { current: string } } = {};

    for (const key in item.slug) {
      if (key !== "_type") {
        newItem[key] = { current: item.slug[key].current };
      }
    }
    return newItem;
  });

  const translations = i18n.languages.reduce<Translation[]>((acc, lang) => {
    const translationSlug = portfolioPageTranslationSlugs
      ?.reduce(
        (acc: string[], slug: { [key: string]: { current: string } }) => {
          const current = slug[lang.id]?.current;
          if (current) {
            acc.push(current);
          }
          return acc;
        },
        [],
      )
      .join(" ");

    return translationSlug
      ? [
          ...acc,
          {
            language: lang.id,
            path: `/${lang.id}/${translationSlug}`,
          },
        ]
      : acc;
  }, []);

  return (
    <>
      <Header params={params} translations={translations} />
      <main>
        <PortfolioList items={totalProjects} page={portfolioPage} lang={params.lang} />
      </main>
      <Footer params={params} formDocument={formDocument} />
      <ModalFull lang={params.lang} formDocument={formDocument} />
      {/* Plain <script>: next/script defers JSON-LD past hydration. */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
};

export default PortfolioAll;
