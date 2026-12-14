import { timingSafeEqual } from "crypto";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { SANITY_CACHE_TAG } from "@/sanity/sanity.client";
import { tagsForPublish } from "@/lib/cache/publishTags";
import {
  resolveDocumentUrls,
  type IndexNowWebhookPayload,
} from "@/lib/indexnow/resolveUrls";
import { submitToIndexNow } from "@/lib/indexnow/submit";

const TRACKED_TYPES = new Set(["singlepage", "blog", "portfolio"]);

/**
 * Shared-secret check for an incoming Sanity webhook. This is the first
 * authenticated route in the codebase (api/email accepts any body with no
 * check) — written so the header + env-var pattern is reusable by future
 * webhooks, not IndexNow-specific.
 */
function isAuthorized(request: NextRequest): boolean {
  const expected = process.env.INDEXNOW_WEBHOOK_SECRET;
  if (!expected) return false;

  const provided = request.headers.get("authorization") ?? "";
  const expectedHeader = `Bearer ${expected}`;

  const a = Buffer.from(provided);
  const b = Buffer.from(expectedHeader);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: IndexNowWebhookPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // The Sanity webhook is configured with filter !(_id in path("drafts.**"))
  // so autosaves never reach this route — this is a defense-in-depth repeat
  // of that same check, in case the dashboard filter is ever changed.
  if (!payload?._id || payload._id.startsWith("drafts.")) {
    return NextResponse.json(
      { error: "Draft or missing document id" },
      { status: 400 },
    );
  }

  // Refresh before anything else: pages are cached for 30 days and this is
  // how a publish reaches them immediately.
  //
  // Narrow first. A landing page, post, case or index document refreshes only
  // the pages that show it — itself in every language, its parent, the pages
  // that reference it or link to it, the lists it is in (see
  // src/lib/cache/publishTags.ts). Until 14.12.2026 every publish refreshed
  // all ~1000 pages, and bots then regenerated each of them: most of the
  // 1.47M ISR write units of the Nov–Dec billing period. Layout documents
  // (header, footer, form, site defaults, authors...) and anything the lookup
  // cannot place still refresh the whole site. A manual full refresh is a
  // POST with the secret and body {"_id":"manual","_type":"manual"}.
  //
  // Next 16 requires a cache profile. It must be "max", NOT { expire: 0 }:
  // expire: 0 deletes the cached pages, and routes with dynamicParams = false
  // ([...slug], the AI checker) then answer 404 (NoFallbackError) until the
  // next deploy. "max" marks them stale: the first request after a publish gets
  // the old page and triggers regeneration with fresh Sanity data, every later
  // request gets the new one. Verified on a local build, 2026-09-19. The same
  // holds for revalidatePath, which has no profile at all — hence tags.
  let narrowTags: string[] | null = null;
  if (payload._id !== "manual") {
    try {
      narrowTags = await tagsForPublish(payload._id, payload._type);
    } catch (error) {
      console.error(`[revalidate] ${payload._id}: tag lookup failed, refreshing everything`, error);
      narrowTags = null;
    }
  }
  if (narrowTags === null) {
    revalidateTag(SANITY_CACHE_TAG, "max");
  } else {
    for (const tag of narrowTags) revalidateTag(tag, "max");
  }
  const refreshed = narrowTags ?? [SANITY_CACHE_TAG];
  console.log(`[revalidate] ${payload._id} (${payload._type}): ${refreshed.join(", ")}`);

  if (!TRACKED_TYPES.has(payload._type)) {
    return NextResponse.json({ revalidated: refreshed, skipped: true, reason: "type not tracked" });
  }

  const urls = await resolveDocumentUrls(payload);
  if (urls.length === 0) {
    console.log(
      `[indexnow] ${payload._id}: no reachable URL resolved, nothing submitted`,
    );
    return NextResponse.json({ revalidated: refreshed, skipped: true, reason: "no resolvable URL" });
  }

  const results = await submitToIndexNow(urls);
  return NextResponse.json({ revalidated: refreshed, submittedUrls: urls, results });
}
