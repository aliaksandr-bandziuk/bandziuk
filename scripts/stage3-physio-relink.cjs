// scripts/stage3-physio-relink.cjs
//
// Stage 3, batch 7c (owner's decision 07.12.2026): the Polish page
// /pl/pozycjonowanie-strony-gabinetu-fizjoterapii is about physiotherapy, but it
// was linked as the PL translation of /seo-for-chiropractors. Move it to the
// /seo-for-physiotherapists group. The Russian osteopath page stays with
// chiropractors. Page texts, slugs and document ids are not touched; only the
// translation metadata (hreflang) changes.
//
//   singlepage-seo-for-chiropractors.i18n   remove the «pl» entry
//   singlepage-physiotherapy-seo.i18n       new: en = singlepage-physiotherapy-seo,
//                                                pl = singlepage-seo-for-chiropractors.pl
//
// Usage: node scripts/stage3-physio-relink.cjs            dry run
//        node scripts/stage3-physio-relink.cjs --apply

const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const OLD_META = "singlepage-seo-for-chiropractors.i18n";
const NEW_META = "singlepage-physiotherapy-seo.i18n";
const EN = "singlepage-physiotherapy-seo";
const PL = "singlepage-seo-for-chiropractors.pl";

const ref = (lang, id) => ({
  _key: lang,
  _type: "internationalizedArrayReferenceValue",
  value: { _ref: id, _strengthenOnPublish: { type: "singlepage" }, _type: "reference", _weak: true },
});

(async () => {
  const [oldMeta, newMeta, en, pl] = await Promise.all([
    client.getDocument(OLD_META),
    client.getDocument(NEW_META),
    client.getDocument(EN),
    client.getDocument(PL),
  ]);
  if (!oldMeta) throw new Error(`${OLD_META} not found`);
  if (!en || en.language !== "en") throw new Error(`${EN} not found or not English`);
  if (!pl || pl.language !== "pl") throw new Error(`${PL} not found or not Polish`);
  if (newMeta) throw new Error(`${NEW_META} already exists — nothing to do, check by hand`);
  const other = await client.fetch(
    `*[_type=="translation.metadata" && _id != $old && count(translations[value._ref in [$en,$pl]])>0]._id`,
    { old: OLD_META, en: EN, pl: PL }
  );
  if (other.length) throw new Error(`already in other metadata: ${other.join(", ")}`);
  const plEntry = (oldMeta.translations || []).find((t) => t._key === "pl");
  if (!plEntry || plEntry.value._ref !== PL) throw new Error(`${OLD_META} has no pl → ${PL}`);

  console.log(`${OLD_META}: ${oldMeta.translations.map((t) => t._key).join(", ")} → ${oldMeta.translations.filter((t) => t._key !== "pl").map((t) => t._key).join(", ")}`);
  console.log(`${NEW_META}: new, en → ${EN} (/${en.slug?.en?.current || en.slug?.current}), pl → ${PL} (/pl/${pl.slug?.pl?.current})`);

  if (!APPLY) return console.log("\nDry run. Add --apply to write.");
  await client
    .transaction()
    .patch(OLD_META, (p) => p.ifRevisionId(oldMeta._rev).unset(['translations[_key=="pl"]']))
    .create({ _id: NEW_META, _type: "translation.metadata", schemaTypes: ["singlepage"], translations: [ref("en", EN), ref("pl", PL)] })
    .commit();
  console.log("\nWritten. Redeploy, then build-nav, then redeploy again.");
})().catch((e) => { console.error(e.message); process.exit(1); });
