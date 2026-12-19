// scripts/apply-portfolio-rewrite.cjs
//
// Writes the approved portfolio texts of December 2026 (EN, PL, RU) to Sanity.
// Source: scripts/data/portfolio-rewrite-2026-12.json, built from
// "Claude outputs/portfolio-texts/portfolio-texts-2026-12-18.md".
//
//  - mode "full":  the case is rewritten whole — card title, H1, meta, excerpt,
//                  industry, card tags, brief, section headings, Problem / Goal /
//                  Results / Work done and the long read. Screenshots, preview,
//                  technologies, client, services and website stay as they are.
//  - mode "patch": strong cases keep their text; only the new fields (brief,
//                  section headings, sometimes H1 / excerpt / tags) are set and
//                  exact replacements are made: H3 renames, sentence
//                  replacements, new section bodies, one inserted section and
//                  link fixes. Every replacement must match exactly once, or the
//                  document is skipped.
//  - every case:   categories, featured, series and related service pages
//                  (resolved per language through translation.metadata).
//  - portfolioPage: meta and all list-page texts in three languages.
//
// The PL and RU documents are found through translation.metadata of the EN
// document. Each document is patched with ifRevisionId, so an edit made in
// Studio after the dry run makes the write fail instead of overwriting it.
//
//   node scripts/apply-portfolio-rewrite.cjs          → dry run: summary + checks,
//                                                       full preview in "Claude outputs/"
//   node scripts/apply-portfolio-rewrite.cjs --apply  → writes
//   --data <file in scripts/data>                      → another data file (default:
//                                                       portfolio-rewrite-2026-12.json); a file
//                                                       without "page" leaves /portfolio as is
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});
const APPLY = process.argv.includes("--apply");
const dataArg = process.argv.indexOf("--data");
const DATA_FILE = dataArg > 0 ? process.argv[dataArg + 1] : "portfolio-rewrite-2026-12.json";
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "data", DATA_FILE), "utf8"));
DATA.cases = DATA.cases || {};
DATA.meta = DATA.meta || {};
const OUT = path.resolve(__dirname, "../Claude outputs");
const LANGS = ["en", "pl", "ru"];

// ---------- Portable Text helpers ----------
const key = () => crypto.randomBytes(6).toString("hex");
const span = (text, marks = []) => ({ _type: "span", _key: key(), text, marks });
const block = (text, style = "normal", bullet = false) => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [],
  children: [span(text)],
  ...(bullet ? { listItem: "bullet", level: 1 } : {}),
});
// "- text" is a bullet, any other line a paragraph.
const lines = (arr) => (arr || []).map((l) => (l.startsWith("- ") ? block(l.slice(2), "normal", true) : block(l)));
const section = (h, paras) => ({
  _type: "textContent",
  _key: key(),
  textAlign: "left",
  content: [block(h, "h3"), ...paras.map((p) => block(p))],
});
const textOf = (b) => (b.children || []).map((c) => c.text || "").join("");
function allBlocks(challenges, mainContent) {
  const out = [];
  for (const k of ["problem", "task", "results", "workDone"]) for (const b of challenges?.[k] || []) out.push(b);
  for (const it of mainContent || []) for (const b of it.content || []) out.push(b);
  return out.filter((b) => b._type === "block");
}
// Wraps the only occurrence of `anchor` in a link. Returns an error string or null.
function addLink(blocks, anchor, href) {
  const hits = [];
  for (const b of blocks) b.children.forEach((c, i) => { if ((c.text || "").includes(anchor)) hits.push([b, i]); });
  if (hits.length !== 1) return `link anchor «${anchor}» found ${hits.length}×`;
  const [b, i] = hits[0];
  const c = b.children[i];
  const at = c.text.indexOf(anchor);
  const mk = key();
  b.markDefs = [...(b.markDefs || []), { _type: "link", _key: mk, href }];
  const parts = [
    at > 0 && span(c.text.slice(0, at), c.marks),
    span(anchor, [...(c.marks || []), mk]),
    at + anchor.length < c.text.length && span(c.text.slice(at + anchor.length), c.marks),
  ].filter(Boolean);
  b.children.splice(i, 1, ...parts);
  return null;
}

