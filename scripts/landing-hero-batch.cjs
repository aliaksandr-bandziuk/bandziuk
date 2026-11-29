// Industry landings, stage 2 (2026-11-29): writes the first-screen example
// (heroVisual "site" + heroSite, or "serp" + heroSerp) from a batch file in
// scripts/data/. One entry per page and language; a fictional business on
// .example in the page's own language and market. Only these hero fields are
// set; the page text is not touched. Safe to run twice.
//
//   node scripts/landing-hero-batch.cjs scripts/data/landing-heroes-1.json           dry run
//   node scripts/landing-hero-batch.cjs scripts/data/landing-heroes-1.json --apply   writes to Sanity
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const file = process.argv.slice(2).find((a) => a.endsWith(".json"));
if (!file) {
  console.error("Give the batch file: node scripts/landing-hero-batch.cjs scripts/data/landing-heroes-1.json");
  process.exit(1);
}
const entries = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), file), "utf8"));

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

(async () => {
  const tx = client.transaction();
  let n = 0;
  let skipped = 0;
  for (const e of entries) {
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]{ _id, title, heroLayout, pageType, heroVisual, heroSite, heroSerp }`,
      { lang: e.lang, slug: e.slug },
    );
    const id = `${e.lang}/${e.slug}`;
    if (!doc) {
      console.log(`! not found: ${id}`);
      skipped++;
      continue;
    }
    if (doc.heroLayout !== "landing" || doc.pageType !== "page") {
      console.log(`! ${id}: not an industry landing (heroLayout ${doc.heroLayout}, pageType ${doc.pageType})`);
      skipped++;
      continue;
    }
    const draft = await client.fetch(`*[_id == $id][0]{_id}`, { id: `drafts.${doc._id}` });
    if (draft) {
      console.log(`! ${id}: a draft exists — publish or discard it in Studio, then run again`);
      skipped++;
      continue;
    }
    const field = e.set.heroVisual === "site" ? "heroSite" : "heroSerp";
    if (doc.heroVisual === e.set.heroVisual && same(doc[field], e.set[field])) {
      console.log(`· ${id}: already set`);
      continue;
    }
    console.log(`→ ${id.padEnd(58)} ${e.set.heroVisual.padEnd(5)} ${e.set[field].brand}`);
    tx.patch(doc._id, (p) => p.set(e.set));
    n++;
  }
  console.log(`\n${n} to write, ${skipped} skipped.`);
  if (!n) return;
  if (!APPLY) return console.log("Dry run. Run with --apply to write.");
  await tx.commit();
  console.log("Written.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
