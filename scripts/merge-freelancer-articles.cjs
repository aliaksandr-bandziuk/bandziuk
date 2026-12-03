// scripts/merge-freelancer-articles.cjs
//
// Two jobs approved by the owner on 2026-12-03, in one script.
//
// 1. Merge the two «freelancer or agency» articles. The July article
//    (/blog/freelancer-vs-agency-web-development + pl/ru) has the search
//    history: 730 impressions at ~25 in three months, including «should i use
//    a freelancer or an agency for my website?» (200). The November article
//    (/blog/freelancer-or-agency-for-your-website + pl/ru) was written for that
//    query, but Google kept showing the old one; the new one got 11
//    impressions. The sections the old article lacks move into it (texts as
//    published, headings reworded, «студия» → «агентство» in Russian), links
//    to the new article are pointed at the old one, and the new URLs get a 301
//    in src/lib/redirects/staticRedirects.mjs.
// 2. Delete the six adult pages (adult SEO and adult website design, en/pl/ru)
//    with their two translation documents.
//
// Run 1 (now):              merge, relink, delete the adult pages.
//   node scripts/merge-freelancer-articles.cjs            dry run
//   node scripts/merge-freelancer-articles.cjs --apply
// Run 2 (after the redirects are deployed): delete the merged article.
//   node scripts/merge-freelancer-articles.cjs --delete-merged            dry run
//   node scripts/merge-freelancer-articles.cjs --delete-merged --apply
//
// Sections and links already in place are skipped, so a second run of either
// step does nothing. Aborts on drafts.

const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply") || process.argv.includes("-apply");
const DELETE_MERGED = process.argv.includes("--delete-merged");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const ADULT = [
  "singlepage-adult-seo", "singlepage-adult-seo.pl", "singlepage-adult-seo.ru",
  "singlepage-adult-website-design", "singlepage-adult-website-design.pl", "singlepage-adult-website-design.ru",
  "singlepage-adult-seo.i18n", "singlepage-adult-website-design.i18n",
];
const MERGED = ["blog-freelancer-or-agency", "blog-freelancer-or-agency.pl", "blog-freelancer-or-agency.ru", "blog-freelancer-or-agency.i18n"];

const URLS = [
  ["/blog/freelancer-or-agency-for-your-website", "/blog/freelancer-vs-agency-web-development"],
  ["/pl/blog/freelancer-czy-agencja-strona-internetowa", "/pl/blog/freelancer-czy-agencja"],
  ["/ru/blog/frilanser-ili-studiya-dlya-saita", "/ru/blog/frilanser-ili-agentstvo"],
];

