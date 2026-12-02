// scripts/ai-request-sections.cjs
//
// Adds the sections written for request queries («agency to fix what ChatGPT
// says about my company», «порекомендуй подрядчика по продвижению в ответах
// нейросетей») to six published pages, approved by the owner on 2026-12-02.
// The texts live in scripts/data/ai-request-sections.json.
//
//   fix-ai-misinformation (en, pl, ru):
//     · H2 «who does this work and how to choose» as a new text block right
//       before the steps grid;
//     · two H3s (people with the wrong role; Gemini, Perplexity, AI Overviews)
//       inside the guide text, after the Wikipedia / Wikidata subsection.
//   ai-seo / GEO (ru, en, pl):
//     · H2 «who to hire for GEO and how to choose» with the H3 «by industry»,
//       in the guide text right before the prices subsection.
//
// A heading already on the page is skipped, so a second run does nothing.
// Aborts on drafts. Dry run by default; one transaction with --apply.
//
//   node scripts/ai-request-sections.cjs
//   node scripts/ai-request-sections.cjs --apply

const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply") || process.argv.includes("-apply");
const DATA = require("./data/ai-request-sections.json");

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const key = () => crypto.randomBytes(6).toString("hex");
const plain = (b) => (b.children || []).map((c) => c.text).join("");
const isHeading = (b) => b._type === "block" && /^h[1-6]$/.test(b.style || "");
const rekey = (b) => ({ ...b, _key: key(), children: (b.children || []).map((c) => ({ ...c, _key: key() })) });
const show = (b) => `${isHeading(b) ? b.style.toUpperCase() + " " : b.listItem ? "  • " : "  "}${plain(b)}`;
const short = (t) => (t.length > 70 ? t.slice(0, 69) + "…" : t);

async function main() {
  const ids = DATA.pages.map((p) => p.id);
  const drafts = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((i) => `drafts.${i}`) });
  if (drafts.length) {
    console.log(`Aborting: drafts exist, publish or discard them in Studio first: ${drafts.join(", ")}`);
    process.exit(1);
  }
  const docs = await client.fetch(`*[_id in $ids]{_id, _rev, language, contentBlocks}`, { ids });

  const patches = [];
  for (const page of DATA.pages) {
    const doc = docs.find((d) => d._id === page.id);
    if (!doc) throw new Error(`${page.id} (${page.lang} ${page.slug}) not found in Sanity`);
    const blocks = doc.contentBlocks || [];
    const onPage = new Set(
      blocks.flatMap((b) => (b._type === "textContent" ? b.content || [] : [])).filter(isHeading).map(plain),
    );
    console.log(`\n${page.lang} /${page.slug} (${doc._id})`);

    for (const ins of page.inserts) {
      const head = ins.content.find(isHeading);
      if (onPage.has(plain(head))) {
        console.log(`  skip: «${short(plain(head))}» is already on the page`);
        continue;
      }
      const content = ins.content.map(rekey);
      let where, op;

      if (ins.where === "newTextBlockBefore") {
        const anchor = blocks.find((b) => b._type === ins.blockType);
        if (!anchor) throw new Error(`${doc._id}: no ${ins.blockType} block to insert before`);
        const model = blocks.find((b) => b._type === "textContent") || {};
        const block = { _type: "textContent", _key: key(), textAlign: model.textAlign || "left", content };
        if (model.layout) block.layout = model.layout;
        const order = blocks.map((b) => (b === anchor ? `[new text] ${b._type}` : b._type)).join(" → ");
        where = `new text block before ${ins.blockType}: ${order}`;
        op = (p) => p.insert("before", `contentBlocks[_key=="${anchor._key}"]`, [block]);
      } else {
        const text = ins.blockKey
          ? blocks.find((b) => b._key === ins.blockKey)
          : blocks.find((b) => b._type === "textContent" && (b.content || []).some((c) => isHeading(c) && plain(c).startsWith(ins.headingStartsWith)));
        if (!text || text._type !== "textContent") throw new Error(`${doc._id}: text block ${ins.blockKey || `with «${ins.headingStartsWith}»`} not found`);
        const list = text.content || [];
        const base = `contentBlocks[_key=="${text._key}"].content`;
        const i = list.findIndex((c) => isHeading(c) && plain(c).startsWith(ins.headingStartsWith));
        if (i < 0) throw new Error(`${doc._id}: no heading starting «${ins.headingStartsWith}» — the page changed, check by hand`);

        let anchor;
        if (ins.where === "beforeHeading") anchor = list[i];
        else if (ins.where === "afterSubsection") anchor = list.find((c, j) => j > i && isHeading(c));
        else throw new Error(`Unknown placement «${ins.where}»`);

        if (anchor) {
          where = `before «${short(plain(anchor))}»`;
          op = (p) => p.insert("before", `${base}[_key=="${anchor._key}"]`, content);
        } else {
          where = "at the end of the text block";
          op = (p) => p.insert("after", `${base}[-1]`, content);
        }
      }

      console.log(`  insert ${where}`);
      for (const b of content) console.log(`    ${short(show(b))}`);
      patches.push({ id: doc._id, rev: doc._rev, op });
    }
  }

  if (!patches.length) return console.log("\nNothing to do.");
  if (!APPLY) return console.log(`\nDry run: ${patches.length} inserts, nothing written. Add --apply to write.`);
  // One insert per patch (a patch keeps only its last insert); the revision
  // guard on the first patch of each document only, since the transaction
  // applies them in order.
  const tx = client.transaction();
  const guarded = new Set();
  for (const p of patches) {
    const first = !guarded.has(p.id);
    guarded.add(p.id);
    tx.patch(p.id, (patch) => p.op(first ? patch.ifRevisionId(p.rev) : patch));
  }
  await tx.commit();
  console.log(`\nWritten: ${patches.length} inserts in ${guarded.size} documents. The webhook revalidates the pages.`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
