import groq from "groq";
import { client } from "./sanity.client";
import {
  pageTag,
  blogTag,
  caseTag,
  homeTag,
  blogPageTag,
  portfolioPageTag,
  BLOG_LIST_TAG,
  PORTFOLIO_LIST_TAG,
  FEATURED_PRICING_TAG,
  pageTitlesTag,
} from "./cacheTags";
import { FeaturedPricing, Homepage } from "@/types/homepage";
import { Header } from "@/types/header";
import { FormStandardDocument } from "@/types/formStandardDocument";
import { Singlepage } from "@/types/singlepage";
import { SanityFile } from "@/types/sanityFile";
import { Blog } from "@/types/blog";
import { BlogPage } from "@/types/blogPage";
import { Portfolio, PortfolioCard } from "@/types/portfolio";
import { PortfolioPage } from "@/types/portfolioPage";

export async function getHeaderByLang(lang: string): Promise<Header> {
  const headerQuery = groq`*[_type == "header" && language == $lang][0] {
    _id,
    logo,
    logoMobile,
    navLinks,
    megaMenu,
    buttonLabel,
    phone,
    whatsappNumber,
  }`;

  const header = await client.fetch(headerQuery, { lang }, { next: { revalidate: 60 } });

  return header;
}

export async function getHomePageByLang(lang: string): Promise<Homepage> {
  const homepageQuery = groq`*[_type == 'homepage' && language == $lang][0] {
    _id,
    title,
    seo,
    homepageTitle,
    heroSection,
    proofSection{
      ...,
      results[]{ _key, metric, "case": case->{ title, "slug": slug[$lang].current, cardTags, previewImage, "industry": keyFeatures.industry } }
    },
    designSection,
    caseSection,
    compareSection,
    aboutSection,
    servicesSection,
    problemsSection,
    portfolioSection,
    processSection,
    reviewsSection,
    faqSection,
    pricingSection,
    contactsSection,
    language,
    slug,
    "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{
      slug,
    },
  }`;

  const homepage = await client.fetch(
    homepageQuery,
    { lang },
    {
      next: {
        tags: [homeTag(lang)],
      },
    }
  );

  return homepage;
}

/**
 * Offers ticked "Show on the homepage" on this language's pricing page, with
 * that page's path. The homepage pricing section renders these instead of
 * keeping its own copy of the numbers, so a price lives in one place.
 */
export async function getFeaturedPricingByLang(lang: string): Promise<FeaturedPricing | null> {
  const query = groq`*[_type == "singlepage" && language == $lang && count(offers[featured == true]) > 0][0]{
    "path": array::join(array::compact([
      parentPage->parentPage->slug[$lang].current,
      parentPage->slug[$lang].current,
      slug[$lang].current
    ]), "/"),
    "offers": offers[featured == true]{ _key, name, price, maxPrice, currency, unit }
  }`;

  return client.fetch(query, { lang }, { next: { tags: [FEATURED_PRICING_TAG] } });
}

/**
 * Every published blog post or portfolio case as `{ lang, slug }`, for
 * `generateStaticParams`. In Next.js 14 a page under the dynamic `[lang]`
 * segment without generateStaticParams is rendered on every request and never
 * cached, whatever its fetches say (2026-09-15, §13 in CLAUDE.md). New
 * documents published after a build still work: `dynamicParams` stays true,
 * and those pages are rendered once on first visit and then cached.
 */
export async function getStaticSlugParams(
  type: "blog" | "portfolio",
  langs: string[],
): Promise<{ lang: string; slug: string }[]> {
  const perLang = await Promise.all(
    langs.map(async (lang) => {
      const slugs: string[] = await client.fetch(
        groq`*[_type == $type && language == $lang && !(_id in path("drafts.**")) && defined(slug[$lang].current)].slug[$lang].current`,
        { type, lang },
        // no-store on purpose: this list decides which addresses the build
        // creates, and Vercel keeps the Next data cache between builds, so a
        // cached list means a new article stays 404 until the cache expires.
        // Same reason as generateStaticParams in app/[lang]/[...slug].
        { cache: "no-store" },
      );
      return slugs.map((slug) => ({ lang, slug }));
    }),
  );
  return perLang.flat();
}