// target: the old article; source: the new one. Sections are named by the key
// of their H2 in the source text block and land before an H2 of the target.
const PLAN = [
  {
    lang: "en", target: "blog-freelancer-vs-agency", targetText: "1fa7b1ebfbde",
    source: "blog-freelancer-or-agency", sourceText: "a69cd0f595eb", sourceFaq: "dc59d661e5eb",
    set: {
      "seo.metaTitle": ["Freelancer vs Agency for Web Development: Comparison", "Freelancer vs Agency for Your Website: Which Should You Use?"],
      title: ["Freelancer vs Agency for Web Development: Which to Choose", "Freelancer or agency for your website: how to choose for web development and design"],
    },
    top: "Should I use a freelancer or an agency for my website?",
    moves: [
      { h2: "1785c5e744ce", before: "75b3158a93b5", heading: "Freelancer or agency for a B2B website redesign" },
      { h2: "d121cde1859d", before: "75b3158a93b5", heading: "Contract with a freelancer or an agency: who owns the code, the domain and the access" },
    ],
    faqHeading: "Common questions about hiring a freelancer or an agency",
  },
  {
    lang: "pl", target: "blog-freelancer-vs-agency.pl", targetText: "e5b8205b6381",
    source: "blog-freelancer-or-agency.pl", sourceText: "9e9a1ca132e0", sourceFaq: "cf05fd9f87fe",
    top: "Freelancer czy agencja — od czego naprawdę zależy ta decyzja",
    moves: [
      { h2: "9008e68c388d", before: "207f23041447", heading: "Kto faktycznie wykona pracę: podwykonawcy w agencjach i pytanie przed podpisaniem umowy" },
      { h2: "b34b2fe4e08a", before: "d105b01a146c", heading: "Umowa z freelancerem i z agencją: faktura, kod, domena i dostępy" },
      { h2: "2b6268f28c16", before: "d105b01a146c", heading: "Freelancer czy agencja przy przebudowie strony" },
    ],
    faqHeading: "Najczęstsze pytania o wybór między freelancerem a agencją",
  },
  {
    lang: "ru", target: "blog-freelancer-vs-agency.ru", targetText: "6d0123cc61f6",
    source: "blog-freelancer-or-agency.ru", sourceText: "dbfd0dd96acc", sourceFaq: "8916dd05083e",
    top: "Фрилансер или агентство для сайта: от чего на самом деле зависит выбор",
    moves: [
      { h2: "8e93378d5d9a", before: "73307633bfb1", heading: "Подрядчик на сайт в другой стране: валюта, НДС, договор и часовые пояса" },
      { h2: "0a15bd8dc1ba", before: "73307633bfb1", heading: "Фрилансер или агентство для редизайна сайта" },
    ],
    faqHeading: "Частые вопросы о выборе между фрилансером и агентством",
    // The new Russian article says «студия», the old one «агентство».
    replace: [
      ["не между студией и фрилансером", "не между агентством и фрилансером"],
      ["Чем студия отличается от фрилансера?", "Чем агентство отличается от фрилансера?"],
      ["Студия распределяет проект", "Агентство распределяет проект"],
      ["у студии они внутри", "у агентства они внутри"],
      ["Дешевле ли фрилансер, чем студия?", "Дешевле ли фрилансер, чем агентство?"],
      ["надбавка студии", "надбавка агентства"],
      ["что со студией", "что с агентством"],
      // the FAQ block's own title field (not shown on blog pages)
      ["Частые вопросы о выборе между фрилансером и студией", "Частые вопросы о выборе между фрилансером и агентством"],
    ],
  },
];
const OLD_OF = Object.fromEntries(PLAN.map((p) => [p.source, p.target]));

const key = () => crypto.randomBytes(6).toString("hex");
const plain = (b) => (b.children || []).map((c) => c.text).join("");
const isH2 = (b) => b._type === "block" && b.style === "h2";
const byKey = (arr, k) => (arr || []).find((x) => x._key === k);
const get = (obj, p) => p.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const heading = (text) => ({
  _key: key(), _type: "block", style: "h2", markDefs: [],
  children: [{ _key: key(), _type: "span", marks: [], text }],
});

// Fresh keys everywhere; link marks follow their markDefs.
function rekey(v) {
  if (Array.isArray(v)) return v.map(rekey);
  if (!v || typeof v !== "object") return v;
  const out = {};
  const map = {};
  if (Array.isArray(v.markDefs)) for (const m of v.markDefs) map[m._key] = key();
  for (const [k, x] of Object.entries(v)) {
    if (k === "markDefs") out[k] = x.map((m) => ({ ...rekey(m), _key: map[m._key] }));
    else if (k === "children" && v._type === "block")
      out[k] = x.map((c) => ({ ...rekey(c), marks: (c.marks || []).map((m) => map[m] ?? m) }));
    else out[k] = rekey(x);
  }
  if ("_key" in v) out._key = key();
  return out;
}

// Applies [from, to] pairs to every string in a value; returns hit counts.
function replaceAll(v, pairs, hits) {
  if (Array.isArray(v)) return v.map((x) => replaceAll(x, pairs, hits));
  if (typeof v === "string") {
    let s = v;
    pairs.forEach(([f, t], i) => {
      const n = s.split(f).length - 1;
      if (n) { hits[i] += n; s = s.split(f).join(t); }
    });
    return s;
  }
  if (!v || typeof v !== "object") return v;
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "_key" || k === "_type" || k === "href" ? x : replaceAll(x, pairs, hits)]));
}

// Paths of every link mark whose href points at one of the merged URLs.
function linkPaths(v, p, out) {
  if (Array.isArray(v)) return v.forEach((x, i) => linkPaths(x, `${p}[${x && x._key ? `_key=="${x._key}"` : i}]`, out));
  if (!v || typeof v !== "object") return;
  if (typeof v.href === "string") {
    const hit = URLS.find(([from]) => v.href.includes(from));
    if (hit) out.push({ path: `${p}.href`, from: v.href, to: v.href.replace(hit[0], hit[1]) });
  }
  for (const [k, x] of Object.entries(v)) if (k !== "href") linkPaths(x, p ? `${p}.${k}` : k, out);
}