// ---------- checks on the final text ----------
const BANNED = /honest|uczciw|честн|Russia(?!n)|Rosj|Росси/i;
const BAD_START = /^(What|Why|Почему|Что|Dlaczego|Co |Czego|Зачем|Чего)\b/;
function checks(lang, f) {
  const w = [];
  const heads = [f.title, f.fullTitle, ...Object.values(f.sectionTitles || {}), ...(f.h3s || [])].filter(Boolean);
  for (const h of heads) if (BAD_START.test(h)) w.push(`heading starts with a question word: «${h}»`);
  if (f.metaTitle && f.metaTitle.length > 60) w.push(`meta title ${f.metaTitle.length} > 60`);
  if (f.metaDescription && f.metaDescription.length > 160) w.push(`meta description ${f.metaDescription.length} > 160`);
  if (f.metaTitle && f.metaTitle === f.fullTitle) w.push("meta title = H1");
  if (f.excerpt && f.excerpt.length > 400) w.push(`excerpt ${f.excerpt.length} > 400`);
  for (const t of f.allText || []) {
    const m = t.match(BANNED);
    if (m) w.push(`word «${m[0]}» in: «${t.slice(Math.max(0, m.index - 50), m.index + 60)}»`);
  }
  return w;
}

// ---------- document lookup ----------
async function group(slug) {
  const en = await client.fetch(
    `*[_type == "portfolio" && language == "en" && slug.en.current == $slug && !(_id in path("drafts.**"))][0]._id`,
    { slug },
  );
  if (!en) return null;
  const docs = await client.fetch(
    `*[_type == "translation.metadata" && references($id)][0].translations[].value->`,
    { id: en },
  );
  const all = docs && docs.length ? docs : [await client.fetch(`*[_id == $id][0]`, { id: en })];
  return Object.fromEntries(all.filter(Boolean).map((d) => [d.language, d]));
}
async function relatedIds(paths) {
  // EN path "services/x" → EN singlepage → its translations
  const res = {};
  for (const p of paths) {
    const segs = p.split("/");
    const slug = segs[segs.length - 1];
    const parent = segs.length > 1 ? segs[segs.length - 2] : null;
    const en = await client.fetch(
      `*[_type == "singlepage" && language == "en" && slug.en.current == $slug && !(_id in path("drafts.**"))
         && select($parent == null => !defined(parentPage), parentPage->slug.en.current == $parent)]{ _id, title }`,
      { slug, parent },
    );
    if (en.length !== 1) { res[p] = { error: `${en.length} EN pages for ${p}` }; continue; }
    const tr = await client.fetch(
      `*[_type == "translation.metadata" && references($id)][0].translations[].value->{ _id, language, title }`,
      { id: en[0]._id },
    );
    res[p] = Object.fromEntries((tr && tr.length ? tr : [{ ...en[0], language: "en" }]).map((d) => [d.language, d]));
  }
  return res;
}

