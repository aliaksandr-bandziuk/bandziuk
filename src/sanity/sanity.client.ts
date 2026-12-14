// Imported from @sanity/client, not the next-sanity root: the root entry pulls
// Studio and live-preview code into the site bundle.
import { createClient, type QueryParams } from "@sanity/client";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID as string;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET as string;
export const apiVersion = "2023-10-16";
export const token = process.env.SANITY_API_TOKEN;

/**
 * Freshness comes from the Sanity webhook calling revalidateTag(SANITY_CACHE_TAG)
 * on every publish (`/api/indexnow/webhook`). This time-based expiry is only a
 * safety net for document types the webhook does not cover.
 *
 * It used to be 60 seconds. Combined with the token below, that made the
 * homepage, blog posts and the portfolio render on every single request, and
 * every other page re-render once a minute for any visitor or bot: over Vercel's
 * free ISR-write and CPU limits with almost no human traffic (2026-09-15).
 */
// 30 days. It was one day until 14.12.2026: with ~1000 pages and bots crawling
// all of them, a one-day timer alone regenerated the whole site daily.
export const SANITY_REVALIDATE_SECONDS = 2592000;
export const SANITY_CACHE_TAG = "sanity";

/**
 * The token is required, not optional: documents whose _id contains a dot
 * (every translation, e.g. `blog-foo.pl`) are private in Sanity and invisible
 * without it — about half the site.
 *
 * useCdn is off on purpose. Next's data cache already sits in front of every
 * query, so Sanity is only asked when a page regenerates; the API CDN would add
 * a few seconds of staleness right after a publish, exactly when the webhook
 * triggers regeneration, and freeze the old content for a day.
 */
const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token,
  // A static build fetches every page at once, and one failed query stops the
  // whole deploy. The client already retries 429/502/503, but by default for
  // about 3 seconds in total; on 27.10.2026 a short Sanity 503 outlasted that
  // and killed a build. Six retries at 1, 2, 4, 8, 10, 10 s ride out ~35 s.
  maxRetries: 6,
  retryDelay: (attempt: number) => Math.min(1000 * 2 ** attempt, 10_000),
});

type NextFetchOptions = { revalidate?: number | false; tags?: string[] };
type SanityFetchOptions = {
  cache?: RequestCache;
  next?: NextFetchOptions;
  [key: string]: unknown;
};

/**
 * Every query gets an explicit cache lifetime and the shared tag.
 *
 * Explicit matters: Next.js does not cache a fetch that carries an
 * Authorization header unless it is told to, and an uncached fetch turns the
 * whole route dynamic. Pass `{ cache: "no-store" }` for a query that must be
 * fresh (e.g. resolving URLs inside the webhook); it is left untouched.
 */
function withSanityCache(options: SanityFetchOptions = {}): SanityFetchOptions {
  if (options.cache === "no-store") return options;
  // In development every query goes to Sanity fresh. With the production
  // lifetime (a day) an edit made in Studio or by a script stayed invisible on
  // localhost until the .next folder was deleted by hand — the dev server kept
  // serving the copy it had cached. Production keeps the cache and the webhook.
  if (process.env.NODE_ENV === "development") {
    return { ...options, cache: "no-store" };
  }
  const next = options.next ?? {};
  return {
    ...options,
    next: {
      ...next,
      revalidate: SANITY_REVALIDATE_SECONDS,
      tags: Array.from(new Set([...(next.tags ?? []), SANITY_CACHE_TAG])),
    },
  };
}

export const client = {
  fetch<R = any>(query: string, params: QueryParams = {}, options: SanityFetchOptions = {}): Promise<R> {
    return sanityClient.fetch<R>(query, params, withSanityCache(options) as never);
  },
};

// Server code may keep importing urlFor from here; client components must use
// @/sanity/imageUrl directly (see that file).
export { urlFor } from "./imageUrl";

// Settings for Node.js scripts
export const sanityConfig = {
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // scripts need fresh data
  token,
};