export async function getFooterByLang(lang: string) {
  const footerQuery = groq`*[_type == "footer" && language == $lang][0] {
    _id,
    logo,
    aboutText,
    phone,
    whatsappNumber,
    ctaLabel,
    socialLinks,
    footerColumns,
    copyright,
    finalText,
    contactsSection,
  }`;

  const footer = await client.fetch(footerQuery, { lang }, { next: { revalidate: 60 } });

  return footer;
}

// Not per-language — a single shared fallback (e.g. LandingCtaBlock's default
// image) that used to be a hardcoded path in component code.
export async function getSiteDefaults() {
  const query = groq`*[_id == "site-defaults"][0] { landingCtaImage }`;
  return client.fetch(query, {}, { next: { revalidate: 60 } });
}

export type GoogleRating = { rating?: number; count?: number; url?: string };

// Not per-language: the Google Business Profile rating, shown in the footer
// and over the reviews slider on every language.
export async function getGoogleRating(): Promise<GoogleRating | null> {
  const query = groq`*[_id == "site-defaults"][0].googleRating`;
  return client.fetch(query, {}, { next: { revalidate: 60 } });
}

export async function getFormStandardDocumentByLang(
  lang: string
): Promise<FormStandardDocument> {
  const formStandardDocumentQuery = groq`*[_type == "formStandardDocument" && language == $lang][0] {
  _id,
  form,
  language
  }`;

  const formStandardDocument = await client.fetch(
    formStandardDocumentQuery,
    { lang },
    { next: { revalidate: 60 } }
  );

  return formStandardDocument;
}

export async function getLastFourPortfolioByLang(
  lang: string
): Promise<Portfolio[]> {
  const lastFourPortfolioQuery = groq`
    *[
      _type == "portfolio" &&
      language == $lang &&
      defined(previewImage)
    // The document's own publishedAt, not Sanity's _publishedAt: the latter is
    // only set by Studio's Publish button, is null on every API-created case,
    // and silently fell back to _id order.
    ] | order(publishedAt desc)[0...4]{
      _id,
      title,
      slug,
      previewImage,
      cardTags,
      keyFeatures{
        industry,
        services[]->{
          _id,
          title,
          slug
        }
      }
    }
  `;

  const portfolio = await client.fetch(
    lastFourPortfolioQuery,
    { lang },
    {
      next: { tags: [PORTFOLIO_LIST_TAG] },
    }
  );

  return portfolio;
}

export async function getAllPortfolioByLang(
  lang: string
): Promise<Portfolio[]> {
  const allPortfolioQuery = groq`
    *[
      _type == "portfolio" &&
      language == $lang &&
      defined(previewImage)
    ] {
      _id,
      title,
      slug,
      previewImage,
      keyFeatures{
        industry,
        services[]->{
          _id,
          title,
          slug
        }
      }
    }
  `;

  const portfolio = await client.fetch(
    allPortfolioQuery,
    { lang },
    {
      next: { tags: [PORTFOLIO_LIST_TAG] },
    }
  );

  return portfolio;
}

