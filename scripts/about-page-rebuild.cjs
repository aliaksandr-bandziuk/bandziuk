// About page rebuild (2026-11-30): the page about the person, EN /about,
// PL /pl/o-mnie, RU /ru/obo-mne. Replaces the hero fields, the meta title and
// description and the whole list of content blocks with the approved ones:
// timeline, work today, facts you can check, four cases (grid), FAQ.
// The old blocks (numbers, reasons, process, the mid-page form, the latest-
// projects block) are dropped; the site-wide contact section stays.
//
// Data: scripts/data/about-page.json (made from the approved texts).
// Cases are found by their address in each language at run time.
//
// Dry run by default; --apply writes all three pages in one transaction.
// Pages with an open draft are skipped (nothing is written then).
//
//   node scripts/about-page-rebuild.cjs
//   node scripts/about-page-rebuild.cjs --apply
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "data/about-page.json"), "utf8"));

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

(async () => {
  const tx = client.transaction();
  let ready = 0;
  let problems = 0;

  for (const [lang, d] of Object.entries(DATA)) {
    const doc = await client.fetch(`*[_id == $id][0]{_id, language, "slug": slug[$lang].current, heading, "blocks": contentBlocks[]._type}`, {
      id: d.docId,
      lang,
    });
    if (!doc) { console.log(`! ${lang}: page ${d.docId} not found`); problems++; continue; }
    if (doc.language !== lang) { console.log(`! ${lang}: page ${d.docId} is in “${doc.language}”`); problems++; continue; }
    const draft = await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${d.docId}` });
    if (draft) { console.log(`! ${lang}/${doc.slug}: open draft — publish or discard it in Studio, then run again`); problems++; continue; }

    // First by the address in this language; a case not found that way is
    // taken as the translation of the same case in English.
    const found = await client.fetch(
      `*[_type == "portfolio" && !(_id in path("drafts.**")) && slug[$lang].current in $slugs]{_id, "s": slug[$lang].current}`,
      { lang, slugs: d.portfolioSlugs },
    );
    const viaEn = await client.fetch(
      `*[_type == "portfolio" && language == "en" && !(_id in path("drafts.**")) && slug.en.current in $slugs]{
        "s": slug.en.current,
        "id": select($lang == "en" => _id, *[_type == "translation.metadata" && references(^._id)][0].translations[_key == $lang][0].value._ref)
      }`,
      { lang, slugs: DATA.en.portfolioSlugs },
    );
    const ids = d.portfolioSlugs.map((s, i) => found.find((f) => f.s === s)?._id ?? viaEn.find((v) => v.s === DATA.en.portfolioSlugs[i])?.id);
    const missing = d.portfolioSlugs.filter((s, i) => !ids[i]);
    if (missing.length) { console.log(`! ${lang}: cases not found by address: ${missing.join(", ")}`); problems++; continue; }

    const blocks = d.blocks.map((b) =>
      b.items === "PORTFOLIO"
        ? { ...b, items: ids.map((id, i) => ({ _key: `${b._key.slice(0, 8)}p${i}`, _type: "reference", _ref: id })) }
        : b,
    );

    console.log(`\n${lang}/${doc.slug}`);
    console.log(`  H1: ${doc.heading}\n   → ${d.fields.heading}`);
    console.log(`  meta title → ${d.fields["seo.metaTitle"]}`);
    console.log(`  blocks: ${(doc.blocks || []).join(", ")}\n   → ${blocks.map((b) => b._type).join(", ")}`);
    console.log(`  cases: ${ids.join(", ")}`);

    tx.patch(d.docId, (p) => p.set({ ...d.fields, contentBlocks: blocks }));
    ready++;
  }

  console.log(`\n${APPLY ? "Writing" : "Would write"} ${ready} of ${Object.keys(DATA).length} pages.`);
  if (problems) {
    console.log("Nothing written: fix the lines marked ! first, so the three languages change together.");
    process.exit(1);
  }
  if (!APPLY) return console.log("Dry run. Add --apply to write.");
  await tx.commit();
  console.log("Done.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
