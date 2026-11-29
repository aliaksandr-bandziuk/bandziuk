// Stage 3, SEO cluster (2026-11-28): places the five SEO snippets in their
// chapters on the SEO pages in EN, PL and RU. Only adds pageSnippet blocks;
// the page text is not changed. Safe to run twice.
//
//   node scripts/seo-cluster-snippets.cjs           dry run
//   node scripts/seo-cluster-snippets.cjs --apply   writes to Sanity
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");

// after: "list" = after the chapter's last list item; "para:N" = after its Nth non-empty paragraph
const PLACES = [
  // SEO strategy
  { lang: "en", slug: "seo-optimization-and-strategy", h2: "SEO Strategy for Growing Business", kind: "queryMap", after: "list" },
  { lang: "en", slug: "seo-optimization-and-strategy", h2: "SEO Optimization & Implementation", kind: "serpPreview", after: "para:1" },
  { lang: "pl", slug: "strategia-i-optymalizacja-seo", h2: "Dlaczego strategia SEO jest kluczowa", kind: "queryMap", after: "para:1" },
  { lang: "pl", slug: "strategia-i-optymalizacja-seo", h2: "Przykłady działań optymalizacyjnych", kind: "serpPreview", after: "list" },
  { lang: "ru", slug: "seo-optimizaciya-i-strategiya", h2: "SEO-оптимизация и ее внедрение", kind: "serpPreview", after: "list" },
  { lang: "ru", slug: "seo-optimizaciya-i-strategiya", h2: "Как строится работа по SEO-продвижению", kind: "queryMap", after: "list" },
  // Ecommerce SEO
  { lang: "en", slug: "ecommerce-seo-services", h2: "Faceted navigation and duplicates", kind: "gscIndexing", after: "para:1" },
  { lang: "pl", slug: "pozycjonowanie-sklepow-internetowych", h2: "Filtry i duplikaty", kind: "gscIndexing", after: "para:1" },
  { lang: "ru", slug: "prodvizhenie-internet-magazina", h2: "Раскрутка сайта интернет-магазина: фильтры и дубли", kind: "gscIndexing", after: "para:1" },
  // Traffic drop recovery
  { lang: "en", slug: "traffic-drop-recovery", h2: "Why the date the traffic dropped", kind: "trafficDrop", after: "para:2" },
  { lang: "pl", slug: "odzyskanie-pozycji-po-spadku-ruchu", h2: "Dlaczego data spadku ruchu", kind: "trafficDrop", after: "para:2" },
  { lang: "ru", slug: "vosstanovlenie-pozitsiy-posle-padeniya-trafika", h2: "Почему дата падения трафика", kind: "trafficDrop", after: "para:2" },
  // Local SEO
  { lang: "en", slug: "local-seo-services", h2: "Why local search is decided above your website", kind: "mapsCard", after: "para:1" },
  { lang: "pl", slug: "pozycjonowanie-lokalne", h2: "Dlaczego wyszukiwanie lokalne rozstrzyga", kind: "mapsCard", after: "para:1" },
  { lang: "ru", slug: "lokalnoe-seo-prodvizhenie", h2: "Почему локальный поиск решается выше", kind: "mapsCard", after: "para:1" },
];

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const key = () => crypto.randomBytes(6).toString("hex");
const text = (b) => (b && Array.isArray(b.children) ? b.children.map((c) => c.text || "").join("") : "");
const isPara = (b) => b && b._type === "block" && (b.style || "normal") === "normal" && !b.listItem && text(b).trim() !== "";
const isListItem = (b) => b && b._type === "block" && b.listItem === "bullet";
const isH2 = (b) => b && b._type === "block" && b.style === "h2";

(async () => {
  const pages = [...new Set(PLACES.map((p) => `${p.lang}|${p.slug}`))];
  const tx = client.transaction();
  let writes = 0;

  for (const id of pages) {
    const [lang, slug] = id.split("|");
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]`,
      { lang, slug },
    );
    if (!doc) {
      console.log(`! page not found: ${lang}/${slug}`);
      continue;
    }
    const draft = await client.fetch(`*[_id == $id][0]{_id}`, { id: `drafts.${doc._id}` });
    if (draft) {
      console.log(`! ${lang}/${slug}: a draft exists — publish or discard it in Studio, then run again`);
      continue;
    }
    console.log(`${lang}/${slug} — ${doc.title}`);
    const blocks = JSON.parse(JSON.stringify(doc.contentBlocks || []));
    const touched = new Set();

    for (const place of PLACES.filter((p) => p.lang === lang && p.slug === slug)) {
      const block = blocks.find((b) => b._type === "textContent" && (b.content || []).some((x) => isH2(x) && text(x).startsWith(place.h2)));
      if (!block) {
        console.log(`  ! chapter not found: “${place.h2}…”`);
        continue;
      }
      const content = block.content;
      if (content.some((b) => b._type === "pageSnippet" && b.kind === place.kind)) {
        console.log(`  · ${place.kind} already there`);
        continue;
      }
      const start = content.findIndex((b) => isH2(b) && text(b).startsWith(place.h2));
      let end = content.findIndex((b, i) => i > start && isH2(b));
      if (end < 0) end = content.length;
      let at = -1;
      if (place.after === "list") {
        const items = content.slice(start, end).map((b, i) => (isListItem(b) ? start + i : -1)).filter((i) => i >= 0);
        if (items.length) at = items[items.length - 1] + 1;
      } else {
        const n = Number(place.after.split(":")[1] || 1);
        const paras = content.map((b, i) => (i > start && i < end && isPara(b) ? i : -1)).filter((i) => i >= 0);
        if (paras.length >= n) at = paras[n - 1] + 1;
      }
      if (at < 0) {
        const paras = content.map((b, i) => (i > start && i < end && isPara(b) ? i : -1)).filter((i) => i >= 0);
        at = paras.length ? paras[0] + 1 : end;
        console.log(`  ~ ${place.kind}: “${place.after}” not found, placed after the first paragraph`);
      }
      content.splice(at, 0, { _key: key(), _type: "pageSnippet", kind: place.kind });
      touched.add(block._key);
      console.log(`  + ${place.kind.padEnd(12)} in “${place.h2}…”`);
    }

    for (const k of touched) {
      const block = blocks.find((b) => b._key === k);
      tx.patch(doc._id, (p) => p.set({ [`contentBlocks[_key=="${k}"].content`]: block.content }));
      writes++;
    }
  }

  if (!writes) return console.log("\nNothing to write.");
  if (!APPLY) return console.log("\nDry run. Run with --apply to write.");
  await tx.commit();
  console.log("\nWritten.");
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
