import groq from "groq";
import { client } from "@/sanity/sanity.client";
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
  INDEX_FILES_TAG,
} from "@/sanity/cacheTags";

/**
 * Document types a publish can be narrowed for. Anything else — header,
 * footer, the shared form, site defaults, authors, categories, features —
 * is read by type queries on many pages, so it still refreshes the whole site.
 */
const NARROW_TYPES = new Set([
  "singlepage",
  "blog",
  "portfolio",
  "homepage",
  "blogPage",
  "portfolioPage",
  "translation.metadata",
]);

/** Types whose own pages we know how to tag. */
const PAGE_TYPES = new Set(["singlepage", "blog", "portfolio", "homepage", "blogPage", "portfolioPage"]);

type Doc = {
  _id: string;
  _type: string;
  language?: string | null;
  slug?: string | null;
  parentSlug?: string | null;
  hasChildren?: boolean;
};

type Lookup = {
  seeds: Doc[];
  referrers: Doc[];
};

// A localizedSlug holds one key, the document's own language. GROQ cannot
// index it with a field value (slug[language] is null), hence the coalesce.
const SLUG = `coalesce(slug.en.current, slug.pl.current, slug.ru.current)`;

function tagsOf(doc: Doc): string[] | null {
  const lang = doc.language ?? "";
  switch (doc._type) {
    case "singlepage":
      return doc.slug && lang ? [pageTag(lang, doc.slug)] : [];
    case "blog":
      return doc.slug && lang ? [blogTag(lang, doc.slug)] : [];
    case "portfolio":
      return doc.slug && lang ? [caseTag(lang, doc.slug)] : [];
    case "homepage":
      return lang ? [homeTag(lang)] : [];
    case "blogPage":
      return lang ? [blogPageTag(lang)] : [];
    case "portfolioPage":
      return lang ? [portfolioPageTag(lang)] : [];
    default:
      return null;
  }
}

/**
 * The cache tags one publish has to mark stale, or null when the whole site
 * must be refreshed.
 *
 * Covered: the document itself in every language (its translations change
 * their language switcher too), the parent of a landing page (it lists its
 * children), every page that references it (related services, picked cases,
 * services on blog posts, related posts, homepage cases), and the lists it
 * appears in. Pages that link to a landing page from their text show its card
 * through a query tagged with that page's tag, so they are covered by the
 * page's own tag (see [...slug]/page.tsx).
 *
 * Not covered on purpose: a new page or a changed slug. Both need a deploy
 * anyway — [...slug] has dynamicParams = false and the redirects are built at
 * build time.
 */
export async function tagsForPublish(id: string, type: string): Promise<string[] | null> {
  if (!NARROW_TYPES.has(type)) return null;

  const fields = `{
    _id,
    _type,
    language,
    "slug": ${SLUG},
    "parentSlug": coalesce(parentPage->slug.en.current, parentPage->slug.pl.current, parentPage->slug.ru.current),
    "hasChildren": count(*[_type == "singlepage" && parentPage._ref == ^._id && !(_id in path("drafts.**"))]) > 0
  }`;

  // Seeds: the published document and its translations. For a
  // translation.metadata document, the documents it links.
  const data = await client.fetch<Lookup>(
    groq`{
      "seeds": *[
        !(_id in path("drafts.**")) && (
          _id == $id ||
          _id in *[_type == "translation.metadata" && (_id == $id || references($id))].translations[].value._ref
        )
      ]${fields},
      "referrers": *[
        !(_id in path("drafts.**")) &&
        _type != "translation.metadata" &&
        references(*[
          !(_id in path("drafts.**")) && (
            _id == $id ||
            _id in *[_type == "translation.metadata" && (_id == $id || references($id))].translations[].value._ref
          )
        ]._id)
      ]${fields}
    }`,
    { id },
    // Runs inside the publish webhook: must see the document just published.
    { cache: "no-store" },
  );

  const seeds = (data?.seeds ?? []).filter((d) => d._type !== "translation.metadata");
  // A deleted or unpublished document, or a translation set we cannot read:
  // fall back to a full refresh rather than guess.
  if (seeds.length === 0) return null;

  const tags = new Set<string>();
  for (const doc of [...seeds, ...(data?.referrers ?? [])]) {
    const own = tagsOf(doc);
    if (own === null) {
      // Referenced from a document type we cannot map to pages: be safe.
      if (!PAGE_TYPES.has(doc._type)) return null;
      continue;
    }
    own.forEach((t) => tags.add(t));
  }

  for (const doc of seeds) {
    const lang = doc.language ?? "";
    if (doc._type === "singlepage") {
      if (doc.parentSlug && lang) tags.add(pageTag(lang, doc.parentSlug));
      // Its title is a breadcrumb label on its children's pages.
      if (doc.hasChildren && lang) tags.add(pageTitlesTag(lang));
      tags.add(FEATURED_PRICING_TAG);
      tags.add(INDEX_FILES_TAG);
    } else if (doc._type === "blog") {
      tags.add(BLOG_LIST_TAG);
      tags.add(INDEX_FILES_TAG);
    } else if (doc._type === "portfolio") {
      tags.add(PORTFOLIO_LIST_TAG);
      tags.add(INDEX_FILES_TAG);
    }
  }

  return Array.from(tags);
}
