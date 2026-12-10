// Single source of truth for who this site is about.
//
// Why this exists: a SERP check on 2026-09-12 showed Google resolving the name
// "Aliaksandr Bandziuk" to at least five different people and companies — a
// rower, a transport firm (DP-TRANS.PL), a news item about a namesake, and a
// different developer whose LinkedIn outranked this site's owner for his own
// name. With the entity ambiguous, assistants can't tell which Bandziuk builds
// websites, so they name someone whose entity is clean instead.
//
// The fix is one Person node with a stable @id and an exhaustive sameAs list,
// emitted on every page, that every other schema on the site points at by
// reference rather than redeclaring inline.

export const SITE_URL = "https://www.bandziuk.com";

/** Stable node ids. Everything else references these instead of duplicating. */
export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const PERSON_NAME = "Aliaksandr Bandziuk";

/** Portrait used in the About hero; the Person node's image (2026-11-30). */
export const PERSON_IMAGE_URL =
  "https://cdn.sanity.io/images/x6jc462y/production/f672c00fe2c4d1b2e6dfd5f64d9b65c50f20a3d1-446x559.png";

/** Previously declared only inside the portfolio schema; belongs to the org. */
export const LOGO_URL =
  "https://cdn.sanity.io/images/x6jc462y/production/f070d11f862c00400711d6efca18504713a95c27-772x242.png";

/**
 * Every profile that belongs to this person. sameAs is what lets a search
 * engine merge these into one entity — an incomplete list is the single most
 * common reason entity disambiguation fails, so add new profiles here rather
 * than anywhere else.
 */
export const SAME_AS: string[] = [
  // No Wikidata item: Q141452391 was deleted on 2026-09-14 as not notable.
  // A self-created item is removed again, so do not re-add one until an
  // independent source (press coverage, a conference) makes the person notable.
  // A deleted item in sameAs points the entity graph at nothing.
  // Google Business Profile, verified 2026-09-17, addressed by its Knowledge
  // Graph id rather than the share.google redirect the dashboard hands out.
  "https://www.google.com/search?kgmid=/g/11nw1z00dz",
  "https://www.linkedin.com/in/bandziuk",
  "https://x.com/bandziuk",
  "https://dev.to/aliaksandrbandziuk",
  "https://medium.com/@aliaksandr_bandziuk",
  "https://themanifest.com/company/aliaksandr-bandziuk",
  "https://www.designrush.com/agency/profile/aliaksandr-bandziuk",
  "https://www.sortlist.com/agency/aliaksandr-bandziuk",
  "https://www.oferteo.pl/aliaksandr-bandziuk/firma/7647076",
  "https://www.gowork.pl/aliaksandr-bandziuk,27173802/dane-kontaktowe-firmy",
  "https://useme.com/pl/roles/contractor/aliaksandr-bandziuk,303312/",
  "https://www.hotfrog.pl/company/e5aac5f7932dc9651166af72287fb277",
  "https://www.cylex-polska.pl/firmy/bandziuk-%e2%80%94-web-development---seo-14526654.html",
  // TechBehemoths, published 2026-12-09.
  "https://techbehemoths.com/company/aliaksandr-bandziuk",
  // GitHub profile with README, 2026-12-10.
  "https://github.com/aliaksandr-bandziuk",
  // Crunchbase company profile, 2026-12-10.
  "https://www.crunchbase.com/organization/aliaksandr-bandziuk",
  // Cyprus Procurement provider profile, 2026-12-10.
  "https://www.cyprusprocurement.com/profile/aliaksandrbandziuk",
  // Sanity Exchange community profile, 2026-12-10.
  "https://www.sanity.io/exchange/community/aliaksandr-bandziuk",
];

/** BCP-47 tags for the languages the work is actually delivered in. */
export const KNOWS_LANGUAGE = ["en", "pl", "ru"];

type Graph = Record<string, unknown>;

/**
 * The person. Deliberately carries jobTitle and knowsAbout: those are the
 * fields an assistant reads to decide whether this entity matches a question
 * like "who builds multilingual Next.js sites".
 */
export function personNode(): Graph {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    url: SITE_URL,
    image: PERSON_IMAGE_URL,
    jobTitle: "SEO Consultant and Web Developer",
    description:
      "Independent SEO consultant and web developer. Runs SEO, technical SEO and AI search visibility for businesses in Europe, the UK and the US, and builds multilingual websites on Next.js and headless CMS, without an agency layer.",
    knowsAbout: [
      "Search engine optimization",
      "Technical SEO",
      "International SEO",
      "Generative Engine Optimization",
      "AI search visibility",
      "Structured data",
      "Core Web Vitals",
      "Next.js development",
      "Multilingual websites",
      "Headless CMS",
    ],
    knowsLanguage: KNOWS_LANGUAGE,
    sameAs: SAME_AS,
    worksFor: { "@id": ORG_ID },
  };
}

/**
 * The practice. ProfessionalService rather than Organization because the work
 * is a service business with a stated service area, and that is the type
 * assistants map "who can I hire for X" onto.
 */
export function organizationNode(): Graph {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: PERSON_NAME,
    alternateName: "Bandziuk — SEO & Web Development",
    url: SITE_URL,
    description:
      "SEO, AI search visibility and website development for businesses in Europe. Work in English, Polish and Russian, done by one specialist.",
    logo: { "@type": "ImageObject", url: LOGO_URL },
    image: LOGO_URL,
    founder: { "@id": PERSON_ID },
    employee: { "@id": PERSON_ID },
    knowsLanguage: KNOWS_LANGUAGE,
    sameAs: SAME_AS,
    areaServed: [
      { "@type": "Country", name: "Poland" },
      { "@type": "Country", name: "Cyprus" },
      { "@type": "Place", name: "Europe" },
    ],
    availableLanguage: KNOWS_LANGUAGE,
  };
}

export function webSiteNode(lang: string): Graph {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: PERSON_NAME,
    inLanguage: lang,
    publisher: { "@id": ORG_ID },
  };
}

/** The identity graph emitted once per page, site-wide. */
export function identityGraph(lang: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), organizationNode(), webSiteNode(lang)],
  };
}

/** Reference helpers, so no other file hardcodes an inline Person again. */
export const personRef = () => ({ "@id": PERSON_ID });
export const orgRef = () => ({ "@id": ORG_ID });
