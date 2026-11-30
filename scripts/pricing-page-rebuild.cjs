// Pricing page v2 (2026-11-30): EN /pricing, PL /pl/cennik, RU /ru/ceny.
// Sets the pricing hero (heading, intro, three prices), the meta title and
// description, and replaces the content blocks with:
//   price picker (the live block, its texts rewritten in place) → price list →
//   short price answers → payment terms → who it fits → FAQ (open cards) →
//   quote form (the live block, new title).
// Dropped: the three explained tables, the 8-card answers grid, the mid-page
// CTA, the numbered factors, the old terms/fit/audit blocks.
//
// The picker is not rebuilt: its tracks, options, questions and answers keep
// their keys, ids and picks; only the words change. If the live picker has a
// different shape than the data (tracks, options, questions or answers added
// or removed), nothing is written.
//
// Data: scripts/data/pricing-page.json. Dry run by default; --apply writes all
// three pages in one transaction. A page with an open draft stops the run.
//
//   node scripts/pricing-page-rebuild.cjs
//   node scripts/pricing-page-rebuild.cjs --apply
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "data/pricing-page.json"), "utf8"));

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

// The live picker with every word replaced from the data, keys and picks kept.
function rewritePicker(live, p, where) {
  const fail = (msg) => {
    throw new Error(`${where}: picker ${msg}`);
  };
  if ((live.tracks || []).length !== p.tracks.length) fail(`has ${live.tracks.length} tabs, data has ${p.tracks.length}`);
  return {
    ...live,
    eyebrow: p.eyebrow,
    title: p.title,
    intro: p.intro,
    coversLabel: p.covers,
    movesLabel: p.moves,
    noPushText: p.noPush,
    ctaLabel: p.cta,
    disclaimer: p.disclaimer,
    tracks: live.tracks.map((lt, i) => {
      const t = p.tracks[i];
      if (lt.options.length !== t.options.length) fail(`tab ${lt.id}: ${lt.options.length} options, data ${t.options.length}`);
      if (lt.questions.length !== t.questions.length) fail(`tab ${lt.id}: ${lt.questions.length} questions, data ${t.questions.length}`);
      return {
        ...lt,
        label: t.label,
        heading: t.heading,
        lead: t.lead,
        linkLabel: t.link,
        options: lt.options.map((lo, j) => ({ ...lo, name: t.options[j].name, price: t.options[j].price, term: t.options[j].term, includes: t.options[j].includes })),
        questions: lt.questions.map((lq, j) => {
          const q = t.questions[j];
          if (lq.choices.length !== q.choices.length) fail(`tab ${lt.id}, question ${lq.id}: ${lq.choices.length} answers, data ${q.choices.length}`);
          return {
            ...lq,
            label: q.label,
            choices: lq.choices.map((lc, k) => {
              const [label, push] = q.choices[k];
              if (!!push !== !!lc.push) fail(`tab ${lt.id}, question ${lq.id}, answer ${k + 1}: a “what moves it” line is added or removed`);
              const next = { ...lc, label };
              if (push) next.push = push;
              return next;
            }),
          };
        }),
      };
    }),
  };
}

(async () => {
  const tx = client.transaction();
  let problems = 0;

  for (const [lang, d] of Object.entries(DATA)) {
    const doc = await client.fetch(`*[_id == $id][0]{_id, language, "slug": slug[$lang].current, heading, contentBlocks}`, { id: d.docId, lang });
    if (!doc) { console.log(`! ${lang}: page ${d.docId} not found`); problems++; continue; }
    if (doc.language !== lang) { console.log(`! ${lang}: page ${d.docId} is in “${doc.language}”`); problems++; continue; }
    const draft = await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${d.docId}` });
    if (draft) { console.log(`! ${lang}/${doc.slug}: open draft — publish or discard it in Studio, then run again`); problems++; continue; }

    const blocks = doc.contentBlocks || [];
    const picker = blocks.find((b) => b._type === "pricePickerBlock");
    const form = blocks.find((b) => b._type === "quoteFormBlock");
    const faq = blocks.find((b) => b._type === "faqBlock");
    if (!picker || !form) { console.log(`! ${lang}/${doc.slug}: no ${!picker ? "price picker" : "quote form"} on the page`); problems++; continue; }

    let newPicker;
    try {
      newPicker = rewritePicker(picker, d.picker, `${lang}/${doc.slug}`);
    } catch (e) {
      console.log(`! ${e.message}`);
      problems++;
      continue;
    }
    const newForm = { ...form, title: d.form.title, subtitle: d.form.subtitle };
    if (lang === "pl" && Array.isArray(form.quizQuestions) && form.quizQuestions[0]) {
      newForm.quizQuestions = form.quizQuestions.map((q, i) => (i === 0 ? { ...q, question: "Czego potrzebujesz najpierw?" } : q));
    }
    const ours = d.blocks.map((b) => (b._type === "faqBlock" ? { ...b, _key: faq?._key || b._key } : b));
    const next = [newPicker, ...ours, newForm];

    console.log(`\n${lang}/${doc.slug}`);
    console.log(`  H1: ${doc.heading || "—"}\n   → ${d.fields.heading}`);
    console.log(`  meta title → ${d.fields["seo.metaTitle"]}`);
    console.log(`  hero prices → ${d.fields.heroPrices.map((p) => [p.before, p.amount, p.after].filter(Boolean).join(" ")).join(" · ")}`);
    console.log(`  blocks: ${blocks.length} (${[...new Set(blocks.map((b) => b._type))].join(", ")})`);
    console.log(`   → ${next.map((b) => b._type).join(", ")}`);

    tx.patch(d.docId, (p) => p.set({ ...d.fields, contentBlocks: next }));
  }

  console.log(`\n${APPLY ? "Writing" : "Would write"} ${Object.keys(DATA).length - problems} of ${Object.keys(DATA).length} pages.`);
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
