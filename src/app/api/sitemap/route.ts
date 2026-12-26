import groq from "groq";
import { client } from "@/sanity/sanity.client";
import { INDEX_FILES_TAG } from "@/sanity/cacheTags";
import {
  getAllPathsForLang,
  getBlogPostsByLang,
  getAllPortfolioByLang,
} from "@/sanity/sanity.utils";
import { BASE_URL, localePrefix, findAltSlug } from "@/utils/hreflang";

const langs = ["en", "pl", "ru"];

/**
 * Страницы, которых нет в Sanity: маршруты, заданные только кодом. Карта
 * собирается из документов, поэтому такая страница в неё не попадает сама —
 * `/tools/llms-txt-generator` отдавал 200 и был индексируемым, но отсутствовал
 * в sitemap, а вела на него одна внутренняя ссылка (проверено 2026-10-13).
 *
 * Сюда идёт только то, что действительно должно индексироваться.
 * `/tools/ai-visibility-checker` добавлять НЕЛЬЗЯ: он noindex, пока выключен
 * (§11), и слаг у страницы один на все локали — как и у генератора.
 *
 * `lastmod` задаётся руками: у такой страницы нет документа, а подстановка
 * «самой свежей даты по сайту» (см. lastmodFor) двигала бы её при каждой
 * публикации в блоге. Обновлять при заметном изменении страницы.
 */
const CODE_PAGES: Array<{ path: string; priority: number; lastmod: string }> = [
  { path: "/tools/llms-txt-generator", priority: 0.8, lastmod: "2026-10-12T00:00:00Z" },
  { path: "/tools/seo-roi-calculator", priority: 0.8, lastmod: "2026-12-25T00:00:00Z" },
];

type AlternateLink = { hreflang: string; href: string };

type SitemapPage = {
  url: string;
  changefreq: string;
  priority: number;
  alternates: AlternateLink[];
  /** Задаётся только для страниц без документа в Sanity (см. CODE_PAGES). */
  lastmod?: string;
};

/**
 * Дата последнего изменения по каждому документу, ключ `${lang}:${slug}`.
 *
 * Зачем: Google игнорирует changefreq и priority и решает, перечитывать ли карту
 * и что в ней нового, по <lastmod>. Без него карта для него неизменна — она была
 * прочитана один раз и больше не перечитывалась (в Search Console: last read
 * 14.09.2025, discovered 27 при 415 URL в файле).
 */
/**
 * When the current page design went live (service pages: chapters and
 * snippets, 27–29.11.2026; industry landings: their own composition,
 * 29.11.2026). Raise it with the next redesign that changes pages without
 * touching their documents; never set it in the future.
 */
const REDESIGN_LIVE = "2026-11-29T00:00:00Z";

async function buildLastmodMap(): Promise<{ map: Map<string, string>; newest: string }> {
  type Row = {
    lang?: string;
    slugEn?: string;
    slugPl?: string;
    slugRu?: string;
    updated: string;
    redesigned?: boolean;
  };
  const rows: Row[] = await client.fetch(
    groq`*[_type in ["singlepage", "blog", "portfolio"] && noIndex != true]{
      "lang": language,
      "slugEn": slug.en.current,
      "slugPl": slug.pl.current,
      "slugRu": slug.ru.current,
      "updated": _updatedAt,
      "redesigned": _type == "singlepage" && (pageType == "service" || heroLayout == "landing")
    }`,
    {},
    { next: { tags: [INDEX_FILES_TAG] } },
  );

  const map = new Map<string, string>();
  let newest = "";
  for (const r of rows) {
    if (!r.updated) continue;
    // A redesign is a change to the page even when its document was not
    // edited: the page's date never goes below the date the new design went
    // live, so search engines re-read it.
    if (r.redesigned && r.updated < REDESIGN_LIVE) r.updated = REDESIGN_LIVE;
    if (r.updated > newest) newest = r.updated;
    const slug =
      r.lang === "pl" ? r.slugPl : r.lang === "ru" ? r.slugRu : r.slugEn;
    if (r.lang && slug) map.set(`${r.lang}:${slug}`, r.updated);
  }
  return { map, newest: newest || new Date().toISOString() };
}

/** Разбирает URL обратно в пару «локаль + последний сегмент», чтобы найти его дату. */
function lastmodFor(
  url: string,
  lm: { map: Map<string, string>; newest: string },
): string {
  const path = url.replace(BASE_URL, "");
  const seg = path.split("/").filter(Boolean);
  const lang = seg[0] === "pl" || seg[0] === "ru" ? seg[0] : "en";
  const slug = seg.length ? seg[seg.length - 1] : "";
  // Листинги и главные собственного документа не имеют — им отдаём самую свежую
  // дату по сайту: они действительно меняются при каждой новой публикации.
  return lm.map.get(`${lang}:${slug}`) ?? lm.newest;
}

