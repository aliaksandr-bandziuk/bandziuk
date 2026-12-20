// scripts/apply-header-parent-links.cjs
//
// Gives the header's parent items a page of their own, so the label is a
// clickable link and the arrow next to it opens the children (MegaNav renders
// a parent with `link` as a link plus a separate arrow button). Industries
// stays without a link: there is no industries hub page.
//
//   node scripts/apply-header-parent-links.cjs          → dry run
//   node scripts/apply-header-parent-links.cjs --apply  → writes
const path = require("path");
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

// language → top item label → link
const LINKS = {
  en: { Services: "/services", Portfolio: "/portfolio", About: "/about" },
  pl: { Usługi: "/pl/oferty", Portfolio: "/pl/portfolio", "O mnie": "/pl/o-mnie" },
  ru: { Услуги: "/ru/uslugi", Портфолио: "/ru/portfolio", "Обо мне": "/ru/obo-mne" },
};

async function main() {
  const docs = await client.fetch(`*[_type == "header" && !(_id in path("drafts.**"))]{ _id, _rev, language, megaMenu[]{ _key, label, kind, link } }`);
  const tx = client.transaction();
  let n = 0;
  for (const d of docs) {
    const want = LINKS[d.language];
    if (!want) continue;
    console.log(`\n${d.language} (${d._id})`);
    const set = {};
    for (const it of d.megaMenu || []) {
      const link = want[it.label];
      if (!link) { console.log(`   ${it.label} [${it.kind}]: ${it.link || "—"}`); continue; }
      if (it.link === link) { console.log(`   ${it.label}: already ${link}`); continue; }
      set[`megaMenu[_key=="${it._key}"].link`] = link;
      console.log(`   ${it.label} [${it.kind}]: ${it.link || "—"} → ${link}`);
    }
    const missing = Object.keys(want).filter((l) => !(d.megaMenu || []).some((i) => i.label === l));
    if (missing.length) console.log(`   ✗ not found: ${missing.join(", ")}`);
    if (Object.keys(set).length) { tx.patch(d._id, (p) => p.ifRevisionId(d._rev).set(set)); n++; }
  }
  console.log(`\n${n} header documents to update.`);
  if (!n) return;
  if (!APPLY) { console.log("Dry run: nothing written. Apply: --apply"); return; }
  await tx.commit();
  console.log("Written.");
}

main().catch((e) => { console.error("Error:", e.message); process.exit(1); });