export async function getSinglePageByLang(
  lang: string,
  slug: string
): Promise<Singlepage | null> {
  const singlePageQuery = groq`
    *[
      _type == "singlepage" &&
      language == $lang &&
      slug[$lang].current == $slug
    ][0] {
      _id,
      title,
      heading,
      slug,
      seo,
      excerpt,
      previewImage,
      allowIntroBlock,
      stickyCta,
      heroLayout,
      heroChips,
      heroPrices,
      heroContacts,
      heroPhonePoints,
      heroVisual,
      heroAnswer,
      heroScreen,
      heroSite,
      heroSerp,
      _updatedAt,
      noIndex,
      heroPhoto,
      pageType,
      areaServed,
      offers,
      contentBlocks[] {
      _type == "textContent" => {
          _key,
          _type,
          layout,
          eyebrow,
          compact,
          banded,
          tightTop,
          backgroundColor,
          paddingVertical,
          paddingHorizontal,
          marginTop,
          marginBottom,
          textAlign,
          textColor,
          backgroundFull,
          content[] {
          ...,
            _type == "image" => {
              _key,
              _type,
              alt,
              asset->{
                _ref,
                url,
                metadata { dimensions { width, height } }
              }
            }
          }
        },
        _type == "serviceFeaturesBlock" => {
          _key,
          _type,
          title,
          features[] {
            _key,
            title,
            description,
            feature->{
              title,
              iconName,
              image{
                _type,      // сохранить тип
                asset,      // ВАЖНО: без "->", нужен asset._ref
                alt
              }
            }
          },
          marginTop,
          marginBottom
        },
        _type == "contactFullBlock" => {
          _key,
          _type,
          title,
          description,
          contacts,
          form->{
            _id,
            _type,
            language,
            form{ 
              inputName,
              inputPhone,
              inputCountry,
              inputEmail,
              inputMessage,
              buttonText,
              agreementText,
              agreementLinkLabel,
              agreementLinkDestination,
              validationNameRequired,
              validationPhoneRequired,
              validationCountryRequired,
              validationEmailRequired,
              validationEmailInvalid,
              validationMessageRequired,
              validationAgreementRequired,
              validationAgreementOneOf,
              successMessage,
              errorMessage
            }
          }
        },
        _type == "formMinimalBlock" => {
          _key,
          _type,
          title,
          buttonText,
          form->{
            _id,
            _type,
            language,
            form{
              inputName,
              inputPhone,
              inputCountry,
              inputEmail,
              inputMessage,
              buttonText,
              agreementText,
              agreementLinkLabel,
              agreementLinkDestination,
              validationNameRequired,
              validationPhoneRequired,
              validationCountryRequired,
              validationEmailRequired,
              validationEmailInvalid,
              validationMessageRequired,
              validationAgreementRequired,
              validationAgreementOneOf,
              successMessage,
              errorMessage
            }
          },
          marginTop,
          marginBottom
        },
        _type == "formFullBlock" => {
          _key,
          _type,
          title,
          buttonText,
          form->{
            _id,
            _type,
            language,
            form{
              inputName,
              inputPhone,
              inputCountry,
              inputEmail,
              inputMessage,
              buttonText,
              agreementText,
              agreementLinkLabel,
              agreementLinkDestination,
              validationNameRequired,
              validationPhoneRequired,
              validationCountryRequired,
              validationEmailRequired,
              validationEmailInvalid,
              validationMessageRequired,
              validationAgreementRequired,
              validationAgreementOneOf,
              successMessage,
              errorMessage
            }
          },
          marginTop,
          marginBottom
        },
        _type == "portfolioBlock" => {
          _key,
          _type,
          title,
          portfolioItems[]->{
            _id,
            title,
            excerpt,
            previewImage {
              asset->{
                _id,
                url,
                metadata { dimensions { width, height } }
              },
              alt
            },
            "slug": slug[$lang].current,
            keyFeatures
          },
          marginTop,
          marginBottom
        },
        _type == "portfolioPickBlock" => {
          _key,
          _type,
          eyebrow,
          title,
          subtitle,
          items[]->{
            _id,
            title,
            slug,
            language,
            previewImage,
            cardTags,
            keyFeatures{
              industry,
              services[]->{ _id, title, slug }
            }
          }
        },
        _type == "quoteFormBlock" => {
          _key,
          _type,
          // The only block with an explicit field list here, so anything new
          // on it has to be named — everything else passes through via @.
          banded,
          title,
          subtitle,
          contextLabel,
          contextPlaceholder,
          buttonText,
          note,
          formVariant,
          returnsIntro,
          returns,
          quizQuestions[]{ _key, question, options },
          form->{
            _id,
            _type,
            language,
            form{
              inputName,
              inputPhone,
              inputCountry,
              inputEmail,
              inputMessage,
              buttonText,
              agreementText,
              agreementLinkLabel,
              agreementLinkDestination,
              validationNameRequired,
              validationPhoneRequired,
              validationCountryRequired,
              validationEmailRequired,
              validationEmailInvalid,
              validationMessageRequired,
              validationAgreementRequired,
              validationAgreementOneOf,
              successMessage,
              errorMessage
            }
          }
        },
        _type == "relatedServicesBlock" => {
          _key,
          _type,
          title,
          items[]->{
            _id,
            title,
            "slug": slug[$lang].current,
            // Referenced items can sit up to 3 levels deep (e.g.
            // services/locations/seo-for-swiss-market/seo-for-car-business-switzerland).
            // A single parentSlug only covers 1-level-deep references — every
            // curated item used before this went at most 1 level, so it never
            // surfaced. Resolving the full chain here keeps this block usable
            // for deeper references without an extra request-time lookup.
            "parentSlug": parentPage->slug[$lang].current,
            "grandparentSlug": parentPage->parentPage->slug[$lang].current,
            "greatGrandparentSlug": parentPage->parentPage->parentPage->slug[$lang].current,
            previewImage { asset, alt }
          },
          marginTop,
          marginBottom
        },
        _type != "textContent" &&
        _type != "serviceFeaturesBlock" &&
        _type != "contactFullBlock" &&
        _type != "portfolioBlock" &&
        _type != "formMinimalBlock" &&
        _type != "formFullBlock" &&
        _type != "relatedServicesBlock" &&
        _type != "portfolioPickBlock" &&
        _type != "quoteFormBlock" => @
      },
      "parentPage": parentPage->{
        _id,
        title,
        slug,
        "_translations": *[
          _type == "translation.metadata" &&
          references(^._id)
        ].translations[].value->{
          slug
        }
      },
      "childrenServices": *[
        _type == "singlepage" &&
        language == $lang &&
        pageType == "service" &&
        noIndex != true &&
        parentPage._ref == ^._id
      ] | order(_createdAt asc) {
        _id,
        title,
        slug,
        excerpt,
        previewImage{
          asset->{
            _id,
            url,
            metadata { dimensions { width, height } }
          },
          alt
        },
        "_translations": *[
          _type == "translation.metadata" &&
          references(^._id)
        ].translations[].value->{
          slug
        }
      },
      language,
      "_translations": *[
        _type == "translation.metadata" &&
        references(^._id)
      ].translations[].value->{
        slug
      }
    }
  `;

  const page = await client.fetch(singlePageQuery, { lang, slug }, { next: { tags: [pageTag(lang, slug)] } });
  if (page) {
    await hydrateReviewsFullBlockFallback(page, lang);
  }
  return page;
}