/** Build a self-consistent alternate set for a group of locale URLs. */
function buildAlts(
  urlsByLocale: Partial<Record<string, string>>,
): AlternateLink[] {
  const alts: AlternateLink[] = [];
  for (const [locale, href] of Object.entries(urlsByLocale)) {
    if (href) alts.push({ hreflang: locale, href });
  }
  const enUrl = urlsByLocale["en"];
  if (enUrl) alts.push({ hreflang: "x-default", href: enUrl });
  return alts;
}

/** Pre-build URL → alternates lookup for all content pages. */
async function buildAlternatesMap(): Promise<Map<string, AlternateLink[]>> {
  const map = new Map<string, AlternateLink[]>();

  // ── Singleton pages (always exist for all locales, URLs are formula-based) ──

  const singletons: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1.0 },      // homepage
    { path: "/blog", priority: 0.9 },
    { path: "/portfolio", priority: 0.9 },
    ...CODE_PAGES,
  ];

  for (const { path } of singletons) {
    const urlsByLocale: Partial<Record<string, string>> = {};
    for (const locale of langs) {
      urlsByLocale[locale] =
        locale === "en"
          ? `${BASE_URL}${path || "/"}`
          : `${BASE_URL}/${locale}${path}`;
    }
    const alts = buildAlts(urlsByLocale);
    for (const href of Object.values(urlsByLocale)) {
      if (href) map.set(href, alts);
    }
  }

  // ── Blog posts ──

  // Fetch EN blog posts with _translations (standard shape — slug object only)
  type BlogResult = { slug_en: string; _translations: Array<{ slug: Record<string, { current?: string }> }> };
  const enBlogs: BlogResult[] = await client.fetch(
    groq`*[_type == "blog" && language == "en"] {
      "slug_en": slug.en.current,
      "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{ slug }
    }`,    {},
    { next: { tags: [INDEX_FILES_TAG] } },
  );

  for (const blog of enBlogs) {
    const slugEn = blog.slug_en;
    if (!slugEn) continue;
    const urlsByLocale: Partial<Record<string, string>> = {
      en: `${BASE_URL}/blog/${slugEn}`,
    };
    for (const locale of ["pl", "ru"]) {
      const altSlug = findAltSlug(blog._translations, locale);
      if (altSlug) {
        urlsByLocale[locale] = `${BASE_URL}${localePrefix(locale)}/blog/${altSlug}`;
      }
    }
    const alts = buildAlts(urlsByLocale);
    for (const href of Object.values(urlsByLocale)) {
      if (href) map.set(href, alts);
    }
  }

  // ── Portfolio items ──

  type PortfolioResult = { slug_en: string; _translations: Array<{ slug: Record<string, { current?: string }> }> };
  const enPortfolio: PortfolioResult[] = await client.fetch(
    groq`*[_type == "portfolio" && language == "en"] {
      "slug_en": slug.en.current,
      "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{ slug }
    }`,    {},
    { next: { tags: [INDEX_FILES_TAG] } },
  );

  for (const item of enPortfolio) {
    const slugEn = item.slug_en;
    if (!slugEn) continue;
    const urlsByLocale: Partial<Record<string, string>> = {
      en: `${BASE_URL}/portfolio/${slugEn}`,
    };
    for (const locale of ["pl", "ru"]) {
      const altSlug = findAltSlug(item._translations, locale);
      if (altSlug) {
        urlsByLocale[locale] = `${BASE_URL}${localePrefix(locale)}/portfolio/${altSlug}`;
      }
    }
    const alts = buildAlts(urlsByLocale);
    for (const href of Object.values(urlsByLocale)) {
      if (href) map.set(href, alts);
    }
  }

  // ── Singlepage / service pages ──
  // Nested pages require full-path resolution via getAllPathsForLang.

  type SinglepageResult = { slug_en: string; _translations: Array<{ slug: Record<string, { current?: string }> }> };
  const enSinglepages: SinglepageResult[] = await client.fetch(
    groq`*[_type == "singlepage" && language == "en"] {
      "slug_en": slug.en.current,
      "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{ slug }
    }`,    {},
    { next: { tags: [INDEX_FILES_TAG] } },
  );

  // Pre-fetch full path arrays for alternate locales (cached within the request)
  const pathArraysByLocale: Record<string, string[][]> = {};
  for (const locale of langs) {
    pathArraysByLocale[locale] = await getAllPathsForLang(locale);
  }

  // Build lookup: last segment → full path array (per locale)
  const pathMapByLocale: Record<string, Map<string, string[]>> = {};
  for (const locale of langs) {
    pathMapByLocale[locale] = new Map(
      pathArraysByLocale[locale].map((arr) => [arr[arr.length - 1], arr]),
    );
  }

  for (const page of enSinglepages) {
    const slugEn = page.slug_en;
    if (!slugEn) continue;
    const enPath = pathMapByLocale["en"].get(slugEn);
    if (!enPath) continue;

    const urlsByLocale: Partial<Record<string, string>> = {
      en: `${BASE_URL}/${enPath.join("/")}`,
    };

    for (const locale of ["pl", "ru"]) {
      const altSlug = findAltSlug(page._translations, locale);
      if (!altSlug) continue;
      const altPath = pathMapByLocale[locale].get(altSlug);
      if (!altPath) continue;
      urlsByLocale[locale] = `${BASE_URL}${localePrefix(locale)}/${altPath.join("/")}`;
    }

    const alts = buildAlts(urlsByLocale);
    for (const href of Object.values(urlsByLocale)) {
      if (href) map.set(href, alts);
    }
  }

  return map;
}

