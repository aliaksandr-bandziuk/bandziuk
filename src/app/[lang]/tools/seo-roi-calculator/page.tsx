import { assertLocale } from "@/lib/assertLocale";
import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BASE_URL, buildLanguageAlternates, localePrefix } from "@/utils/hreflang";
import { i18n } from "@/i18n.config";
import { getFormStandardDocumentByLang } from "@/sanity/sanity.utils";
import { FormStandardDocument } from "@/types/formStandardDocument";
import { Translation } from "@/types/homepage";
import { personRef, SITE_URL } from "@/lib/schema/identity";
import Header from "@/app/components/layout/Header/Header";
import Footer from "@/app/components/layout/Footer/Footer";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs/Breadcrumbs";
import ModalFull from "@/app/components/modals/ModalFull/ModalFull";
import SeoRoiCalculator from "@/app/components/tools/SeoRoiCalculator/SeoRoiCalculator";
import type { RoiLang } from "@/app/components/tools/SeoRoiCalculator/copy";
import { ROI_PAGE_COPY } from "@/app/components/tools/SeoRoiCalculator/pageCopy";
import styles from "./page.module.scss";

type Props = { params: Promise<{ lang: string }> };

const SLUG = "seo-roi-calculator";
const PATH = `/tools/${SLUG}`;
const LANGS: RoiLang[] = ["en", "pl", "ru"];

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  assertLocale(params.lang);
  const lang = params.lang as RoiLang;
  const t = ROI_PAGE_COPY[lang];
  if (!t) return {};

  const canonical = `${localePrefix(lang)}${PATH}`;
  const languages = buildLanguageAlternates(
    Object.fromEntries(LANGS.map((l) => [l, `${BASE_URL}${localePrefix(l)}${PATH}`])),
  );

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical, languages },
    openGraph: { title: t.meta.title, description: t.meta.description, url: canonical },
    twitter: { title: t.meta.title, description: t.meta.description },
  };
}

export default async function SeoRoiCalculatorPage(props: Props) {
  const params = await props.params;
  assertLocale(params.lang);
  const lang = params.lang as RoiLang;
  const t = ROI_PAGE_COPY[lang];
  if (!t) notFound();

  const formDocument: FormStandardDocument = await getFormStandardDocumentByLang(lang);

  const translations: Translation[] = i18n.languages.map((l) => ({
    language: l.id,
    path: `/${l.id}${PATH}`,
  }));

  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t.title,
    description: t.meta.description,
    url: `${SITE_URL}${localePrefix(lang)}${PATH}`,
    inLanguage: lang,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    // Polish pages always price in złoty, even a price of zero (CLAUDE.md §14).
    offers: { "@type": "Offer", price: 0, priceCurrency: lang === "pl" ? "PLN" : "EUR" },
    provider: personRef(),
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };

  return (
    <>
      <Header params={params} translations={translations} />
      {/* Plain <script>, not next/script: see CLAUDE.md §4a. */}
      {[app, faq].map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <main className={styles.page} data-page-type="tool">
        <section className="container">
          <div className={styles.crumbs}>
            <Breadcrumbs lang={lang} segments={[SLUG]} currentTitle={t.crumb} />
          </div>
          <div className={styles.intro}>
            <h1 className={styles.title}>{t.title}</h1>
            <p className={styles.lead}>{t.lead}</p>
          </div>
          <SeoRoiCalculator lang={lang} />
        </section>

        <section className={`container ${styles.how}`}>
          <h2 className={styles.h2}>{t.how.title}</h2>
          <div>
            {t.how.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className={`container ${styles.faq}`}>
          <h2 className={styles.h2}>{t.faq.title}</h2>
          <ul className={styles.faqGrid}>
            {t.faq.items.map((it) => (
              <li key={it.question}>
                <h3>{it.question}</h3>
                <p>{it.answer}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer params={params} formDocument={formDocument} />
      <ModalFull lang={lang} formDocument={formDocument} />
    </>
  );
}