// reviewsFullBlock is a content-optional toggle block (see CLAUDE.md):
// an instance with no reviews of its own renders the current locale's
// homepage reviewsSection instead, so editors don't have to keep the same
// testimonials duplicated across every landing page. Own fields (when the
// block has its own reviews, e.g. the etalon) always take priority — this
// only fills in blocks that were left empty.
async function hydrateReviewsFullBlockFallback(page: any, lang: string) {
  const emptyBlocks = (page.contentBlocks ?? []).filter(
    (block: any) => block._type === "reviewsFullBlock" && !block.reviews?.length
  );
  if (!emptyBlocks.length) return;

  const homepageReviews = await client.fetch(
    groq`*[_type == "homepage" && language == $lang][0]{
      "pretitle": reviewsSection.pretitle,
      "title": reviewsSection.title,
      "subtitle": reviewsSection.subtitle,
      "reviews": reviewsSection.reviews
    }`,
    { lang },
    // The homepage reviews fill empty review blocks on landing pages, so a
    // homepage publish has to reach those pages too.
    { next: { tags: [homeTag(lang)] } }
  );
  if (!homepageReviews?.reviews?.length) return;

  for (const block of emptyBlocks) {
    block.pretitle = homepageReviews.pretitle;
    block.title = homepageReviews.title;
    block.subtitle = homepageReviews.subtitle;
    block.reviews = homepageReviews.reviews.map((review: any) => ({
      _key: review._key,
      name: review.name,
      position: review.position,
      country: review.country,
      text: review.reviewText,
      image: review.image,
    }));
  }
}

export async function getAllSinglePagesByLang(lang: string): Promise<
  {
    _id: string;
    slug: { [lang: string]: { current: string } };
    parentPage?: { slug: { [lang: string]: { current: string } } };
  }[]
> {
  const query = groq`
    *[_type == "singlepage" && language == $lang]{
      _id,
      "slug": slug,
      "parentPage": parentPage->{ slug }
    }
  `;
  return await client.fetch(query, { lang });
}

export async function getAllPathsForLang(lang: string): Promise<string[][]> {
  const items: { current: string; parent?: string }[] = await client.fetch(
    groq`
      *[_type=='singlepage' && language==$lang]{
        "current": slug[$lang].current,
        "parent": parentPage->slug[$lang].current
      }
    `,
    { lang },
    { next: { revalidate: 60 } }
  );

  // строим дерево — точно так же, как в generateStaticParams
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
  return Object.values(map);
}

/**
 * Real ancestor-chain path of a single slug in one locale, e.g.
 * "seo-for-uk-market" -> ["services", "locations", "seo-for-uk-market"].
 * Returns null when no singlepage in this locale owns that slug.
 *
 * Needed because the [...slug] route looks a page up by its LAST segment
 * only: without this, /anything/<valid-slug> renders the page and declares
 * itself canonical. Compare a requested path against this before rendering.
 */
