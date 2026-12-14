/**
 * Cache tags that let one publish refresh only the pages that show the
 * published document, instead of the whole site.
 *
 * Every Sanity fetch still carries SANITY_CACHE_TAG ("sanity"), so a full
 * refresh stays possible (layout documents, the manual refresh). On top of
 * that, the queries below carry a narrower tag. A page stored in the ISR cache
 * remembers the tags of every fetch it made, so marking one of these tags
 * stale regenerates exactly the pages whose render used that query — the
 * page itself, every page that shows its card or title, the lists it is in.
 *
 * Why tags and not revalidatePath: in Next 16 revalidatePath expires the page
 * immediately (no "max" profile). On [...slug], which has dynamicParams =
 * false, an expired page answers 404 until the next deploy — the same failure
 * described at revalidateTag in /api/indexnow/webhook. Tags take "max": the
 * page is served once more as it was and regenerated with fresh data.
 *
 * Measured before the change (Vercel, 12.11–12.12.2026): 1.47M ISR write
 * units in a month, most of them from full-site refreshes after publishes.
 */

/** One landing/service page (singlepage) by its own slug in one language. */
export const pageTag = (lang: string, slug: string) => `sp:${lang}:${slug}`;
/** One blog post by slug in one language. */
export const blogTag = (lang: string, slug: string) => `blog:${lang}:${slug}`;
/** One portfolio case by slug in one language. */
export const caseTag = (lang: string, slug: string) => `case:${lang}:${slug}`;
/** The homepage document of one language (also feeds reviews on landing pages). */
export const homeTag = (lang: string) => `home:${lang}`;
/** The blog index document (title, intro) of one language. */
export const blogPageTag = (lang: string) => `blogpage:${lang}`;
/** The portfolio index document of one language. */
export const portfolioPageTag = (lang: string) => `portfoliopage:${lang}`;

/** Every query that lists blog posts by type (index, pagination, sitemap). */
export const BLOG_LIST_TAG = "list:blog";
/** Every query that lists portfolio cases by type (latest four, index, sitemap). */
export const PORTFOLIO_LIST_TAG = "list:portfolio";
/** Homepage pricing, picked by a type query over all landing pages. */
export const FEATURED_PRICING_TAG = "list:featured-pricing";
/** Breadcrumb titles of all landing pages in one language. */
export const pageTitlesTag = (lang: string) => `list:page-titles:${lang}`;
/** sitemap and llms.txt: they list everything and carry lastmod. */
export const INDEX_FILES_TAG = "index-files";
