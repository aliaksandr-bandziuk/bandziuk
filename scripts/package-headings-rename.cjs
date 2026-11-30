// Package headings (2026-11-29): renames the offer-list headings that open
// with What / Co / Что ("What you get with …", "Co obejmuje …", "Что входит в …")
// to subject + "scope of work" / "zakres prac" / "состав работ", plus six item
// titles of the same shape. Data: scripts/data/package-headings.json.
// The eyebrow above such a block (“What you get”, “Co dostajesz”, “Что вы
// получаете” …) becomes “Scope of work” / “Zakres prac” / “Состав работ”.
// Only a title that still equals the old text is changed. Safe to run twice.
//
//   node scripts/package-headings-rename.cjs            dry run
//   node scripts/package-headings-rename.cjs --apply    writes to Sanity
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const entries = JSON.parse(fs.readFileSync(path.resolve(__dirname, "data/package-headings.json"), "utf8"));

const EYEBROW = { en: "Scope of work", pl: "Zakres prac", ru: "Состав работ" };
const BAD_START = /^(What|Why|Co |Czego|Dlaczego|Что|Почему)/;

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
        _id, "blocks": contentBlocks[_type == "offerListBlock"]{ _key, eyebrow, title, "items": items[]{ _key, title } }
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
    const blocks = doc.blocks || [];
    let target = null;
    if (e.kind === "block") {
      const b = blocks.find((x) => x.title === e.old || x.title === e.new);
      const set = {};
      if (b && b.title === e.old) set[`contentBlocks[_key=="${b._key}"].title`] = e.new;
      if (b && b.eyebrow && BAD_START.test(b.eyebrow)) set[`contentBlocks[_key=="${b._key}"].eyebrow`] = EYEBROW[e.lang];
      if (b && !Object.keys(set).length) {
        done++;
        continue;
      }
      if (b) {
        console.log(`→ ${id}\n    ${b.title === e.old ? `${e.old}\n    ${e.new}` : "(heading already renamed)"}${b.eyebrow && BAD_START.test(b.eyebrow) ? `\n    eyebrow: ${b.eyebrow} → ${EYEBROW[e.lang]}` : ""}`);
        tx.patch(doc._id, (p) => p.set(set));
        n++;
        continue;
      }
    } else {
      for (const b of blocks) {
        const it = (b.items || []).find((x) => x.title === e.old);
        if (it) target = `contentBlocks[_key=="${b._key}"].items[_key=="${it._key}"].title`;
        else if ((b.items || []).some((x) => x.title === e.new)) {
          done++;
          target = "done";
        }
        if (target) break;
      }
      if (target === "done") continue;
    }
    if (!target) {
      skipped.push(`! ${id}: heading not found — “${e.old}”; in Sanity: ${blocks.map((x) => `“${x.title}”`).join(", ") || "no package block"}`);
      continue;
    }
    console.log(`→ ${id}\n    ${e.old}\n    ${e.new}`);
    tx.patch(doc._id, (p) => p.set({ [target]: e.new }));
    n++;
  }
  if (skipped.length) console.log("\n" + skipped.join("\n"));
  console.log(`\n${n} to write, ${done} already renamed, ${skipped.length} skipped.`);
  if (!n) return;
  if (!APPLY) return console.log("Dry run. Run with --apply to write.");
  await tx.commit();
  console.log("Written.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