export async function getPathForSlug(
  lang: string,
  slug: string
): Promise<string[] | null> {
  if (!slug) return null;
  const paths = await getAllPathsForLang(lang);
  return paths.find((arr) => arr[arr.length - 1] === slug) ?? null;
}

// slug -> title, for every singlepage doc in a language. Used for breadcrumb
// labels on intermediate URL segments, so nested pages show their real title
// instead of a humanized guess derived from the slug (e.g. "uae" -> "Uae").
export async function getPageTitlesByLang(
  lang: string
): Promise<Record<string, string>> {
  const items: { slug: string; title: string }[] = await client.fetch(
    groq`
      *[_type=='singlepage' && language==$lang && defined(slug[$lang].current)]{
        "slug": slug[$lang].current,
        title
      }
    `,
    { lang },
    { next: { tags: [pageTitlesTag(lang)] } }
  );

  return items.reduce<Record<string, string>>((map, { slug, title }) => {
    if (slug && title) map[slug] = title;
    return map;
  }, {});
}

// === Portfolio ===
export async function getPortfolioByLang(
  lang: string,
  slug: string
): Promise<Portfolio | null> {
  const query = groq`
    *[
      _type == "portfolio" &&
      language == $lang &&
      slug[$lang].current == $slug
    ][0] {
      _id,
      _type,
      title,
      fullTitle,
      excerpt,
      seo,
      slug,
      previewImage,
      keyFeatures {
        clientName,
        industry,
        services[]->{
          _id, title, slug
        },
        website
      },
      cardTags,
      brief,
      sectionTitles,
      categories,
      featured,
      series,
      "relatedPages": relatedPages[]->{
        _id,
        title,
        "slug": slug[$lang].current,
        "parentSlug": parentPage->slug[$lang].current,
        "grandparentSlug": parentPage->parentPage->slug[$lang].current,
        "greatGrandparentSlug": parentPage->parentPage->parentPage->slug[$lang].current
      },
      challenges,
      screenshots[]{
        _key,
        _type,
        title,
        caption,
        image{
          alt,
          asset->{
            _id,
            url,
            metadata{
              dimensions{
                width,
                height,
                aspectRatio
              }
            }
          }
        }
      },
      mainContent,
      technologiesUsed[]->{
        _id,
        title,
        slug,
        svg,
      },
      publishedAt,
      language,
      "_translations": *[
        _type == "translation.metadata" && references(^._id)
      ].translations[].value->{
        slug
      }
    }
  `;

  return await client.fetch(query, { lang, slug }, { next: { tags: [caseTag(lang, slug)] } });
}

const PORTFOLIO_CARD_FIELDS = `
  _id,
  title,
  slug,
  language,
  previewImage,
  cardTags,
  categories,
  series,
  publishedAt,
  keyFeatures{ industry }
`;

/**
 * Cases shown on a case page besides the case itself: the other projects for
 * the same client (series, oldest first) and up to three cases sharing a
 * category from other clients. Carries the list tag, so a publish of any case
 * refreshes them.
 */
export async function getPortfolioRelatedByLang(
  lang: string,
  id: string,
  series: string | undefined,
  categories: string[] | undefined,
): Promise<{ series: PortfolioCard[]; similar: PortfolioCard[] }> {
  const query = groq`{
    "series": *[_type == "portfolio" && language == $lang && $series != "" && series == $series]
      | order(publishedAt asc) { ${PORTFOLIO_CARD_FIELDS} },
    "similar": *[
      _type == "portfolio" && language == $lang && _id != $id &&
      ($series == "" || !defined(series) || series != $series) &&
      count((categories[])[@ in $cats]) > 0
    ] | order(count((categories[])[@ in $cats]) desc, publishedAt desc)[0...3] { ${PORTFOLIO_CARD_FIELDS} }
  }`;
  return await client.fetch(
    query,
    { lang, id, series: series ?? "", cats: categories ?? [] },
    { next: { tags: [PORTFOLIO_LIST_TAG] } },
  );
}
// === Portfolio ===

