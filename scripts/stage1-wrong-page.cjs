// scripts/stage1-wrong-page.cjs
//
// Stage 1 of the plan from the GSC export of 03.12.2026 (marked queries):
// queries Google sends to the wrong page. Approved by the owner on 2026-12-04.
// 49 edits in 23 documents, listed in scripts/data/stage1-wrong-page.json:
//   · SEO cost article RU/EN/PL: two «Почему/Why/Dlaczego» H2 renamed with the
//     price wording, a section on pricing models (positions, traffic, keywords,
//     articles), a section on site + SEO together, one FAQ; /ru/ceny: the
//     «в месяц» short answer links to the article;
//   · RU Polish-market page: two H2 with «продвижение/раскрутка сайтов в Польше»;
//     Warsaw page: FAQ linking to it;
//   · international SEO RU/EN/PL: H2 and H3 renamed, section on English-speaking
//     countries; RU USA and UK pages: FAQ linking to the international page;
//   · manufacturing EN/PL/RU: insulation / building materials;
//   · auto repair RU/EN/PL: two H2 renamed; RU car dealer: paragraph linking
//     to the auto repair page;
//   · cleaning company EN/PL/RU: H2 renamed, carpet cleaning website section,
//     closing paragraph shortened; carpet cleaning SEO: anchor «carpet cleaning
//     website design»;
//   · RU advocate page: FAQ on getting into the top.
//
// Text markup in the data file: [anchor](href).
// Each edit checks the current state: already applied → skipped; the text is
// neither old nor new → the run stops. Aborts on drafts. One transaction;
// each insert is its own patch, ifRevisionId only on the first patch of a
// document (see claude/sanity-patch-gotchas.md).
//
//   node scripts/stage1-wrong-page.cjs            dry run
//   node scripts/stage1-wrong-page.cjs --apply

const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply") || process.argv.includes("-apply");
const EDITS = require("./data/stage1-wrong-page.json");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});
const key = () => crypto.randomBytes(6).toString("hex");
const plain = (b) => (b.children || []).map((c) => c.text || "").join("");
const stripMarkup = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

// «text [anchor](href) text» → Portable Text block
function block(style, text, keepKey) {
  const markDefs = [];
  const children = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m;
  const span = (t, marks = []) => t && children.push({ _key: key(), _type: "span", marks, text: t });
  while ((m = re.exec(text))) {
    span(text.slice(last, m.index));
    const mk = key();
    markDefs.push({ _key: mk, _type: "link", href: m[2] });
    span(m[1], [mk]);
    last = re.lastIndex;
  }
  span(text.slice(last));
  return { _key: keepKey || key(), _type: "block", style, markDefs, children };
}

// find a block by key in any textContent of the document
function locate(doc, k) {
  for (const tc of doc.contentBlocks || []) {
    if (tc._type !== "textContent") continue;
    const b = (tc.content || []).find((x) => x._key === k);
    if (b) return { tc, b, path: `contentBlocks[_key=="${tc._key}"].content[_key=="${k}"]` };
  }
  return null;
}
const allText = (doc) => JSON.stringify(doc.contentBlocks || []);

