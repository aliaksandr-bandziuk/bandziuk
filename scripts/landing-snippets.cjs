// Landing snippets (2026-11-30): the business's card on Google Maps
// (profileCard) and the booking form on a phone (bookingForm), placed inside
// one chapter of a landing's guide. The words come with the snippet, one
// example business per page — the same business as the page's hero.
//
// Data: scripts/data/landing-snippets-<N>.json, entries
//   { lang, slug, h2 (start of the chapter heading), after ("list" | "para:N"), snippet: {...} }
//
// Dry run by default; --apply writes. Running again updates a snippet of the
// same kind already in that chapter (its words are replaced, its place kept).
// Pages with an open draft are skipped.
//
//   node scripts/landing-snippets.cjs 1            (one batch, dry run)
//   node scripts/landing-snippets.cjs 3 4 5        (several batches)
//   node scripts/landing-snippets.cjs all --apply  (every batch; done ones are skipped)
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
// Batches: one or more numbers, or "all" for every data/landing-snippets-<N>.json.
const ARGS = process.argv.slice(2).filter((a) => a !== "--apply");
const DIR = path.join(__dirname, "data");
const FILES = ARGS.includes("all")
  ? fs.readdirSync(DIR).filter((f) => /^landing-snippets-\d+\.json$/.test(f)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)))
  : ARGS.filter((a) => /^\d+$/.test(a)).map((n) => `landing-snippets-${n}.json`);
if (!FILES.length) {
  console.log("Usage: node scripts/landing-snippets.cjs <batch number …|all> [--apply]");
  process.exit(1);
}
const DATA = FILES.flatMap((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")));
const CHUNK = 20; // pages per transaction

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const KINDS = ["profileCard", "bookingForm"];
const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 12);
const text = (b) => (b && Array.isArray(b.children) ? b.children.map((c) => c.text || "").join("") : "");
const norm = (s) => String(s || "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const isPara = (b) => b && b._type === "block" && (b.style || "normal") === "normal" && !b.listItem && text(b).trim() !== "";
const isListItem = (b) => b && b._type === "block" && !!b.listItem;
const isH2 = (b) => b && b._type === "block" && b.style === "h2";

// Sanity needs a _key on every object in an array; stable keys keep re-runs quiet.
function withKeys(snippet, seed) {
  const s = JSON.parse(JSON.stringify(snippet));
  for (const list of ["sections", "fields"]) {
    if (Array.isArray(s[list])) s[list] = s[list].map((o, i) => ({ _key: hash(`${seed}|${list}|${i}`), _type: list === "sections" ? "profileSection" : "formField", ...o }));
  }
  return s;
}
const strip = (n) => {
  const { _key, _type, ...rest } = n || {};
  return JSON.stringify(rest, (k, v) => (k === "_key" ? undefined : v));
};

(async () => {
  let written = 0, same = 0, skipped = 0;
  const patches = [];

  for (const e of DATA) {
    const where = `${e.lang}/${e.slug}`;
    if (!KINDS.includes(e.snippet.kind)) { console.log(`! ${where}: unknown kind ${e.snippet.kind}`); skipped++; continue; }
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]`,
      { lang: e.lang, slug: e.slug },
    );
    if (!doc) { console.log(`! ${where}: page not found`); skipped++; continue; }
    const draft = await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${doc._id}` });
    if (draft) { console.log(`! ${where}: open draft — publish or discard it in Studio, then run again`); skipped++; continue; }

    const blocks = doc.contentBlocks || [];
    const block = blocks.find((b) => b._type === "textContent" && (b.content || []).some((x) => isH2(x) && norm(text(x)).startsWith(norm(e.h2))));
    if (!block) {
      const h2s = blocks.filter((b) => b._type === "textContent").flatMap((b) => (b.content || []).filter(isH2).map(text));
      console.log(`! ${where}: chapter “${e.h2}…” not found. Chapters: ${h2s.map((h) => `“${h}”`).join(", ")}`);
      skipped++;
      continue;
    }

    const content = JSON.parse(JSON.stringify(block.content));
    const start = content.findIndex((b) => isH2(b) && norm(text(b)).startsWith(norm(e.h2)));
    let end = content.findIndex((b, i) => i > start && isH2(b));
    if (end < 0) end = content.length;
    const snippet = withKeys(e.snippet, `${e.lang}|${e.slug}`);

    const existing = content.findIndex((b, i) => i > start && i < end && b._type === "pageSnippet" && b.kind === e.snippet.kind);
    if (existing >= 0) {
      if (strip(content[existing]) === strip(snippet)) { same++; continue; }
      content[existing] = { _key: content[existing]._key, _type: "pageSnippet", ...snippet };
      console.log(`~ ${where}: ${e.snippet.kind} updated in “${e.h2}…”`);
    } else {
      let at = -1;
      if (e.after === "list") {
        const items = content.slice(start, end).map((b, i) => (isListItem(b) ? start + i : -1)).filter((i) => i >= 0);
        if (items.length) at = items[items.length - 1] + 1;
      } else {
        const n = Number(String(e.after).split(":")[1] || 1);
        const paras = content.map((b, i) => (i > start && i < end && isPara(b) ? i : -1)).filter((i) => i >= 0);
        if (paras.length >= n) at = paras[n - 1] + 1;
      }
      if (at < 0) { console.log(`! ${where}: “${e.after}” not found in “${e.h2}…”`); skipped++; continue; }
      content.splice(at, 0, { _key: hash(`${e.lang}|${e.slug}|${e.snippet.kind}`), _type: "pageSnippet", ...snippet });
      console.log(`+ ${where}: ${e.snippet.kind} in “${e.h2}…” (after ${e.after})`);
    }

    patches.push({ id: doc._id, path: `contentBlocks[_key=="${block._key}"].content`, content });
    written++;
  }

  console.log(`\n${APPLY ? "Written" : "Would write"}: ${written} pages. Already up to date: ${same}. Skipped: ${skipped}.`);
  if (!written) return;
  if (!APPLY) return console.log("Dry run. Add --apply to write.");
  for (let i = 0; i < patches.length; i += CHUNK) {
    const tx = client.transaction();
    for (const p of patches.slice(i, i + CHUNK)) tx.patch(p.id, (q) => q.set({ [p.path]: p.content }));
    await tx.commit();
    console.log(`  written ${Math.min(i + CHUNK, patches.length)} of ${patches.length}`);
  }
  console.log("Done.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