// === Blog Post ===
export async function getBlogPostByLang(
  lang: string,
  slug: string
): Promise<Blog> {
  const blogQuery = groq`
    *[
      _type == "blog" &&
      language == $lang &&
      slug[$lang].current == $slug
    ][0] {
      _id,
      title,
      slug,
      seo {
        metaTitle,
        metaDescription
      },
      publishedAt,
      _updatedAt,
      category->{
        _id,
        title,
        slug
      },
      author->{
        _id,
        name,
        role,
        bio,
        photo {
          asset->{
            _id,
            url,
            metadata { dimensions { width, height } }
          },
          alt
        },
        socialLinks
      },
      previewImage {
        asset->{
          _id,
          url,
          metadata { dimensions { width, height } }
        },
        alt
      },
      excerpt,
      contentBlocks[] {
        // === текстовый блок ===
        _type == "textContent" => {
          _key,
          _type,
          backgroundColor,
          paddingVertical,
          paddingHorizontal,
          marginTop,
          marginBottom,
          textAlign,
          textColor,
          backgroundFull,
          content[] {
            ..., // все стандартные поля блоков Portable Text
            // для вставленных картинок вытянем размеры
            _type == "image" => {
              _key,
              _type,
              alt,
              asset->{
                _id,
                url,
                metadata { dimensions { width, height } }
              }
            }
          }
        },
        // === контактный блок ===
        _type == "contactFullBlock" => {
          _key,
          _type,
          title,
          description,
          contacts,
          form->{
            _id,
            _type,
            language,
            form {
              inputName,
              inputPhone,
              inputCountry,
              inputEmail,
              inputMessage,
              buttonText,
              agreementText,
              agreementLinkLabel,
              agreementLinkDestination,
              validationNameRequired,
              validationPhoneRequired,
              validationCountryRequired,
              validationEmailRequired,
              validationEmailInvalid,
              validationMessageRequired,
              validationAgreementRequired,
              validationAgreementOneOf,
              successMessage,
              errorMessage
            }
          }
        },
        // === минимальная форма ===
        _type == "formMinimalBlock" => {
          _key,
          _type,
          title,
          buttonText,
          marginTop,
          marginBottom,
          form->{
            _id,
            _type,
            language,
            form {
              inputName,
              inputPhone,
              inputCountry,
              inputEmail,
              inputMessage,
              buttonText,
              agreementText,
              agreementLinkLabel,
              agreementLinkDestination,
              validationNameRequired,
              validationPhoneRequired,
              validationCountryRequired,
              validationEmailRequired,
              validationEmailInvalid,
              validationMessageRequired,
              validationAgreementRequired,
              validationAgreementOneOf,
              successMessage,
              errorMessage
            }
          }
        },
        // === слайдер кадров лога ===
        // Нужна своя проекция: ScreenshotSlide берёт width/height из
        // asset.metadata.dimensions, а сквозная ветка отдаёт только ссылку.
        _type == "logSliderBlock" => {
          _key,
          _type,
          title,
          screenshots[]{
            _key,
            _type,
            title,
            caption,
            image{
              alt,
              asset->{
                _id,
                url,
                metadata{
                  dimensions{
                    width,
                    height,
                    aspectRatio
                  }
                }
              }
            }
          }
        },
        // === секция проектов ===
        // все прочие блоки пропускаем «как есть»
        _type != "textContent" &&
        _type != "contactFullBlock" &&
        _type != "logSliderBlock" &&
        _type != "formMinimalBlock" => @
      },
      serviceOffered[]->{
        "label": title,
        // Full path, not the bare slug: most services sit under a parent
        // (services/…, uslugi/…, oferty/…), and a bare slug only reached them
        // through the flat→nested redirect, one extra hop per link on every post.
        "link": array::join(array::compact([
          parentPage->parentPage->parentPage->slug[$lang].current,
          parentPage->parentPage->slug[$lang].current,
          parentPage->slug[$lang].current,
          slug[$lang].current
        ]), "/")
      },
      relatedArticles[]->{
        _id,
        _type,
        title,
        excerpt,
        // Parent chain, like serviceOffered above: a referenced service page lives
        // under services/ oferty/ uslugi, and linking to the bare slug only
        // reached it through the flat→nested redirect.
        "parentPath": array::join(array::compact([
          parentPage->parentPage->slug[$lang].current,
          parentPage->slug[$lang].current
        ]), "/"),
        category->{
          _id,
          _type,
          title,
          slug,
          language
        },
        slug,
        publishedAt,
        previewImage{
          alt,
          asset->{
            _id,
            url,
            metadata { dimensions { width, height } }
          }
        }
      },
      language,
      "_translations": *[
        _type == "translation.metadata" &&
        references(^._id)
      ].translations[].value-> {
        slug
      }
    }
  `;

  const blog = await client.fetch(
    blogQuery,
    { lang, slug },
    { next: { tags: [blogTag(lang, slug)] } }
  );
  return blog;
}
// === Blog Post ===

