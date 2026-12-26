// scripts/apply-seo-roi-links.cjs
//
// Run after publish-seo-roi-article.cjs. In the older article is-seo-worth-it-2027 (EN/PL/RU):
// links to the new article and to the SEO ROI calculator after the break-even section, and the
// sentence «SEO keeps working after the payment stops» now says it needs a little support.
// Do NOT use publish-seo-worth-it-article.cjs --replace for this: the live text has a paragraph
// (link to can-chatgpt-do-seo) that the draft does not.
// Same engine as scripts/plan-batch14-2026-12-25.cjs. Already applied edits are skipped.
//
//   node scripts/apply-seo-roi-links.cjs            dry run
//   node scripts/apply-seo-roi-links.cjs --apply

const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply") || process.argv.includes("-apply");
const EDITS = require("./data/seo-roi-links-2026-12-26.json");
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
  const list = style === "bullet" ? { style: "normal", listItem: "bullet", level: 1 } : { style };
  return { _key: keepKey || key(), _type: "block", ...list, markDefs, children };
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

// value at a Sanity path like contentBlocks[_key=="a"].items[_key=="b"].text
function getPath(doc, p) {
  let o = doc;
  for (const part of p.match(/[^.[\]]+(?:\[_key=="[^"]+"\])?/g)) {
    const m = part.match(/^([^[]+)(?:\[_key=="([^"]+)"\])?$/);
    o = o == null ? undefined : o[m[1]];
    if (m[2]) o = (o || []).find((x) => x._key === m[2]);
  }
  return o;
}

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
        items: [{ _key: key(), _type: "faqItem", question: e.q, answer: [block("normal", e.a)] }] });
    } else if (e.op === "faqRename") {
      const fb = (d.contentBlocks || []).find((b) => b._type === "faqBlock");
      if (!fb) throw new Error(`${d._id}: no faqBlock`);
      const items = (fb.faq && fb.faq.items) || [];
      if (items.some((it) => it.question === e.to)) { skipped++; continue; }
      const it = items.find((x) => (e.key ? x._key === e.key : x.question === e.frm));
      if (!it) throw new Error(`${d._id}: FAQ item «${e.frm}» not found`);
      if (it.question !== e.frm) throw new Error(`${d._id} FAQ ${it._key}: «${it.question}», expected «${e.frm}» — changed in Studio, check by hand`);
      console.log(`  FAQ «${e.frm}»\n      → «${e.to}»`);
      P(d).set[`contentBlocks[_key=="${fb._key}"].faq.items[_key=="${it._key}"].question`] = e.to;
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
    } else if (e.op === "field") {
      const now = getPath(d, e.path);
      if (now === e.to) { skipped++; continue; }
      if (now !== e.frm) throw new Error(`${d._id} ${e.path}: «${now}», expected «${e.frm}» — changed in Studio, check by hand`);
      console.log(`  ${e.path}\n      «${String(e.frm).slice(0, 90)}»\n    → «${e.to.slice(0, 90)}»`);
      P(d).set[e.path] = e.to;
    } else if (e.op === "fieldJ") {
      const now = getPath(d, e.path);
      const J = (v) => JSON.stringify(v ?? null);
      if (J(now) === J(e.to)) { skipped++; continue; }
      if (J(now) !== J(e.frm)) throw new Error(`${d._id} ${e.path}: ${J(now)}, expected ${J(e.frm)} — changed in Studio, check by hand`);
      console.log(`  ${d._id} ${e.path}\n      ${J(e.frm).slice(0, 110)}\n    → ${J(e.to).slice(0, 110)}`);
      P(d).set[e.path] = e.to;
    } else if (e.op === "priceAnswerAdd") {
      const pb = (d.contentBlocks || []).find((b) => b._type === "priceAnswersBlock");
      if (!pb) throw new Error(`${d._id}: no priceAnswersBlock`);
      if ((pb.items || []).some((x) => x.question === e.item.question)) { skipped++; continue; }
      if (!(pb.items || []).some((x) => x._key === e.before)) throw new Error(`${d._id}: short answer ${e.before} not found`);
      console.log(`  short answer + «${e.item.question}» (${e.item.figure}) → ${e.item.href}`);
      P(d).inserts.push({ where: "before", path: `contentBlocks[_key=="${pb._key}"].items[_key=="${e.before}"]`,
        items: [{ _key: key(), _type: "priceAnswer", ...e.item }] });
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
