// Answers under the package headings (2026-11-29): one or two sentences under
// the question-style H2 of the offer-list block, written from that block's own
// rows and prices. The block is found by its heading, old or new, so this runs
// before or after package-headings-rename.cjs, and the heading is set to the
// batch's question when it differs. Safe to run twice.
//
//   node scripts/package-answers.cjs scripts/data/package-answers-1.json           dry run
//   node scripts/package-answers.cjs scripts/data/package-answers-1.json --apply   writes to Sanity
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const file = process.argv.slice(2).find((a) => a.endsWith(".json"));
if (!file) {
  console.error("Give the batch file: node scripts/package-answers.cjs scripts/data/package-answers-1.json");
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

(async () => {
  const tx = client.transaction();
  let n = 0;
  let done = 0;
  const skipped = [];
  for (const e of entries) {
    const id = `${e.lang}/${e.slug}`;
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]{
        _id, "blocks": contentBlocks[_type == "offerListBlock"]{ _key, title, answer }
      }`,
      { lang: e.lang, slug: e.slug },
    );
    if (!doc) {
      skipped.push(`! not found: ${id}`);
      continue;
    }
    const draft = await client.fetch(`*[_id == $id][0]{_id}`, { id: `drafts.${doc._id}` });
    if (draft) {
      skipped.push(`! ${id}: a draft exists — publish or discard it in Studio, then run again`);
      continue;
    }
    const b = (doc.blocks || []).find((x) => x.title === e.old || x.title === e.heading);
    if (!b) {
      skipped.push(`! ${id}: package block not found — “${e.heading}”; in Sanity: ${(doc.blocks || []).map((x) => `“${x.title}”`).join(", ") || "no package block"}`);
      continue;
    }
    const set = {};
    if (b.answer !== e.answer) set[`contentBlocks[_key=="${b._key}"].answer`] = e.answer;
    if (e.heading && b.title !== e.heading) set[`contentBlocks[_key=="${b._key}"].title`] = e.heading;
    if (!Object.keys(set).length) {
      done++;
      continue;
    }
    console.log(`→ ${id}${b.title !== e.heading ? `\n    heading: ${e.heading}` : ""}\n    ${e.answer}`);
    tx.patch(doc._id, (p) => p.set(set));
    n++;
  }
  if (skipped.length) console.log("\n" + skipped.join("\n"));
  console.log(`\n${n} to write, ${done} already set, ${skipped.length} skipped.`);
  if (!n) return;
  if (!APPLY) return console.log("Dry run. Run with --apply to write.");
  await tx.commit();
  console.log("Written.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
