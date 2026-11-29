// Stage 3, GEO/AI cluster (2026-11-29): places the five GEO snippets in their
// chapters on the ChatGPT SEO, AI SEO and LLM SEO pages in EN, PL and RU. Only adds pageSnippet blocks;
// the page text is not changed. Safe to run twice.
//
//   node scripts/geo-cluster-snippets.cjs           dry run
//   node scripts/geo-cluster-snippets.cjs --apply   writes to Sanity
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");

// after: "list" = after the chapter's last list item; "para:N" = after its Nth non-empty paragraph
const PLACES = [
  // ChatGPT SEO
  { lang: "en", slug: "chatgpt-seo-services", h2: "How ChatGPT search picks", kind: "sourcesBars", after: "list" },
  { lang: "en", slug: "chatgpt-seo-services", h2: "OpenAI crawlers", kind: "robotsFile", after: "list" },
  { lang: "pl", slug: "pozycjonowanie-w-chatgpt", h2: "Jak wyszukiwanie ChatGPT wybiera firmy", kind: "sourcesBars", after: "list" },
  { lang: "pl", slug: "pozycjonowanie-w-chatgpt", h2: "Roboty OpenAI", kind: "robotsFile", after: "list" },
  { lang: "ru", slug: "prodvizhenie-v-chatgpt", h2: "Как поиск ChatGPT выбирает компании", kind: "sourcesBars", after: "list" },
  { lang: "ru", slug: "prodvizhenie-v-chatgpt", h2: "Роботы OpenAI", kind: "robotsFile", after: "list" },
  // AI SEO services
  { lang: "en", slug: "ai-seo-services", h2: "How AI assistants decide", kind: "aiAnswer", after: "para:1" },
  { lang: "pl", slug: "uslugi-ai-seo", h2: "Jak asystenci AI wybierają firmy", kind: "aiAnswer", after: "para:1" },
  { lang: "ru", slug: "ai-seo-prodvizhenie", h2: "Как нейросети выбирают", kind: "aiAnswer", after: "para:1" },
  // LLM SEO
  { lang: "en", slug: "llm-seo-services", h2: "Entity clarity", kind: "entityFacts", after: "para:1" },
  { lang: "en", slug: "llm-seo-services", h2: "How LLM visibility is measured", kind: "modelMatrix", after: "para:1" },
  { lang: "pl", slug: "llm-seo", h2: "Jednoznaczna firma", kind: "entityFacts", after: "para:1" },
  { lang: "pl", slug: "llm-seo", h2: "Jak mierzę widoczność w każdym modelu", kind: "modelMatrix", after: "para:1" },
  { lang: "ru", slug: "llm-seo", h2: "Однозначная компания", kind: "entityFacts", after: "para:1" },
  { lang: "ru", slug: "llm-seo", h2: "Как замеряется видимость в каждой модели", kind: "modelMatrix", after: "para:1" },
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
