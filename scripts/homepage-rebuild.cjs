// Homepage (2026-12): EN /, PL /pl, RU /ru.
// Writes the approved homepage texts into the three homepage documents:
//   meta title and description; hero (eyebrow, H1, lead, note, button labels,
//   four facts as figure + rest, the «found» illustration texts); the
//   "Optimised for" label; results wall (four cases, each with the card fact
//   used as the big figure), its labels and link; RU services title and one
//   pillar item; problem answers; design title, cards and ring labels; the
//   case picture; about paragraphs and industries (Modelling removed);
//   compare pretitle and title; process title and step titles; reviews
//   title; the FAQ list (original keys kept); pricing title and the live
//   status texts.
// And in the three footers: office address without the postcode, and the
// reply time «the same day» in the form subtitle.
//
// The texts were written against the homepage revisions in the data file;
// if a homepage changed since, the run stops instead of overwriting it.
// Data: scripts/data/homepage-rebuild.json. Dry run by default; --apply writes
// all six documents in one transaction. A document with an open draft stops
// the run.
//
//   node scripts/homepage-rebuild.cjs
//   node scripts/homepage-rebuild.cjs --apply
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "data/homepage-rebuild.json"), "utf8"));

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const short = (s, n = 90) => (s && s.length > n ? `${s.slice(0, n - 1)}…` : s || "—");

(async () => {
  if (!process.env.SANITY_API_TOKEN) {
    console.log("! SANITY_API_TOKEN is not set in .env.local");
    process.exit(1);
  }
  const tx = client.transaction();
  let problems = 0;
  let writes = 0;

  for (const [lang, d] of Object.entries(DATA.languages)) {
    const hp = d.homepage;
    const doc = await client.fetch(`*[_id == $id][0]{_id, _rev, language, seo, heroSection{title}}`, { id: hp.id });
    if (!doc) { console.log(`! ${lang}: homepage ${hp.id} not found`); problems++; continue; }
    if (doc.language !== lang) { console.log(`! ${lang}: homepage ${hp.id} is in “${doc.language}”`); problems++; continue; }
    if (doc._rev !== hp.rev) {
      console.log(`! ${lang}: the homepage was edited after the texts were prepared (revision ${doc._rev}, expected ${hp.rev}). Nothing written; ask for the data to be rebuilt.`);
      problems++;
      continue;
    }
    if (await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${hp.id}` })) {
      console.log(`! ${lang}: homepage has an open draft — publish or discard it in Studio, then run again`);
      problems++;
      continue;
    }

    // Results wall: each pick is a portfolio case of this language, found by
    // the start of its slug; exactly one must match.
    const results = [];
    for (const r of d.results) {
      const found = await client.fetch(
        `*[_type == "portfolio" && language == $lang && !(_id in path("drafts.**")) && string::startsWith(slug[$lang].current, $p)]{_id, title, cardTags}`,
        { lang, p: r.slugPrefix }
      );
      if (found.length !== 1) {
        console.log(`! ${lang}: ${found.length} cases start with “${r.slugPrefix}” (need exactly one)`);
        problems++;
        continue;
      }
      const c = found[0];
      const tags = c.cardTags || [];
      if (!tags[r.metric - 1]) {
        console.log(`! ${lang}: case “${c.title}” has no card fact ${r.metric}`);
        problems++;
        continue;
      }
      results.push({ c, r });
    }

    const set = {
      ...hp.set,
      "proofSection.results": results.map(({ c, r }) => ({
        _key: r._key,
        _type: "result",
        case: { _type: "reference", _ref: c._id },
        metric: r.metric,
      })),
    };

    console.log(`\n${lang} homepage`);
    console.log(`  title: ${short(doc.seo?.metaTitle)}\n     → ${set["seo.metaTitle"]}`);
    console.log(`  H1:    ${short(doc.heroSection?.title)}\n     → ${set["heroSection.title"]}`);
    console.log(`  facts → ${set["heroSection.facts"].map((f) => `${f.value} ${f.rest}`).join(" · ")}`);
    results.forEach(({ c, r }) => console.log(`  result → ${(c.cardTags || [])[r.metric - 1]} · ${short(c.title, 60)}`));
    console.log(`  FAQ → ${set["faqSection.faq.items"].length} questions`);
    console.log(`  ${Object.keys(set).length} fields`);
    tx.patch(hp.id, (p) => p.ifRevisionId(hp.rev).set(set));
    writes++;

    // Footer.
    const f = d.footer;
    const foot = await client.fetch(`*[_id == $id][0]{_id, language, contactsSection{officeAddress, subtitle}}`, { id: f.id });
    if (!foot) { console.log(`! ${lang}: footer ${f.id} not found`); problems++; continue; }
    if (await client.fetch(`*[_id == $id][0]._id`, { id: `drafts.${f.id}` })) {
      console.log(`! ${lang}: footer has an open draft — publish or discard it in Studio, then run again`);
      problems++;
      continue;
    }
    const fset = {};
    if (foot.contactsSection?.officeAddress !== f.officeAddress) fset["contactsSection.officeAddress"] = f.officeAddress;
    const sub = foot.contactsSection?.subtitle || "";
    if (sub.includes(f.subtitleFrom)) fset["contactsSection.subtitle"] = sub.replace(f.subtitleFrom, f.subtitleTo);
    console.log(`  footer office: ${foot.contactsSection?.officeAddress} → ${f.officeAddress}`);
    if (fset["contactsSection.subtitle"]) console.log(`  footer reply: → ${fset["contactsSection.subtitle"]}`);
    else if (!sub.includes(f.subtitleTo)) console.log(`  footer reply: “${f.subtitleFrom}” not found, subtitle left as is`);
    if (Object.keys(fset).length) {
      tx.patch(f.id, (p) => p.set(fset));
      writes++;
    }
  }

  if (problems) {
    console.log(`\n${problems} problem(s). Nothing was written.`);
    process.exit(1);
  }
  if (!APPLY) {
    console.log(`\nDry run: ${writes} document(s) would change. Run with --apply to write them.`);
    return;
  }
  await tx.commit();
  console.log(`\nDone: ${writes} document(s) updated.`);
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
