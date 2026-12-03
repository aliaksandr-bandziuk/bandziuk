// scripts/startup-seo-headings.cjs
//
// /seo-for-startups: 245 impressions at ~19 in three months (GSC to 03.12.2026),
// most of them for the consultant wording — «startup seo consultant» 101 @15.6,
// «ai seo consultant for startups» 33 @14.9, «seo consultant(s) for startups»
// 28 — while the H1 read just «SEO for Startups». Approved by the owner on
// 2026-12-03: meta title and H1 take the consultant and services wording, the
// AI H2 takes «AI SEO consultant for startups». The fixture
// src/dev-fixtures/seo-for-startups.en.ts carries the same text.
//
// Each edit checks the current text: already new → skipped; neither → stop.
//   node scripts/startup-seo-headings.cjs            dry run
//   node scripts/startup-seo-headings.cjs --apply

const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply") || process.argv.includes("-apply");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const ID = "singlepage-seo-for-startups";
const EDITS = [
  { label: "meta title", path: "seo.metaTitle",
    from: "SEO Consultant for Early-Stage Startups | Bandziuk",
    to: "Startup SEO Consultant: SEO Services for Startups | Bandziuk" },
  // The first H1 (74 characters, «SEO consultant for startups: SEO services for
  // early-stage and tech startups») ran to five lines and pushed the hero
  // buttons below the first screen; shortened the same day.
  { label: "H1", path: "heading",
    from: "SEO consultant for startups: SEO services for early-stage and tech startups",
    to: "SEO consultant for early-stage and tech startups" },
  { label: "H2", block: ["b0008tw", "h0008w5"],
    from: "AI search optimization for startups: how ChatGPT, Perplexity and Gemini shortlist tools (GEO, AEO)",
    to: "AI SEO consultant for startups: how ChatGPT, Perplexity and Gemini shortlist tools (GEO, AEO)" },
];

const get = (obj, p) => p.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const byKey = (arr, k) => (arr || []).find((x) => x._key === k);

(async () => {
  if (await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${ID}` })) {
    console.log("Aborting: the page has an open draft, publish or discard it in Studio first");
    process.exit(1);
  }
  const d = await client.fetch(`*[_id == $id][0]`, { id: ID });
  if (!d) throw new Error(`${ID} not found`);
  const set = {};
  for (const e of EDITS) {
    let now, p;
    if (e.path) { now = get(d, e.path); p = e.path; }
    else {
      const [bk, hk] = e.block;
      const h = byKey(byKey(d.contentBlocks, bk)?.content, hk);
      if (!h || h.children.length !== 1) throw new Error(`${e.label}: heading ${bk}/${hk} not found or split into spans`);
      now = h.children[0].text;
      p = `contentBlocks[_key=="${bk}"].content[_key=="${hk}"].children[_key=="${h.children[0]._key}"].text`;
    }
    if (now === e.to) { console.log(`skip  ${e.label}: already new`); continue; }
    if (now !== e.from) throw new Error(`${e.label} is «${now}», expected «${e.from}» — changed in Studio, check by hand`);
    console.log(`${e.label}\n    «${e.from}»\n  → «${e.to}»`);
    set[p] = e.to;
  }
  if (!Object.keys(set).length) return console.log("Nothing to do.");
  if (!APPLY) return console.log("\nDry run, nothing written. Add --apply to write.");
  await client.patch(ID).ifRevisionId(d._rev).set(set).commit();
  console.log("\nWritten. The webhook revalidates the page.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
