// Four pages that sit among the services but carry pageType "page", so they
// miss the service-page design, the Service JSON-LD and their parent's list of
// services (2026-11-28). This sets pageType "service" on them.
//
//   node scripts/set-service-pagetype.cjs           dry run
//   node scripts/set-service-pagetype.cjs --apply   writes to Sanity
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const PAGES = [
  ["en", "ecommerce-web-design"],
  ["pl", "tworzenie-sklepu-internetowego"],
  ["ru", "razrabotka-internet-magazina"],
  ["ru", "prodvizhenie-na-polskiy-rynok"],
];

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

(async () => {
  const tx = client.transaction();
  let n = 0;
  for (const [lang, slug] of PAGES) {
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]{
         _id, title, pageType, "parent": parentPage->title,
         "siblings": count(*[_type == "singlepage" && language == $lang && pageType == "service" && parentPage._ref == ^.parentPage._ref])
       }`,
      { lang, slug },
    );
    if (!doc) {
      console.log(`! not found: ${lang}/${slug}`);
      continue;
    }
    const draft = await client.fetch(`*[_id == $id][0]{_id}`, { id: `drafts.${doc._id}` });
    console.log(
      `${doc.pageType === "service" ? "  already service" : "→ service"}  ${lang}/${slug}  “${doc.title}”  parent: ${doc.parent || "—"} (${doc.siblings} service pages there)${draft ? "  [draft exists — patched too]" : ""}`,
    );
    if (doc.pageType === "service") continue;
    tx.patch(doc._id, (p) => p.set({ pageType: "service" }));
    if (draft) tx.patch(draft._id, (p) => p.set({ pageType: "service" }));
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
