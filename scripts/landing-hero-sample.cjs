// Industry landings, stage 2 sample (2026-11-29): the new hero on two EN pages
// so the design can be checked on localhost before the batches —
// /cafe-website-design gets the example cafe's site, /cafe-seo the search
// results with the assistant's answer. Fictional business on .example, in the
// page's language and market (EN: an English-speaking high street).
//
//   node scripts/landing-hero-sample.cjs           dry run
//   node scripts/landing-hero-sample.cjs --apply   writes to Sanity
const path = require("path");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");

const PAGES = [
  {
    lang: "en",
    slug: "cafe-website-design",
    set: {
      heroVisual: "site",
      heroSite: {
        brand: "Grain & Co. Coffee",
        domain: "graincoffee.example",
        nav: ["Menu", "Visit", "Order pickup"],
        navCta: "Book a table",
        title: "Specialty coffee and brunch on Elm Street",
        subline: "Small-batch roaster, brunch until 3. Open today 7 a.m.–7 p.m.",
        phoneLine: "Open today 7 a.m.–7 p.m.",
        primary: "See the menu",
        secondary: "Get directions",
        banner: "Pumpkin spice latte is back",
        bannerNote: "Fall menu, until November 30",
        rows: ["Flat white | S · M · L", "Cold brew | M · L"],
      },
    },
  },
  {
    lang: "en",
    slug: "cafe-seo",
    set: {
      heroVisual: "serp",
      heroSerp: {
        query: "coffee near me",
        brand: "Grain & Co. Coffee",
        category: "Coffee shop",
        status: "Open · Closes 7 p.m. · Brunch until 3",
        actions: ["Directions", "Menu", "Order pickup"],
        other: "Corner Street Cafe",
        otherCategory: "Cafe",
        question: "A quiet cafe nearby to work on a laptop?",
        intro: "Try Grain & Co. Coffee on Elm Street:",
        quote: "“laptop-friendly tables by the window, outlets at every seat, open 7 a.m.–7 p.m.”",
        source: "graincoffee.example › work",
      },
    },
  },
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
  for (const pg of PAGES) {
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]{ _id, title, heroLayout, pageType }`,
      { lang: pg.lang, slug: pg.slug },
    );
    if (!doc) {
      console.log(`! not found: ${pg.lang}/${pg.slug}`);
      continue;
    }
    const draft = await client.fetch(`*[_id == $id][0]{_id}`, { id: `drafts.${doc._id}` });
    if (draft) {
      console.log(`! ${pg.lang}/${pg.slug}: a draft exists — publish or discard it in Studio, then run again`);
      continue;
    }
    if (doc.heroLayout !== "landing" || doc.pageType !== "page") {
      console.log(`! ${pg.lang}/${pg.slug}: not a landing (heroLayout ${doc.heroLayout}, pageType ${doc.pageType})`);
      continue;
    }
    console.log(`→ ${pg.lang}/${pg.slug} “${doc.title}”: heroVisual ${pg.set.heroVisual}`);
    tx.patch(doc._id, (p) => p.set(pg.set));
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