async function generateSitemap(): Promise<SitemapPage[]> {
  const pages: SitemapPage[] = [];
  const alternatesMap = await buildAlternatesMap();

  const getAlts = (url: string) => alternatesMap.get(url) ?? [];

  for (const lang of langs) {
    const prefix = lang === "en" ? "" : `/${lang}`;

    // — Homepage —
    const homeUrl = lang === "en" ? `${BASE_URL}/` : `${BASE_URL}/${lang}`;
    pages.push({ url: homeUrl, changefreq: "weekly", priority: 1.0, alternates: getAlts(homeUrl) });

    // — Portfolio items —
    const portfolioProjects = await getAllPortfolioByLang(lang);
    for (const proj of portfolioProjects) {
      const slug = proj?.slug?.[lang]?.current;
      if (!slug) continue;
      const url = `${BASE_URL}${prefix}/portfolio/${slug}`;
      pages.push({ url, changefreq: "weekly", priority: 0.8, alternates: getAlts(url) });
    }

    // — Portfolio listing —
    const portfolioListUrl = `${BASE_URL}${prefix}/portfolio`;
    pages.push({ url: portfolioListUrl, changefreq: "weekly", priority: 0.9, alternates: getAlts(portfolioListUrl) });

    // — Singlepage / service pages —
    const allPaths = await getAllPathsForLang(lang);
    for (const segments of allPaths) {
      const url =
        lang === "en"
          ? `${BASE_URL}/${segments.join("/")}`
          : `${BASE_URL}/${lang}/${segments.join("/")}`;
      pages.push({
        url,
        changefreq: "weekly",
        priority: segments.length === 1 ? 0.9 : 0.8,
        alternates: getAlts(url),
      });
    }

    // — Blog listing —
    const blogListUrl = `${BASE_URL}${prefix}/blog`;
    pages.push({ url: blogListUrl, changefreq: "weekly", priority: 0.9, alternates: getAlts(blogListUrl) });

    // — Blog posts —
    const blogPosts = await getBlogPostsByLang(lang);
    for (const post of blogPosts) {
      const slug = post.slug?.[lang]?.current;
      if (!slug) continue;
      const url = `${BASE_URL}${prefix}/blog/${slug}`;
      pages.push({ url, changefreq: "weekly", priority: 0.8, alternates: getAlts(url) });
    }

    // — Code-only routes (tools) —
    for (const { path, priority, lastmod } of CODE_PAGES) {
      const url = `${BASE_URL}${prefix}${path}`;
      pages.push({ url, changefreq: "monthly", priority, lastmod, alternates: getAlts(url) });
    }
  }

  return pages;
}

export async function GET() {
  const pages = await generateSitemap();
  const lastmod = await buildLastmodMap();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map(({ url, alternates, lastmod: own }) => {
    const altXml =
      alternates.length > 0
        ? `\n    ${alternates
            .map(
              (a) =>
                `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`,
            )
            .join("\n    ")}`
        : "";
    return `
  <url>
    <loc>${url}</loc>
    <lastmod>${own ?? lastmodFor(url, lastmod)}</lastmod>${altXml}
  </url>`;
  })
  .join("")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      // Краулер не должен ждать полной пересборки карты: отдаём из кэша CDN
      // и обновляем в фоне. Три запроса к Sanity на каждый заход робота —
      // лишний риск таймаута на холодном старте.
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