async function main() {
  const ids = [...new Set(EDITS.map((e) => e.doc))];
  const drafts = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((i) => `drafts.${i}`) });
  if (drafts.length) {
    console.log(`Aborting: drafts exist, publish or discard them in Studio first: ${drafts.join(", ")}`);
    process.exit(1);
  }
  const docs = await client.fetch(`*[_id in $ids]`, { ids });
  const plan = new Map(); // id -> { rev, set: {}, inserts: [] }
  const P = (d) => plan.get(d._id) || (plan.set(d._id, { rev: d._rev, set: {}, inserts: [] }), plan.get(d._id));
  let skipped = 0, last = "";

  for (const e of EDITS) {
    const d = docs.find((x) => x._id === e.doc);
    if (!d) throw new Error(`${e.doc} not found in Sanity`);
    if (last !== d._id) console.log(`\n${d._id} (${d.language})`);
    last = d._id;

    if (e.op === "rename") {
      const f = locate(d, e.key);
      if (!f) throw new Error(`${d._id}: heading ${e.key} not found`);
      if (f.b.children.length !== 1) throw new Error(`${d._id}: heading ${e.key} has ${f.b.children.length} spans, edit by hand`);
      const now = f.b.children[0].text;
      if (now === e.to) { skipped++; continue; }
      if (now !== e.frm) throw new Error(`${d._id} ${e.key}: «${now}», expected «${e.frm}» — changed in Studio, check by hand`);
      console.log(`  ${f.b.style.toUpperCase()}  «${e.frm}»\n      → «${e.to}»`);
      P(d).set[`${f.path}.children[_key=="${f.b.children[0]._key}"].text`] = e.to;
    } else if (e.op === "insert") {
      // first plain run of the first new block (a link splits the text into spans)
      const raw = e.blocks[0][1], cut = raw.indexOf("[");
      const marker = cut > 20 ? raw.slice(0, cut) : stripMarkup(raw);
      if (allText(d).includes(JSON.stringify(marker).slice(1, -1))) { skipped++; continue; }
      const f = locate(d, e.key);
      if (!f) throw new Error(`${d._id}: anchor block ${e.key} not found`);
      console.log(`  insert ${e.where} «${plain(f.b).slice(0, 50)}…»: ${e.blocks.length} blocks, first «${marker.slice(0, 70)}»`);
      P(d).inserts.push({ where: e.where, path: f.path, items: e.blocks.map(([st, t]) => block(st, t)) });
    } else if (e.op === "replace") {
      const f = locate(d, e.key);
      if (!f) throw new Error(`${d._id}: paragraph ${e.key} not found`);
      const now = plain(f.b);
      if (now === stripMarkup(e.to)) { skipped++; continue; }
      if (now !== e.frm) throw new Error(`${d._id} ${e.key}: «${now}», expected «${e.frm}» — changed in Studio, check by hand`);
      console.log(`  paragraph «${e.frm.slice(0, 60)}…»\n      → «${stripMarkup(e.to).slice(0, 80)}…»`);
      P(d).set[f.path] = block(f.b.style || "normal", e.to, f.b._key);
    } else if (e.op === "faq") {
      const fb = (d.contentBlocks || []).find((b) => b._type === "faqBlock");
      if (!fb) throw new Error(`${d._id}: no faqBlock`);
      const items = (fb.faq && fb.faq.items) || [];
      if (items.some((it) => it.question === e.q)) { skipped++; continue; }
      if (!items.length) throw new Error(`${d._id}: faqBlock has no items`);
      console.log(`  FAQ + «${e.q}»`);
      P(d).inserts.push({ where: "after", path: `contentBlocks[_key=="${fb._key}"].faq.items[-1]`,
        items: [{ _key: key(), question: e.q, answer: [block("normal", e.a)] }] });
    } else if (e.op === "priceAnswer") {
      const pb = (d.contentBlocks || []).find((b) => b._type === "priceAnswersBlock");
      const it = pb && (pb.items || []).find((x) => x._key === e.key);
      if (!it) throw new Error(`${d._id}: price answer ${e.key} not found`);
      if (it.href === e.to.href && it.linkLabel === e.to.linkLabel) { skipped++; continue; }
      if (it.href !== e.frm.href || it.linkLabel !== e.frm.linkLabel)
        throw new Error(`${d._id} ${e.key}: link is «${it.linkLabel}» ${it.href}, expected «${e.frm.linkLabel}» ${e.frm.href}`);
      console.log(`  short answer «${it.question}»: link → «${e.to.linkLabel}» ${e.to.href}`);
      const base = `contentBlocks[_key=="${pb._key}"].items[_key=="${e.key}"]`;
      P(d).set[`${base}.href`] = e.to.href;
      P(d).set[`${base}.linkLabel`] = e.to.linkLabel;
    } else throw new Error(`unknown op ${e.op}`);
  }

  const count = [...plan.values()].reduce((n, p) => n + Object.keys(p.set).length + p.inserts.length, 0);
  if (skipped) console.log(`\n${skipped} already applied, skipped.`);
  if (!plan.size) return console.log("\nNothing to do.");
  if (!APPLY) return console.log(`\nDry run: ${count} changes in ${plan.size} documents, nothing written. Add --apply to write.`);
  const tx = client.transaction();
  for (const [id, p] of plan) {
    let first = true;
    const guard = (patch) => (first ? ((first = false), patch.ifRevisionId(p.rev)) : patch);
    if (Object.keys(p.set).length) tx.patch(id, (patch) => guard(patch).set(p.set));
    for (const ins of p.inserts) tx.patch(id, (patch) => guard(patch).insert(ins.where, ins.path, ins.items));
  }
  await tx.commit();
  console.log(`\nWritten: ${count} changes in ${plan.size} documents. The webhook revalidates the pages.`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
