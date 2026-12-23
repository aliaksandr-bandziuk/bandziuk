// scripts/ru-medspa-worldwide-2026-12-23.cjs
//
// Owner's decision of 23.12.2026: Russian pages are not tied to distant countries
// (he works from Warsaw, with clients anywhere) and 2GIS is no longer named. This
// reverses, for this page, the decision of 29.10.2026 recorded in
// scripts/replace-2gis.cjs. First page: ru prodvizhenie-kliniki-kosmetologii —
// 2GIS, Kazakhstan, UAE, Israel, Georgia and Cyprus as target markets removed,
// examples set in Warsaw. Also three headings that started with What / Czego.
//
// Edits are exact fragments from scripts/data/ru-medspa-worldwide-2026-12-23.json,
// keyed by document _id: [from, to, expected matches = 1, "whole" = whole string only].
// After editing, the script refuses to write if the Russian page still names 2GIS or
// one of the removed markets (Cyprus in the portfolio sentence is allowed).
//
//   node scripts/ru-medspa-worldwide-2026-12-23.cjs           dry run
//   node scripts/ru-medspa-worldwide-2026-12-23.cjs --apply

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

const TOKEN = /2\s?-?GIS|2\s?ГИС|Казахстан|Алмат|Астан|Сатпаева|Дубай|ОАЭ|Израил|Тель-Авив|Тбилиси|Грузи|Лимассол|Берлин|Германи/gi;
const TOKEN_ALLOW = /платформа элитной недвижимости на Кипре/;
const SKIP_KEYS = new Set(["_id", "_rev", "_key", "_type", "_ref", "language", "slug"]);
const DATA = require("./data/ru-medspa-worldwide-2026-12-23.json");
const PAGES = Object.keys(DATA);
const EDITS = Object.fromEntries(PAGES.map((id) => [id, DATA[id].edits]));
const CHECK = new Set(["singlepage-med-spa-seo.ru"]);

const counts = {}; // "slug::fragment" → how many strings it matched
const changes = [];

function transform(node, slug, key) {
  if (node == null) return node;
  if (typeof node === "string") {
    let out = node;
    for (const [from, to, , mode] of EDITS[slug]) {
      if (mode === "whole" ? out !== from : !out.includes(from)) continue;
      const k = `${slug}::${from}`;
      counts[k] = (counts[k] || 0) + 1;
      out = mode === "whole" ? to : out.split(from).join(to);
    }
    if (out !== node) changes.push({ slug, key, from: node, to: out });
    return out;
  }
  if (Array.isArray(node)) return node.map((v) => transform(v, slug, key));
  if (typeof node === "object") {
    const o = {};
    for (const [k, v] of Object.entries(node)) o[k] = SKIP_KEYS.has(k) ? v : transform(v, slug, k);
    return o;
  }
  return node;
}

function survivors(node, out, key) {
  if (node == null) return;
  if (typeof node === "string") { TOKEN.lastIndex = 0; if (TOKEN.test(node) && !TOKEN_ALLOW.test(node)) out.push({ key, text: node }); TOKEN.lastIndex = 0; return; }
  if (Array.isArray(node)) { node.forEach((v) => survivors(v, out, key)); return; }
  if (typeof node === "object") for (const [k, v] of Object.entries(node)) if (!SKIP_KEYS.has(k)) survivors(v, out, k);
}

const clip = (s, n = 230) => (s.length <= n ? s : s.slice(0, n) + ` …[+${s.length - n}]`);

(async () => {
  if (!process.env.SANITY_API_TOKEN) throw new Error("SANITY_API_TOKEN missing");
  const patches = [];
  const left = [];

  for (const slug of PAGES) {
    const doc = await client.fetch(`*[_id == $id][0]`, { id: slug });
    if (!doc) { console.log(`Aborting — document ${slug} not found.`); process.exit(1); }
    const draft = await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${doc._id}` });
    if (draft) { console.log(`Aborting — draft exists for ${doc._id}; publish or discard it first.`); process.exit(1); }

    const changedFields = {};
    const transformed = {};
    for (const [k, v] of Object.entries(doc)) {
      if (SKIP_KEYS.has(k)) { transformed[k] = v; continue; }
      const out = transform(v, slug, k);
      transformed[k] = out;
      if (JSON.stringify(out) !== JSON.stringify(v)) changedFields[k] = out;
    }

    // Anything still naming 2GIS on a page we are cleaning is a fragment I missed.
    const rest = [];
    if (CHECK.has(slug)) survivors(transformed, rest);
    for (const r of rest) left.push({ slug, ...r });

    if (changedFields.seo?.metaDescription) {
      const n = changedFields.seo.metaDescription.length;
      if (n > 160) console.log(`!  ${slug}: meta description now ${n} chars`);
    }
    if (Object.keys(changedFields).length) patches.push({ id: doc._id, rev: doc._rev, slug, fields: changedFields });
  }

  console.log(`${changes.length} string(s) changed across ${patches.length} page(s)\n`);
  for (const c of changes) {
    console.log(`── ${DATA[c.slug].label}  (${c.key})`);
    console.log(`   −  ${clip(c.from)}`);
    console.log(`   +  ${clip(c.to)}`);
  }

  // Every fragment must match the number of strings it is declared to match — once,
  // unless a third element says otherwise. Fewer means the text moved on; more means
  // the fragment is not specific enough to be safe.
  let bad = 0;
  for (const slug of PAGES) {
    for (const [from, , want = 1] of EDITS[slug]) {
      const n = counts[`${slug}::${from}`] || 0;
      if (n !== want) { console.log(`!  ${slug}: fragment matched ${n} time(s), expected ${want}: «${clip(from, 90)}»`); bad++; }
    }
  }

  if (left.length) {
    console.log(`\n!! ${left.length} mention(s) of 2GIS or removed markets still on the page — fragments not covered above:`);
    for (const l of left) console.log(`   ${DATA[l.slug].label} (${l.key})\n      ${clip(l.text, 300)}`);
  }

  if (bad || left.length) { console.log(`\nNot writing: fix the fragments above first.`); process.exit(1); }
  if (!patches.length) return console.log("\nNothing to do — already clean.");
  if (!APPLY) return console.log(`\nDry run — ${patches.length} page(s) would be written. Add --apply.`);

  const tx = client.transaction();
  for (const p of patches) tx.patch(p.id, (q) => q.ifRevisionId(p.rev).set(p.fields));
  await tx.commit();
  console.log(`\nWritten: ${patches.map((p) => DATA[p.slug].label).join(", ")}`);
  console.log("The webhook revalidates these pages; no redeploy needed for text changes.");
})().catch((e) => { console.error("\n" + (e.message || e)); process.exit(1); });
