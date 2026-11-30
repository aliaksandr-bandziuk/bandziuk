// Read-only dump (2026-11-30): every published service page (pageType
// "service") plus the CMS & API pages, as raw JSON, into
// "Claude outputs/sanity-dump/<lang>__<slug>.json". Used to plan text and
// heading changes against the real block structure. Writes nothing to Sanity.
//
//   node scripts/dump-service-pages.cjs
const fs = require("fs");
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const OUT = path.resolve(__dirname, "../Claude outputs/sanity-dump");

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const docs = await client.fetch(
    `*[_type == "singlepage" && !(_id in path("drafts.**")) && (pageType == "service" || slug.en.current == "cms-integration-and-api-work" || slug.pl.current == "integracja-cms-i-api" || slug.ru.current == "integraciya-cms-i-api")]`,
  );
  let n = 0;
  for (const d of docs) {
    const lang = d.language || "xx";
    const slug = (d.slug && d.slug[lang] && d.slug[lang].current) || d._id;
    fs.writeFileSync(path.join(OUT, `${lang}__${slug.replace(/[\\/]/g, "_")}.json`), JSON.stringify(d, null, 1));
    n++;
  }
  console.log(`${n} pages written to Claude outputs/sanity-dump`);
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
