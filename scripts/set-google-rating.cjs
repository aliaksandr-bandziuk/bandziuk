// Google reviews badge (footer and over the reviews slider): sets the rating,
// the number of reviews and the link in Site Defaults (_id "site-defaults"),
// one place for all three languages. Run again whenever a review is added,
// or edit "Google reviews" in Site Defaults in Studio.
//
//   node scripts/set-google-rating.cjs --rating 5 --count 4
//   node scripts/set-google-rating.cjs --rating 5 --count 4 --apply
//
// --url sets the link; without it the Google Business Profile link stays (or
// is set to the knowledge panel link on the first run). Dry run by default.
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const APPLY = process.argv.includes("--apply");
const DEFAULT_URL = "https://www.google.com/search?kgmid=/g/11nw1z00dz&q=Aliaksandr+Bandziuk";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

(async () => {
  const rating = Number(String(arg("rating") ?? "").replace(",", "."));
  const count = Number(arg("count"));
  if (!(rating >= 1 && rating <= 5) || !Number.isInteger(count) || count < 0) {
    console.log("Usage: node scripts/set-google-rating.cjs --rating 5 --count 4 [--url <link>] [--apply]");
    process.exit(1);
  }
  const doc = await client.fetch(`*[_id == "site-defaults"][0]{_id, googleRating}`);
  if (!doc) { console.log('! Site Defaults ("site-defaults") not found'); process.exit(1); }
  if (await client.fetch(`*[_id == "drafts.site-defaults"][0]._id`)) {
    console.log("! Site Defaults has an open draft — publish or discard it in Studio, then run again");
    process.exit(1);
  }
  const next = { rating, count, url: arg("url") || doc.googleRating?.url || DEFAULT_URL };
  console.log(`Google reviews: ${JSON.stringify(doc.googleRating ?? null)}\n             → ${JSON.stringify(next)}`);
  if (!APPLY) { console.log("Dry run. Run with --apply to write it."); return; }
  await client.patch("site-defaults").set({ googleRating: next }).commit();
  console.log("Done.");
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
