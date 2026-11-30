// Service-page heading sweep (2026-11-30): section headings that opened with
// What/Why/Co/Czego/Dlaczego/Что/Почему/Зачем are renamed to a question on
// Which/Jakie/Какие (scope blocks) or a plain statement with the subject and
// keyword (reason blocks). FAQ questions are not touched.
//
// Data: scripts/data/service-headings.json, entries
//   { lang, slug, kind, key, bkey?, ikey?, old, new }
// kind: gridBlock.title | benefitsBlock.title | serviceFeaturesBlock.title |
//       offerListBlock.eyebrow | gridBlock.item | text.h2 | text.h3
//
// Dry run by default; --apply writes. Safe to run twice: a field that already
// holds the new text is skipped. Pages with an open draft are skipped.
//
//   node scripts/service-headings-rename.cjs
//   node scripts/service-headings-rename.cjs --apply
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "data/service-headings.json"), "utf8"));
const Q = `*[_type=="singlepage" && language==$lang && slug[$lang].current==$slug && !(_id in path("drafts.**"))][0]`;
const norm = (s) => String(s || "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const ptText = (b) => (b && b.children ? b.children.map((c) => c.text || "").join("") : "");

(async () => {
  const bySlug = new Map();
  for (const e of DATA) {
    const k = `${e.lang}|${e.slug}`;
    if (!bySlug.has(k)) bySlug.set(k, []);
    bySlug.get(k).push(e);
  }

  let written = 0, same = 0, skipped = 0, pages = 0;
  for (const [k, entries] of bySlug) {
    const [lang, slug] = k.split("|");
    const doc = await client.fetch(Q, { lang, slug });
    if (!doc) { console.log(`SKIP ${lang}/${slug}: page not found`); skipped += entries.length; continue; }
    const draft = await client.fetch(`*[_id==$id][0]._id`, { id: `drafts.${doc._id}` });
    if (draft) { console.log(`SKIP ${lang}/${slug}: open draft, publish or discard it first`); skipped += entries.length; continue; }

    const set = {};
    for (const e of entries) {
      const block = (doc.contentBlocks || []).find((b) => b._key === e.key);
      if (!block) { console.log(`SKIP ${lang}/${slug}: block ${e.key} not found ("${e.old}")`); skipped++; continue; }
      const base = `contentBlocks[_key=="${e.key}"]`;

      if (e.kind === "text.h2" || e.kind === "text.h3") {
        const pt = (block.content || []).find((c) => c._key === e.bkey);
        const cur = ptText(pt);
        if (norm(cur) === norm(e.new)) { same++; continue; }
        if (!pt || norm(cur) !== norm(e.old)) { console.log(`SKIP ${lang}/${slug}: heading is now "${cur}"`); skipped++; continue; }
        const first = pt.children[0] || {};
        set[`${base}.content[_key=="${e.bkey}"].children`] = [
          { _key: first._key || `${e.bkey}s0`, _type: "span", marks: [], text: e.new },
        ];
      } else if (e.kind === "gridBlock.item") {
        const item = (block.items || []).find((i) => i._key === e.ikey);
        const cur = item && item.title;
        if (norm(cur) === norm(e.new)) { same++; continue; }
        if (!item || norm(cur) !== norm(e.old)) { console.log(`SKIP ${lang}/${slug}: item is now "${cur}"`); skipped++; continue; }
        set[`${base}.items[_key=="${e.ikey}"].title`] = e.new;
      } else {
        const field = e.kind.endsWith(".eyebrow") ? "eyebrow" : "title";
        const cur = block[field];
        if (norm(cur) === norm(e.new)) { same++; continue; }
        if (norm(cur) !== norm(e.old)) { console.log(`SKIP ${lang}/${slug}: ${field} is now "${cur}"`); skipped++; continue; }
        set[`${base}.${field}`] = e.new;
      }
      console.log(`${lang}/${slug}: "${e.old}" -> "${e.new}"`);
    }

    const n = Object.keys(set).length;
    if (!n) continue;
    pages++;
    if (APPLY) await client.patch(doc._id).set(set).commit();
    written += n;
  }

  console.log(`\n${APPLY ? "Written" : "Would write"}: ${written} headings on ${pages} pages. Already done: ${same}. Skipped: ${skipped}.`);
  if (!APPLY) console.log("Dry run. Add --apply to write.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