// === Blog Page All ===
export async function getBlogPageByLang(lang: string): Promise<BlogPage> {
  const blogPageQuery = groq`*[_type == "blogPage" && language == $lang][0] {
    _id,
    title,
    description,
    metaTitle,
    metaDescription,
    content,
    language,
    "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{
      slug,
    },
  }`;

  const blogPage = await client.fetch(
    blogPageQuery,
    { lang },
    {
      next: {
        tags: [blogPageTag(lang)],
      },
    }
  );

  return blogPage;
}
// === Blog Page All ===

// === Portfolio Page All ===
export async function getPortfolioPageByLang(
  lang: string
): Promise<PortfolioPage> {
  const portfolioPageQuery = groq`*[_type == "portfolioPage" && language == $lang][0] {
    _id,
    title,
    metaTitle,
    metaDescription,
    eyebrow,
    h1,
    lead,
    facts,
    gridTitle,
    filterLabels,
    seriesLabel,
    openCaseLabel,
    measureTitle,
    measureLead,
    measureItems,
    faqTitle,
    faq,
    caseLabels,
    language,
    "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{
      slug,
    },
  }`;

  const portfolioPage = await client.fetch(
    portfolioPageQuery,
    { lang },
    {
      next: {
        tags: [portfolioPageTag(lang)],
      },
    }
  );

  return portfolioPage;
}
// === Portfolio Page All ===

// === Portfolio Items All ===
export async function getPortfolioItemsByLang(
  lang: string
): Promise<Portfolio[]> {
  const portfolioItemsQuery = groq`*[_type == "portfolio" && language == $lang] | order(publishedAt desc) {
    _id,
    title,
    slug,
    language,
    previewImage,
    cardTags,
    categories,
    featured,
    series,
    publishedAt,
    keyFeatures{
      industry,
      services[]->{
        _id,
        title,
        slug
      }
    }
  }`;

  const portfolioItems = await client.fetch(
    portfolioItemsQuery,
    { lang },
    {
      next: {
        tags: [PORTFOLIO_LIST_TAG],
      },
    }
  );

  return portfolioItems;
}
// === End Portfolio Items All ===

// === Blog Posts All ===
export async function getBlogPostsByLang(lang: string): Promise<Blog[]> {
  const blogPostsQuery = groq`*[_type == 'blog' && language == $lang] | order(publishedAt desc) {
    _id,
    title,
    excerpt,
    slug,
    previewImage,
    category->{
      title,
      slug
    },
    publishedAt,
    language,
    "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{
      slug,
    },
  }`;

  const blogPosts = await client.fetch(
    blogPostsQuery,
    { lang },
    {
      next: {
        tags: [BLOG_LIST_TAG],
      },
    }
  );

  return blogPosts;
}
// === Blog Posts All ===

// === Blog Posts with Pagination ===
export async function getBlogPostsByLangWithPagination(
  lang: string,
  limit: number,
  offset: number
): Promise<Blog[]> {
  const blogPostsQuery = groq`
    *[_type == "blog" && language == $lang] | order(publishedAt desc)[$offset...$offset + $limit] {
      _id,
      title,
      excerpt,
      slug,
      previewImage,
      category->{
        title,
        slug
      },
      publishedAt,
      language,
      "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{
        slug,
      },
    }
  `;

  const blogPosts = await client.fetch(
    blogPostsQuery,
    { lang, limit, offset },
    {
      next: {
        tags: [BLOG_LIST_TAG],
      },
    }
  );

  return blogPosts;
}
// === Blog Posts with Pagination ===

// === Blog Posts Count ===
export async function getTotalBlogPostsByLang(lang: string): Promise<number> {
  const totalPostsQuery = groq`count(*[_type == "blog" && language == $lang])`;
  const total = await client.fetch(totalPostsQuery, { lang }, { next: { tags: [BLOG_LIST_TAG] } });
  return total;
}
// === Blog Posts Count ===




export async function getFileBySlug(slug: string): Promise<SanityFile | null> {
  const query = groq`*[_type == "docFile" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    file {
      asset-> {
        url
      }
    }
  }`;

  const file: SanityFile | null = await client.fetch(query, { slug });
  return file;
}

