// scripts/stage3-icon-refs.cjs
//
// 07.12.2026. On /pl/oferty/ai-seo-and-geo-optymalizacja four items of the
// offer list (block blk188tx) store iconName as a reference to an old
// «serviceFeature» document instead of an icon name, so no icon renders.
// Replace each reference with the iconName of the document it points to.
// Nothing else changes.
//
// Usage: node scripts/stage3-icon-refs.cjs            dry run
//        node scripts/stage3-icon-refs.cjs --apply

const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const DOC = "3a759a28-4135-4731-a318-cffee1b512f0";
const BLOCK = "blk188tx";

(async () => {
  const doc = await client.getDocument(DOC);
  if (!doc) throw new Error(`${DOC} not found`);
  const block = (doc.contentBlocks || []).find((b) => b._key === BLOCK);
  if (!block) throw new Error(`block ${BLOCK} not found`);
  const set = {};
  for (const it of block.items || []) {
    if (!it || !it.iconName || typeof it.iconName === "string") continue;
    const target = await client.getDocument(it.iconName._ref);
    const name = target && typeof target.iconName === "string" ? target.iconName : null;
    if (!name) throw new Error(`item ${it._key}: referenced ${it.iconName._ref} has no iconName`);
    set[`contentBlocks[_key=="${BLOCK}"].items[_key=="${it._key}"].iconName`] = name;
    console.log(`${it._key}  «${it.title}»  → ${name}`);
  }
  if (!Object.keys(set).length) return console.log("Nothing to fix.");
  if (!APPLY) return console.log("\nDry run. Add --apply to write.");
  await client.patch(DOC).ifRevisionId(doc._rev).set(set).commit();
  console.log("\nWritten.");
})().catch((e) => { console.error(e.message); process.exit(1); });