async function main() {
  const tx = client.transaction();
  const preview = [];
  const warnings = [];
  let docsToWrite = 0;
  const drafts = new Set(await client.fetch(`*[_id in path("drafts.**") && _type in ["portfolio", "portfolioPage"]]._id`));

  const allRelated = [...new Set(Object.values(DATA.meta).flatMap((m) => m.related))];
  const rel = await relatedIds(allRelated);
  for (const [p, r] of Object.entries(rel)) if (r.error) warnings.push(`related page: ${r.error}`);

  const slugs = [...new Set([...Object.keys(DATA.cases), ...Object.keys(DATA.meta)])];
  for (const slug of slugs) {
    const spec = DATA.cases[slug];
    const meta = DATA.meta[slug];
    const docs = await group(slug);
    console.log(`\n━━ ${slug}${spec ? `  [${spec.mode}]` : "  [list fields only]"}`);
    if (!docs) { warnings.push(`${slug}: EN case not found`); console.log("   ✗ EN case not found"); continue; }

    for (const lang of LANGS) {
      const doc = docs[lang];
      if (!doc) { warnings.push(`${slug} ${lang}: no document`); console.log(`   ${lang}: ✗ no document`); continue; }
      if (drafts.has(`drafts.${doc._id}`)) warnings.push(`${slug} ${lang}: has an unpublished draft in Studio — the draft will still show the old text there`);
      const set = {};
      const unset = [];
      const errors = [];
      const notes = [];
      const f = spec?.langs?.[lang];
      let challenges = doc.challenges;
      let mainContent = doc.mainContent;

      if (f && spec.mode === "full") {
        challenges = {
          problem: lines(f.problem),
          task: lines(f.goal),
          results: lines(f.results),
          workDone: lines(f.work),
        };
        mainContent = f.main.map((s) => section(s.h, s.p));
        for (const [where, anchor, href] of f.links || []) {
          const pool = where === "work" ? challenges.workDone : mainContent.flatMap((s) => s.content);
          const e = addLink(pool, anchor, href);
          if (e) errors.push(e); else notes.push(`link «${anchor}» → ${href}`);
        }
        Object.assign(set, {
          ...(f.title && { title: f.title }),
          fullTitle: f.fullTitle,
          ...(f.metaTitle && { "seo.metaTitle": f.metaTitle }),
          ...(f.metaDescription && { "seo.metaDescription": f.metaDescription }),
          excerpt: f.excerpt,
          "keyFeatures.industry": f.industry,
          ...(f.cardTags && { cardTags: f.cardTags }),
          brief: f.brief,
          sectionTitles: f.sectionTitles,
          challenges,
          mainContent,
        });
        notes.push(`long read: ${(doc.mainContent || []).length} → ${mainContent.length} sections`);
      }

      if (f && spec.mode === "patch") {
        challenges = JSON.parse(JSON.stringify(doc.challenges || {}));
        mainContent = JSON.parse(JSON.stringify(doc.mainContent || []));
        const blocks = () => allBlocks(challenges, mainContent);
        for (const [from, to] of f.h3) {
          const hits = blocks().filter((b) => b.style === "h3" && textOf(b) === from);
          if (hits.length !== 1) { errors.push(`H3 «${from}» found ${hits.length}×`); continue; }
          hits[0].children = [span(to)];
          notes.push(`H3: «${from}» → «${to}»`);
        }
        for (const [from, to] of f.text) {
          const hits = [];
          for (const b of blocks()) for (const c of b.children) if ((c.text || "").includes(from)) hits.push(c);
          if (hits.length !== 1) { errors.push(`text «${from.slice(0, 70)}…» found ${hits.length}×`); continue; }
          hits[0].text = hits[0].text.replace(from, to);
          notes.push(`text: «${from.slice(0, 60)}…» → «${to.slice(0, 60)}…»`);
        }
        for (const b of f.body) {
          const items = mainContent.filter((it) => it.content?.[0]?.style === "h3" && textOf(it.content[0]) === b.h);
          if (items.length !== 1) { errors.push(`section «${b.h}» for new body found ${items.length}×`); continue; }
          items[0].content = [items[0].content[0], ...b.p.map((p) => block(p))];
          notes.push(`section body replaced: «${b.h}»`);
        }
        for (const ins of f.insert) {
          const idx = mainContent.findIndex((it) => it.content?.[0]?.style === "h3" && textOf(it.content[0]) === ins.after);
          if (idx < 0) { errors.push(`section «${ins.after}» to insert after not found`); continue; }
          mainContent.splice(idx + 1, 0, section(ins.h, ins.p));
          notes.push(`section inserted after «${ins.after}»: «${ins.h}»`);
        }
        for (const [from, to] of f.hrefs) {
          let n = 0;
          for (const b of blocks()) for (const md of b.markDefs || []) if (md.href === from) { md.href = to; n++; }
          if (n !== 1) errors.push(`href ${from} found ${n}×`); else notes.push(`href fixed: ${from} → ${to}`);
        }
        Object.assign(set, {
          brief: f.brief,
          sectionTitles: f.sectionTitles,
          ...(f.fullTitle && { fullTitle: f.fullTitle }),
          ...(f.excerpt && { excerpt: f.excerpt }),
          ...(f.cardTags && { cardTags: f.cardTags }),
          challenges,
          mainContent,
        });
      }

      if (meta) {
        set.categories = meta.categories;
        set.featured = meta.featured;
        if (meta.series) set.series = meta.series; else if (doc.series) unset.push("series");
        const refs = [];
        for (const p of meta.related) {
          const r = rel[p]?.[lang];
          if (!r) { if (!rel[p]?.error) warnings.push(`${slug} ${lang}: no ${lang} version of related page ${p}`); continue; }
          refs.push({ _type: "reference", _ref: r._id, _key: key() });
        }
        if (meta.related.length) set.relatedPages = refs;
        notes.push(`categories ${meta.categories.join(", ")}${meta.featured ? " · featured" : ""}${meta.series ? ` · series ${meta.series}` : ""} · ${refs.length} related pages`);
      }

      const final = {
        title: set.title ?? doc.title,
        fullTitle: set.fullTitle ?? doc.fullTitle,
        metaTitle: set["seo.metaTitle"] ?? doc.seo?.metaTitle,
        metaDescription: set["seo.metaDescription"] ?? doc.seo?.metaDescription,
        excerpt: set.excerpt ?? doc.excerpt,
        sectionTitles: set.sectionTitles ?? doc.sectionTitles,
        h3s: allBlocks({}, mainContent).filter((b) => b.style === "h3").map(textOf),
        allText: [set.title ?? doc.title, set.fullTitle ?? doc.fullTitle, set.excerpt ?? doc.excerpt, set.brief, ...(set.cardTags ?? doc.cardTags ?? []),
          ...Object.values(set.sectionTitles || {}), ...allBlocks(challenges, mainContent).map(textOf)].filter(Boolean),
      };
      const w = checks(lang, final);
      for (const x of w) warnings.push(`${slug} ${lang}: ${x}`);

      console.log(`   ${lang}: «${final.title}»${errors.length ? "  ✗ SKIPPED" : ""}`);
      for (const n of notes) console.log(`       ${n}`);
      for (const e of errors) console.log(`       ✗ ${e}`);
      preview.push({ slug, lang, id: doc._id, mode: spec?.mode || "list", errors, set, unset, final: { ...final, allText: undefined } });
      if (errors.length) { warnings.push(`${slug} ${lang}: skipped (${errors.length} replacement errors)`); continue; }
      tx.patch(doc._id, (p) => {
        let q = p.ifRevisionId(doc._rev).set(set);
        if (unset.length) q = q.unset(unset);
        return q;
      });
      docsToWrite++;
    }
  }

  // ---------- portfolio list page ----------
  const pages = !DATA.page ? [] : await client.fetch(`*[_type == "portfolioPage" && !(_id in path("drafts.**"))]{ _id, _rev, language, metaTitle, h1 }`);
  if (DATA.page) console.log("\n━━ portfolioPage");
  for (const lang of DATA.page ? LANGS : []) {
    const doc = pages.find((d) => d.language === lang);
    const f = DATA.page[lang];
    if (!doc) { warnings.push(`portfolioPage ${lang}: not found`); continue; }
    const set = {
      ...f,
      facts: f.facts.map((x) => ({ _type: "object", _key: key(), ...x })),
      measureItems: f.measureItems.map((x) => ({ _type: "object", _key: key(), ...x })),
      faq: f.faq.map((x) => ({ _type: "object", _key: key(), ...x })),
    };
    for (const x of checks(lang, { metaTitle: f.metaTitle, metaDescription: f.metaDescription, fullTitle: f.h1, title: f.h1,
      allText: [f.h1, f.lead, ...f.faq.flatMap((q) => [q.question, q.answer])] })) warnings.push(`portfolioPage ${lang}: ${x}`);
    console.log(`   ${lang}: meta «${doc.metaTitle}» → «${f.metaTitle}»; H1 «${f.h1}»; ${f.facts.length} facts, ${f.measureItems.length} measure items, ${f.faq.length} FAQ`);
    preview.push({ slug: "portfolioPage", lang, id: doc._id, set });
    tx.patch(doc._id, (p) => p.ifRevisionId(doc._rev).set(set));
    docsToWrite++;
  }

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "portfolio-rewrite-preview.json"), JSON.stringify(preview, null, 1));
  console.log(`\n${warnings.length ? `Warnings (${warnings.length}):\n  - ${warnings.join("\n  - ")}` : "No warnings."}`);
  console.log(`\n${docsToWrite} documents to update. Full preview: Claude outputs/portfolio-rewrite-preview.json`);
  if (!APPLY) { console.log("Dry run: nothing written. Apply: --apply"); return; }
  await tx.commit({ visibility: "async" });
  console.log("Written.");
}

main().catch((e) => { console.error("Error:", e.message); process.exit(1); });
