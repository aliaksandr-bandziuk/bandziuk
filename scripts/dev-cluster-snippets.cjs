// Stage 3, web development cluster (2026-11-29): places the five dev snippets
// (PageSpeed scores, loading waterfall, language switcher, Sanity editor,
// redirect map) in their chapters on the performance audit, multilingual,
// Next.js and redesign pages in EN, PL and RU. Only adds pageSnippet blocks;
// the page text is not changed. Safe to run twice.
//
//   node scripts/dev-cluster-snippets.cjs           dry run
//   node scripts/dev-cluster-snippets.cjs --apply   writes to Sanity
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");

// after: "list" = after the chapter's last list item; "para:N" = after its Nth non-empty paragraph
const PLACES = [
  // Performance and code audit
  { lang: "en", slug: "website-performance-and-code-audit", h2: "Core Web Vitals: LCP, INP and CLS", kind: "lighthouseScores", after: "para:3" },
  { lang: "en", slug: "website-performance-and-code-audit", h2: "JavaScript and rendering", kind: "jsWaterfall", after: "para:1" },
  { lang: "pl", slug: "audyt-wydajnosci-i-kodu", h2: "Core Web Vitals: LCP, INP i CLS", kind: "lighthouseScores", after: "para:3" },
  { lang: "pl", slug: "audyt-wydajnosci-i-kodu", h2: "JavaScript i renderowanie", kind: "jsWaterfall", after: "para:1" },
  { lang: "ru", slug: "uskorenie-saita-i-uluchshenie-poiskovoi-vidimosti", h2: "Core Web Vitals: LCP, INP и CLS", kind: "lighthouseScores", after: "para:3" },
  { lang: "ru", slug: "uskorenie-saita-i-uluchshenie-poiskovoi-vidimosti", h2: "JavaScript и рендеринг", kind: "jsWaterfall", after: "para:1" },
  // Multilingual websites
  { lang: "en", slug: "multilingual-website-development", h2: "Multilingual is a technical problem", kind: "langSwitch", after: "para:2" },
  { lang: "pl", slug: "tworzenie-stron-wielojezycznych", h2: "Wielojęzyczność to problem techniczny", kind: "langSwitch", after: "para:2" },
  { lang: "ru", slug: "razrabotka-multiyazychnogo-saita", h2: "Мультиязычность", kind: "langSwitch", after: "para:2" },
  // Next.js
  { lang: "en", slug: "nextjs-development-services", h2: "Headless CMS website with Next.js and Sanity", kind: "cmsEditor", after: "list" },
  { lang: "en", slug: "nextjs-development-services", h2: "Multilingual Next.js websites", kind: "langSwitch", after: "para:1" },
  { lang: "en", slug: "nextjs-development-services", h2: "Migration from WordPress to Next.js", kind: "redirectMap", after: "list" },
  { lang: "pl", slug: "strony-w-nextjs", h2: "Headless CMS Sanity", kind: "cmsEditor", after: "list" },
  { lang: "pl", slug: "strony-w-nextjs", h2: "Strony wielojęzyczne w Next.js", kind: "langSwitch", after: "para:1" },
  { lang: "pl", slug: "strony-w-nextjs", h2: "Przeniesienie strony z WordPressa do Next.js", kind: "redirectMap", after: "list" },
  { lang: "ru", slug: "razrabotka-na-nextjs", h2: "Headless CMS Sanity", kind: "cmsEditor", after: "list" },
  { lang: "ru", slug: "razrabotka-na-nextjs", h2: "Многоязычный сайт на Next.js", kind: "langSwitch", after: "para:1" },
  { lang: "ru", slug: "razrabotka-na-nextjs", h2: "Перенос сайта с WordPress на Next.js", kind: "redirectMap", after: "list" },
  // Website redesign
  { lang: "en", slug: "website-redesign-services", h2: "How a redesign keeps your SEO", kind: "redirectMap", after: "para:2" },
  { lang: "pl", slug: "przebudowa-strony-internetowej", h2: "Jak przebudowa zachowuje pozycje", kind: "redirectMap", after: "para:2" },
  { lang: "ru", slug: "redizayn-sayta", h2: "Как редизайн сохраняет позиции", kind: "redirectMap", after: "para:2" },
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
const isListItem = (b) => b && b._type === "block" && !!b.listItem; // bullet or numbered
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
      console.log(`  + ${place.kind.padEnd(16)} in “${place.h2}…”`);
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
