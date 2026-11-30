// AEO page, EN and PL (2026-11-29): the assistant-answer snippet landed
// between the paragraph that describes the problem ("Ile kosztuje audyt SEO?"
// with no price) and the paragraph with the fix. It belongs after the fix:
// the answer quoting a plain sentence is what the fix produces.
//
//   node scripts/move-aeo-snippet.cjs           dry run
//   node scripts/move-aeo-snippet.cjs --apply   writes to Sanity
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const PAGES = [
  { lang: "en", slug: "answer-engine-optimization-services", h2: "What answer engine optimization changes on a page" },
  { lang: "pl", slug: "pozycjonowanie-w-ai-i-chatgpt", h2: "Co pozycjonowanie w AI zmienia na stronie" },
];

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const text = (b) => (b && Array.isArray(b.children) ? b.children.map((c) => c.text || "").join("") : "");
const isPara = (b) => b && b._type === "block" && (b.style || "normal") === "normal" && !b.listItem && text(b).trim() !== "";
const isH2 = (b) => b && b._type === "block" && b.style === "h2";

(async () => {
  const tx = client.transaction();
  let n = 0;
  for (const pg of PAGES) {
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]`,
      pg,
    );
    if (!doc) {
      console.log(`! not found: ${pg.lang}/${pg.slug}`);
      continue;
    }
    const block = (doc.contentBlocks || []).find((b) => b._type === "textContent" && (b.content || []).some((x) => isH2(x) && text(x).startsWith(pg.h2)));
    if (!block) {
      console.log(`! chapter not found on ${pg.lang}/${pg.slug}`);
      continue;
    }
    const content = JSON.parse(JSON.stringify(block.content));
    const start = content.findIndex((b) => isH2(b) && text(b).startsWith(pg.h2));
    let end = content.findIndex((b, i) => i > start && isH2(b));
    if (end < 0) end = content.length;
    const at = content.findIndex((b, i) => i > start && i < end && b._type === "pageSnippet" && b.kind === "aiAnswer");
    if (at < 0) {
      console.log(`· ${pg.lang}: no aiAnswer in the chapter`);
      continue;
    }
    const [snip] = content.splice(at, 1);
    end -= 1;
    const paras = content.map((b, i) => (i > start && i < end && isPara(b) ? i : -1)).filter((i) => i >= 0);
    if (paras.length < 2) {
      console.log(`! ${pg.lang}: chapter has fewer than 2 paragraphs`);
      continue;
    }
    if (paras[1] + 1 === at) {
      console.log(`· ${pg.lang}: already after the second paragraph`);
      continue;
    }
    content.splice(paras[1] + 1, 0, snip);
    console.log(`→ ${pg.lang}/${pg.slug}: aiAnswer moved after “${text(content[paras[1]]).slice(0, 60)}…”`);
    tx.patch(doc._id, (p) => p.set({ [`contentBlocks[_key=="${block._key}"].content`]: content }));
    n++;
  }
  if (!n) return console.log("\nNothing to do.");
  if (!APPLY) return console.log("\nDry run. Run with --apply to write.");
  await tx.commit();
  console.log("\nWritten.");
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
