import groq from "groq";
import { client } from "@/sanity/sanity.client";
import { getAllPathsForLang } from "@/sanity/sanity.utils";
import { BASE_URL, localePrefix, findAltSlug } from "@/utils/hreflang";

export type IndexNowDocType = "singlepage" | "blog" | "portfolio";

export type IndexNowWebhookPayload = {
  _id: string;
  _type: string;
  language: string;
  slug?: { current?: string | null } | null;
};

const LOCALES = ["en", "pl", "ru"] as const;
type Locale = (typeof LOCALES)[number];

function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

type TranslationsResult = {
  _type: string;
  language: string | null;
  slug: string | null;
  _translations: Array<{
    slug?: Record<string, { current?: string | null } | null> | null;
  }>;
};

/**
 * Resolve every locale URL that currently exists for one published document.
 *
 * Nested singlepage URLs go through getAllPathsForLang — the same
 * parent-chain resolver already used by generateStaticParams, the sitemap
 * route, and the page's own canonical URL (fixed in four places this
 * session: servicesParentSlug, ServiceList's parentSlug, buildDynamicRedirects,
 * and this page's own `url`). This is intentionally not a fifth builder.
 *
 * A locale is only included if a real translation slug resolves to a real
 * path. There is no per-document noindex flag in this schema — this lookup
 * IS the reachability guard: a page that isn't in getAllPathsForLang's output
 * (unpublished, orphaned, or a broken parent chain) structurally cannot
 * produce a URL here, so nothing unreachable is ever submitted. If a real
 * noindex field is added later, check it here before adding the URL.
 */
export async function resolveDocumentUrls(
  payload: IndexNowWebhookPayload,
): Promise<string[]> {
  const { _id, _type } = payload;
  if (_type !== "singlepage" && _type !== "blog" && _type !== "portfolio") {
    return [];
  }

  // Language and slug come from the document itself, not from the webhook
  // payload. The payload's `slug` is the localizedSlug object
  // ({ en: { current } }), so `slug.current` was always undefined and every
  // publish logged "no reachable URL resolved" — nothing reached IndexNow
  // (found in the logs on 15.12.2026). A localizedSlug holds one key, the
  // document's own language; GROQ cannot index it by a field value, hence
  // the coalesce.
  const result = await client.fetch<TranslationsResult | null>(
    groq`*[_id == $id][0]{
      _type,
      language,
      "slug": coalesce(slug.en.current, slug.pl.current, slug.ru.current),
      "_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{ slug }
    }`,
    { id: _id },
    // Runs inside the publish webhook: must see the document just published.
    { cache: "no-store" },
  );
  const language = result?.language ?? "";
  if (!result?.slug || result._type !== _type || !isLocale(language)) return [];

  const translations = result._translations ?? [];
  const urls = new Set<string>();

  if (_type === "singlepage") {
    for (const locale of LOCALES) {
      const localeSlug =
        locale === language ? result.slug : findAltSlug(translations, locale);
      if (!localeSlug) continue;

      const paths = await getAllPathsForLang(locale);
      const match = paths.find((arr) => arr[arr.length - 1] === localeSlug);
      if (!match) continue;

      urls.add(`${BASE_URL}${localePrefix(locale)}/${match.join("/")}`);
    }
  } else {
    const segment = _type === "blog" ? "blog" : "portfolio";
    for (const locale of LOCALES) {
      const localeSlug =
        locale === language ? result.slug : findAltSlug(translations, locale);
      if (!localeSlug) continue;

      urls.add(`${BASE_URL}${localePrefix(locale)}/${segment}/${localeSlug}`);
    }
  }

  return Array.from(urls);
}
