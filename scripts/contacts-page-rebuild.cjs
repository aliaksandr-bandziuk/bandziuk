// Contacts page (2026-12-01): EN /contacts, PL /pl/kontakt, RU /ru/kontakty.
// Sets the contacts hero (heading, intro, contacts), the meta title and
// description, and replaces the content blocks with:
//   quote form (shown in the hero) → working hours dial → steps →
//   what to send → meetings, languages, documents → FAQ (title on the side).
// Dropped: contact methods tiles, the two text columns, the full form, the
// location block with the map and coordinates, the FAQ heading text block.
// The FAQ keeps its key; the quote form uses the page's own form document.
//
// Also sets the reply time under the pricing pages' form to «the same day»
// (only where the old «within one business day» line is still there).
//
// Data: scripts/data/contacts-page.json. Dry run by default; --apply writes all
// six pages in one transaction. A page with an open draft stops the run.
//
//   node scripts/contacts-page-rebuild.cjs
//   node scripts/contacts-page-rebuild.cjs --apply
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "data/contacts-page.json"), "utf8"));

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

(async () => {
  const tx = client.transaction();
  let problems = 0;
  let writes = 0;

  for (const [lang, d] of Object.entries(DATA)) {
    const doc = await client.fetch(`*[_id == $id][0]{_id, language, "slug": slug[$lang].current, heading, title, contentBlocks}`, { id: d.docId, lang });
    if (!doc) { console.log(`! ${lang}: page ${d.docId} not found`); problems++; continue; }
    if (doc.language !== lang) { console.log(`! ${lang}: page ${d.docId} is in “${doc.language}”`); problems++; continue; }
    const draft = await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${d.docId}` });
    if (draft) { console.log(`! ${lang}/${doc.slug}: open draft — publish or discard it in Studio, then run again`); problems++; continue; }

    const blocks = doc.contentBlocks || [];
    const formRef =
      blocks.find((b) => b._type === "quoteFormBlock")?.form?._ref ||
      blocks.find((b) => b._type === "formFullBlock")?.form?._ref ||
      blocks.find((b) => b._type === "formMinimalBlock")?.form?._ref;
    if (!formRef) { console.log(`! ${lang}/${doc.slug}: no form on the page to take the form texts from`); problems++; continue; }
    const faq = blocks.find((b) => b._type === "faqBlock");

    const form = { ...d.form, form: { _type: "reference", _ref: formRef } };
    const ours = d.blocks.map((b) => (b._type === "faqBlock" && faq ? { ...b, _key: faq._key } : b));
    const next = [form, ...ours];

    console.log(`\n${lang}/${doc.slug}`);
    console.log(`  H1: ${doc.heading || doc.title || "—"}\n   → ${d.fields.heading}`);
    console.log(`  meta title → ${d.fields["seo.metaTitle"]}`);
    console.log(`  contacts → ${d.fields.heroContacts.items.map((c) => c.value).join(" · ")}`);
    console.log(`  form texts from ${formRef}`);
    console.log(`  blocks: ${blocks.length} (${[...new Set(blocks.map((b) => b._type))].join(", ")})`);
    console.log(`   → ${next.map((b) => b._type).join(", ")}`);

    tx.patch(d.docId, (p) => p.set({ ...d.fields, contentBlocks: next }));
    writes++;

    // Pricing page: the reply time under its form.
    const pr = d.pricing;
    if (pr) {
      const pdoc = await client.fetch(`*[_id == $id][0]{"slug": slug[$lang].current, contentBlocks[_type == "quoteFormBlock"]{_key, subtitle}}`, { id: pr.docId, lang });
      const pdraft = await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${pr.docId}` });
      const q = pdoc?.contentBlocks?.[0];
      if (!pdoc) {
        console.log(`! ${lang}: pricing page ${pr.docId} not found`);
        problems++;
      } else if (pdraft) {
        console.log(`! ${lang}/${pdoc.slug}: open draft — publish or discard it in Studio, then run again`);
        problems++;
      } else if (q && q.subtitle === pr.from) {
        console.log(`  ${lang}/${pdoc.slug}: form line → ${pr.to}`);
        tx.patch(pr.docId, (p) => p.set({ [`contentBlocks[_key=="${q._key}"].subtitle`]: pr.to }));
        writes++;
      } else {
        console.log(`  ${lang}/${pdoc.slug}: form line already changed, left as it is`);
      }
    }
  }

  console.log(`\n${APPLY ? "Writing" : "Would write"} ${writes} pages.`);
  if (problems) {
    console.log("Nothing written: fix the lines marked ! first, so the three languages change together.");
    process.exit(1);
  }
  if (!APPLY) return console.log("Dry run. Add --apply to write.");
  await tx.commit();
  console.log("Done.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
