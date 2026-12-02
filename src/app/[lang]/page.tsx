import { assertLocale } from "@/lib/assertLocale";
import { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/utils/hreflang";
import {
  getFeaturedPricingByLang,
  getFormStandardDocumentByLang,
  getHomePageByLang,
} from "../../sanity/sanity.utils";
import { i18n } from "@/i18n.config";
import { Translation } from "@/types/homepage";
import Footer from "../components/layout/Footer/Footer";
import HeaderWrapper from "../components/wrappers/HeaderWrapper/HeaderWrapper";
import { FormStandardDocument } from "@/types/formStandardDocument";
import ModalFull from "../components/modals/ModalFull/ModalFull";
import Header from "../components/layout/Header/Header";
import Reviews from "../components/sections/Reviews/Reviews";
import HomeMotion from "../components/home/HomeMotion";
import HomeHero from "../components/home/HomeHero";
import HomeMarquee from "../components/home/HomeMarquee";
import HomeResults from "../components/home/HomeResults";
import HomeServices from "../components/home/HomeServices";
import HomeProblems from "../components/home/HomeProblems";
import HomeDesign from "../components/home/HomeDesign";
import HomeCase from "../components/home/HomeCase";
import HomeAbout from "../components/home/HomeAbout";
import HomeCompare from "../components/home/HomeCompare";
import HomeProcess from "../components/home/HomeProcess";
import HomeFaq from "../components/home/HomeFaq";
import HomePrices from "../components/home/HomePrices";
import homeStyles from "../components/home/Home.module.scss";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

// Without this the homepage renders on every request and is never cached.
export function generateStaticParams() {
  return i18n.languages.map((l) => ({ lang: l.id }));
}

// Dynamic metadata for SEO
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;

  assertLocale(params.lang);
  const homePage = await getHomePageByLang(params.lang);
  const canonicalPath = params.lang === "en" ? "/" : `/${params.lang}`;

  return {
    title: homePage?.seo?.metaTitle,
    description: homePage?.seo?.metaDescription,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `${BASE_URL}/`,
        pl: `${BASE_URL}/pl`,
        ru: `${BASE_URL}/ru`,
        "x-default": `${BASE_URL}/`,
      },
    },
    openGraph: {
      title: homePage?.seo?.metaTitle,
      description: homePage?.seo?.metaDescription,
      url: canonicalPath,
    },
    twitter: {
      title: homePage?.seo?.metaTitle,
      description: homePage?.seo?.metaDescription,
    },
  };
}

export default async function Home(props: Props) {
  const params = await props.params;

  assertLocale(params.lang);
  const homePage = await getHomePageByLang(params.lang);

  const formDocument: FormStandardDocument =
    await getFormStandardDocumentByLang(params.lang);

  const featuredPricing = await getFeaturedPricingByLang(params.lang);

  // console.log("homePage", homePage);
  // console.log("formDocument", formDocument);

  const homePageTranslationSlugs: { [key: string]: { current: string } }[] =
    homePage?._translations.map((item) => {
      const newItem: { [key: string]: { current: string } } = {};

      for (const key in item.slug) {
        if (key !== "_type") {
          newItem[key] = { current: item.slug[key].current };
        }
      }
      return newItem;
    });

  const translations = i18n.languages.reduce<Translation[]>((acc, lang) => {
    const translationSlug = homePageTranslationSlugs
      ?.reduce(
        (acc: string[], slug: { [key: string]: { current: string } }) => {
          const current = slug[lang.id]?.current;
          if (current) {
            acc.push(current);
          }
          return acc;
        },
        []
      )
      .join(" ");

    return translationSlug
      ? [
          ...acc,
          {
            language: lang.id,
            path: `/${lang.id}`,
          },
        ]
      : acc;
  }, []);

  return (
    <>
      <Header params={params} translations={translations} />
      {/* All sections render on the server; HomeMotion is the <main> and
          only adds the scroll and pointer effects to their markup. */}
      <HomeMotion className={homeStyles.home}>
        <HomeHero hero={homePage?.heroSection} seo={homePage?.seo} />
        <HomeMarquee
          label={homePage?.servicesSection?.assistantsLabel}
          items={homePage?.servicesSection?.assistants}
        />
        <HomeResults section={homePage?.proofSection} lang={params.lang} />
        <HomeServices section={homePage?.servicesSection} />
        <HomeProblems section={homePage?.problemsSection} lang={params.lang} />
        <HomeDesign section={homePage?.designSection} />
        <HomeCase section={homePage?.caseSection} />
        <HomeAbout section={homePage?.aboutSection} />
        <HomeCompare section={homePage?.compareSection} />
        <HomeProcess section={homePage?.processSection} />
        {homePage?.reviewsSection && <Reviews reviews={homePage.reviewsSection} lang={params.lang} />}
        <HomeFaq section={homePage?.faqSection} />
        {/* Directly before the footer's contact form: prices, then the form. */}
        <HomePrices
          section={homePage?.pricingSection}
          pricing={featuredPricing}
          lang={params.lang}
        />
      </HomeMotion>
      <Footer params={params} formDocument={formDocument} />
      <ModalFull lang={params.lang} formDocument={formDocument} />
    </>
  );
}