async function checkDrafts(ids) {
  const drafts = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((i) => `drafts.${i}`) });
  if (drafts.length) {
    console.log(`Aborting: drafts exist, publish or discard them in Studio first: ${drafts.join(", ")}`);
    process.exit(1);
  }
}

async function deleteMerged() {
  const sources = MERGED.filter((id) => !id.endsWith(".i18n"));
  const left = await client.fetch(`*[_id in $ids]._id`, { ids: MERGED });
  if (!left.length) return console.log("The merged article is already deleted. Nothing to do.");
  const refs = await client.fetch(`*[references($ids) && !(_id in $all)]._id`, { ids: sources, all: MERGED });
  const all = await client.fetch(`*[_type in ["singlepage","blog","portfolio","homepage"] && !(_id in $all)]`, { all: MERGED });
  const links = all.filter((d) => { const o = []; linkPaths(d.contentBlocks, "", o); return o.length; }).map((d) => d._id);
  if (refs.length || links.length) {
    console.log(`Aborting: still pointing at the merged article — references: ${refs.join(", ") || "none"}; links: ${links.join(", ") || "none"}. Run step 1 first.`);
    process.exit(1);
  }
  console.log(`Delete: ${left.join(", ")}`);
  if (!APPLY) return console.log("\nDry run. Add --apply to delete. Check first that the old URLs answer with a 301.");
  const tx = client.transaction();
  left.forEach((id) => tx.delete(id));
  await tx.commit();
  console.log("Deleted. The new URLs now live only as redirects.");
}

