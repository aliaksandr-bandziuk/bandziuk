// Stage 3, GEO/AI cluster, part 2 (2026-11-29): the ready GEO snippets on the
// remaining AI pages — AEO, AI visibility audit, fixing AI misinformation,
// AI brand monitoring, AI search readiness — in EN, PL and RU. Only adds pageSnippet blocks;
// the page text is not changed. Safe to run twice.
//
//   node scripts/geo-cluster-snippets-2.cjs           dry run
//   node scripts/geo-cluster-snippets-2.cjs --apply   writes to Sanity
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");

// after: "list" = after the chapter's last list item; "para:N" = after its Nth non-empty paragraph
const PLACES = [
  // AEO (no RU version of this page)
  { lang: "en", slug: "answer-engine-optimization-services", h2: "What answer engine optimization changes on a page", kind: "aiAnswer", after: "para:1" },
  { lang: "pl", slug: "pozycjonowanie-w-ai-i-chatgpt", h2: "Co pozycjonowanie w AI zmienia na stronie", kind: "aiAnswer", after: "para:1" },
  // AI visibility audit
  { lang: "en", slug: "ai-visibility-audit", h2: "Why an AI visibility audit is a measurement", kind: "modelMatrix", after: "para:3" },
  { lang: "en", slug: "ai-visibility-audit", h2: "ChatGPT, Perplexity, Gemini and Google", kind: "sourcesBars", after: "list" },
  { lang: "pl", slug: "audyt-widocznosci-w-ai", h2: "Dlaczego audyt widoczności w AI", kind: "modelMatrix", after: "para:3" },
  { lang: "ru", slug: "audit-vidimosti-v-ii-poiske", h2: "Почему аудит видимости в ИИ", kind: "modelMatrix", after: "para:3" },
  // Fix AI misinformation: after "one corrected page against six stale ones loses"
  { lang: "en", slug: "fix-ai-misinformation", h2: "Why wrong information in ChatGPT", kind: "entityFacts", after: "para:5" },
  { lang: "pl", slug: "poprawa-blednych-danych-w-ai", h2: "Dlaczego błędne dane w ChatGPT", kind: "entityFacts", after: "para:5" },
  { lang: "ru", slug: "ispravlenie-nevernyh-dannyh-v-ii", h2: "Почему неверные данные в ChatGPT", kind: "entityFacts", after: "para:5" },
  // AI brand monitoring: before "what actually changes month to month"
  { lang: "en", slug: "ai-brand-monitoring", h2: "Why AI brand monitoring", kind: "modelMatrix", after: "para:2" },
  { lang: "pl", slug: "monitoring-marki-w-ai", h2: "Dlaczego monitoring marki w AI", kind: "modelMatrix", after: "para:2" },
  { lang: "ru", slug: "monitoring-brenda-v-ii", h2: "Почему мониторинг бренда в ИИ", kind: "modelMatrix", after: "para:2" },
  // AI search readiness: after "that's why brand language disappears"
  { lang: "en", slug: "ai-search-readiness", h2: "Why AI search readiness", kind: "aiAnswer", after: "para:6" },
  { lang: "pl", slug: "przygotowanie-strony-do-wyszukiwania-ai", h2: "Dlaczego gotowość na wyszukiwanie AI", kind: "aiAnswer", after: "para:6" },
  { lang: "ru", slug: "podgotovka-saita-k-ii-poisku", h2: "Почему подготовка к ИИ-поиску", kind: "aiAnswer", after: "para:6" },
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
