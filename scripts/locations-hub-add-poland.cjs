// scripts/locations-hub-add-poland.cjs
//
// Adds the Polish market page to the «Markets» card list on the location hubs
// (/services/locations and /ru/uslugi/lokacii), after the Netherlands, so the
// list stays alphabetical. The EN page was created on 2026-12-04; the RU hub
// linked its page only from a sentence in the text.
//
//   node scripts/locations-hub-add-poland.cjs            dry run
//   node scripts/locations-hub-add-poland.cjs --apply

const path = require("path");
const crypto = require("crypto");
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

const HUBS = [
  { hub: "singlepage-locations", page: "singlepage-seo-poland-market", after: "singlepage-seo-netherlands" },
  { hub: "singlepage-locations.ru", page: "singlepage-seo-poland-market.ru", after: "singlepage-seo-netherlands.ru" },
];

(async () => {
  const ids = HUBS.map((h) => h.hub);
  const drafts = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((i) => `drafts.${i}`) });
  if (drafts.length) {
    console.log(`Aborting: drafts exist, publish or discard them in Studio first: ${drafts.join(", ")}`);
    process.exit(1);
  }
  const tx = client.transaction();
  let n = 0;
  for (const h of HUBS) {
    const d = await client.fetch(`*[_id == $id][0]{_rev, contentBlocks}`, { id: h.hub });
    if (!d) throw new Error(`${h.hub} not found`);
    if (!(await client.fetch(`defined(*[_id == $id][0]._id)`, { id: h.page }))) throw new Error(`${h.page} does not exist`);
    const block = (d.contentBlocks || []).find((b) => b._type === "relatedServicesBlock");
    if (!block) throw new Error(`${h.hub}: no relatedServicesBlock`);
    const items = block.items || [];
    if (items.some((i) => i._ref === h.page)) { console.log(`skip  ${h.hub}: already lists ${h.page}`); continue; }
    const anchor = items.find((i) => i._ref === h.after);
    if (!anchor) throw new Error(`${h.hub}: ${h.after} not in the list`);
    console.log(`${h.hub} «${block.title}»: + ${h.page} after ${h.after}`);
    tx.patch(h.hub, (p) => p.ifRevisionId(d._rev).insert("after", `contentBlocks[_key=="${block._key}"].items[_key=="${anchor._key}"]`,
      [{ _key: crypto.randomBytes(6).toString("hex"), _type: "reference", _ref: h.page }]));
    n++;
  }
  if (!n) return console.log("Nothing to do.");
  if (!APPLY) return console.log(`\nDry run: ${n} hub(s) to change, nothing written. Add --apply to write.`);
  await tx.commit();
  console.log(`\nWritten: ${n} hub(s). The webhook revalidates the pages.`);
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