async function main() {
  if (DELETE_MERGED) return deleteMerged();

  const ids = [...new Set([...PLAN.flatMap((p) => [p.target, p.source]), ...ADULT])];
  await checkDrafts(ids);
  const docs = await client.fetch(`*[_id in $ids]`, { ids });
  const doc = (id) => docs.find((d) => d._id === id);

  const patches = []; // { id, rev, op, label }
  const add = (d, label, op) => patches.push({ id: d._id, rev: d._rev, label, op });

  // 1. Merge
  for (const p of PLAN) {
    const t = doc(p.target);
    const s = doc(p.source);
    if (!t) throw new Error(`${p.target} not found`);
    console.log(`\n${p.lang.toUpperCase()}  ${p.target}  ←  ${p.source}`);
    if (!s) { console.log("  source already deleted, skipping the merge"); continue; }
    const tText = byKey(t.contentBlocks, p.targetText);
    const sText = byKey(s.contentBlocks, p.sourceText);
    if (!tText || !sText) throw new Error(`${p.lang}: text block not found`);
    const has = new Set(tText.content.filter(isH2).map(plain));
    const base = `contentBlocks[_key=="${p.targetText}"].content`;
    const hits = (p.replace || []).map(() => 0);
    const moved = [];

    for (const [field, [from, to]] of Object.entries(p.set || {})) {
      const now = get(t, field);
      if (now === to) { console.log(`  skip  ${field}: already new`); continue; }
      if (now !== from) throw new Error(`${p.target} ${field} is «${now}», expected «${from}»`);
      console.log(`  ${field}: «${from}» → «${to}»`);
      add(t, field, (patch) => patch.set({ [field]: to }));
    }

    if (has.has(p.top)) console.log(`  skip  top H2: already there`);
    else {
      const first = tText.content[0];
      console.log(`  H2 at the top: «${p.top}»`);
      add(t, "top H2", (patch) => patch.insert("before", `${base}[_key=="${first._key}"]`, [heading(p.top)]));
    }

    for (const m of p.moves) {
      if (has.has(m.heading)) { console.log(`  skip  «${m.heading}»: already there`); continue; }
      const i = sText.content.findIndex((b) => b._key === m.h2);
      if (i < 0) throw new Error(`${p.source}: H2 ${m.h2} not found`);
      let j = sText.content.findIndex((b, n) => n > i && isH2(b));
      if (j < 0) j = sText.content.length;
      const body = replaceAll(rekey(sText.content.slice(i + 1, j)), p.replace || [], hits);
      moved.push(body);
      const anchor = byKey(tText.content, m.before);
      if (!anchor) throw new Error(`${p.target}: anchor H2 ${m.before} not found`);
      console.log(`  move  «${plain(sText.content[i])}»\n     as «${m.heading}» (${body.length} blocks) before «${plain(anchor)}»`);
      add(t, m.heading, (patch) => patch.insert("before", `${base}[_key=="${m.before}"]`, [heading(m.heading), ...body]));
    }

    if (t.contentBlocks.some((b) => b._type === "faqBlock")) console.log("  skip  FAQ: already there");
    else {
      const faq = byKey(s.contentBlocks, p.sourceFaq);
      if (!faq) throw new Error(`${p.source}: FAQ ${p.sourceFaq} not found`);
      const block = replaceAll(rekey(faq), p.replace || [], hits);
      moved.push(block);
      console.log(`  FAQ   «${p.faqHeading}», ${block.faq.items.length} questions, after the text`);
      add(t, "FAQ heading", (patch) => patch.insert("after", `${base}[-1]`, [heading(p.faqHeading)]));
      add(t, "FAQ block", (patch) => patch.insert("after", `contentBlocks[_key=="${p.targetText}"]`, [block]));
    }

    (p.replace || []).forEach(([f, to], i) => {
      if (hits[i] !== 1) throw new Error(`${p.lang}: «${f}» replaced ${hits[i]} times, expected once`);
      console.log(`  text  «${f}» → «${to}»`);
    });
    if (p.lang === "ru" && /студи/i.test(JSON.stringify(moved))) throw new Error("ru: «студия» is still in the moved text");
  }

  // 2. Point related-article references and text links at the old article
  const sources = PLAN.map((p) => p.source);
  const referers = await client.fetch(
    `*[references($ids) && _type != "translation.metadata" && !(_id in $ids) && !(_id in path("drafts.**"))]{_id, _rev, relatedArticles}`,
    { ids: sources },
  );
  const linkers = await client.fetch(
    `*[_type in ["singlepage","blog","portfolio","homepage"] && !(_id in $ids) && !(_id in path("drafts.**"))]{_id, _rev, contentBlocks}`,
    { ids: sources },
  );
  const relinked = new Map();
  for (const r of referers) {
    const items = r.relatedArticles || [];
    const seen = new Set();
    const next = [];
    for (const it of items) {
      const ref = OLD_OF[it._ref] || it._ref;
      if (seen.has(ref)) continue;
      seen.add(ref);
      next.push(ref === it._ref ? it : { ...it, _ref: ref });
    }
    if (JSON.stringify(next) === JSON.stringify(items)) continue;
    relinked.set(r._id, { rev: r._rev, set: { relatedArticles: next } });
  }
  for (const d of linkers) {
    const out = [];
    linkPaths(d.contentBlocks, "contentBlocks", out);
    if (!out.length) continue;
    if (!relinked.has(d._id)) relinked.set(d._id, { rev: d._rev, set: {} });
    for (const o of out) relinked.get(d._id).set[o.path] = o.to;
  }
  console.log(`\nLinks to the merged article: ${relinked.size} documents`);
  for (const [id, r] of relinked) {
    const what = Object.keys(r.set).map((k) => (k === "relatedArticles" ? "related articles" : `link → ${r.set[k]}`));
    console.log(`  ${id}: ${what.join("; ")}`);
  }

  // 3. Adult pages
  const adultLeft = ADULT.filter((id) => doc(id));
  console.log(`\nDelete (adult pages): ${adultLeft.length ? adultLeft.join(", ") : "already deleted"}`);

  if (!patches.length && !relinked.size && !adultLeft.length) return console.log("\nNothing to do.");
  if (!APPLY) return console.log("\nDry run, nothing written. Add --apply to write.");

  // One insert per patch; the revision guard on the first patch of each
  // document only, since the transaction applies them in order.
  const tx = client.transaction();
  const guarded = new Set();
  for (const p of patches) {
    const first = !guarded.has(p.id);
    guarded.add(p.id);
    tx.patch(p.id, (patch) => p.op(first ? patch.ifRevisionId(p.rev) : patch));
  }
  for (const [id, r] of relinked) {
    if (guarded.has(id)) tx.patch(id, (patch) => patch.set(r.set));
    else tx.patch(id, (patch) => patch.ifRevisionId(r.rev).set(r.set));
  }
  adultLeft.filter((id) => id.endsWith(".i18n")).forEach((id) => tx.delete(id));
  adultLeft.filter((id) => !id.endsWith(".i18n")).forEach((id) => tx.delete(id));
  await tx.commit();
  console.log("\nWritten. Next: commit and push (staticRedirects.mjs carries the 301s), wait for the deploy,");
  console.log("then: node scripts/merge-freelancer-articles.cjs --delete-merged");
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
