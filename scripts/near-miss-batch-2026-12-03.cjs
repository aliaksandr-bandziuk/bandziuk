// scripts/near-miss-batch-2026-12-03.cjs
//
// One batch of on-page fixes from the 03.12.2026 review (GSC, three months),
// approved by the owner in the Claude Doc «Правки по разбору 03.12»:
//   · /b2b-seo — title and H1 for «b2b seo services / consultant»;
//   · /services/ai-visibility-audit — H2 for «chatgpt visibility audit»;
//   · /seo-for-startups, /b2b-seo, /seo-for-it-companies, /manufacturing-seo —
//     one sentence at the end of the AI section linking to
//     /services/ai-seo-consultant (indexed, no impressions in 16 months);
//   · location hubs (en, pl, ru) — vague headings renamed, the «how projects
//     are set up» H3 becomes an H2 with three question H3s: invoicing in euros,
//     remote work, what to check before hiring abroad (no citations on these
//     questions in the November AI measurement);
//   · /seo-for-it-companies — «tech companies» in title, H1 and one H2;
//   · /seo-for-plastic-surgeons — «cosmetic surgeons» and «consultant»;
//   · /manufacturing-seo — new H2 on brick and building materials makers.
// The landing fixtures in src/dev-fixtures carry the same text.
//
// Each change checks the current text first: already done → skipped; neither
// old nor new → the run stops. Aborts on drafts. One transaction with --apply.
//   node scripts/near-miss-batch-2026-12-03.cjs            dry run
//   node scripts/near-miss-batch-2026-12-03.cjs --apply

const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const APPLY = process.argv.includes("--apply") || process.argv.includes("-apply");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const AI_LINK = ["plink", "The AI search part on its own, without the rest of SEO, is what I do as an ", "AI SEO consultant", "/services/ai-seo-consultant", "."];

const OPS = [
  // B2B
  { id: "singlepage-b2b-seo", set: "seo.metaTitle", from: "SEO for B2B Companies: Leads, Not Traffic | Bandziuk", to: "B2B SEO Services and B2B SEO Consultant | Bandziuk" },
  { id: "singlepage-b2b-seo", set: "heading", from: "B2B SEO Services", to: "B2B SEO services and consulting" },
  { id: "singlepage-b2b-seo", insertBefore: ["b0003zw", "h000432"], done: "is what I do as an ", blocks: [AI_LINK] },

  // AI visibility audit
  { id: "service-ai-visibility-audit", heading: ["406dd1a14ce7", "341b6d7781b2"],
    from: "ChatGPT, Perplexity, Gemini and Google's AI Overviews: what the audit checks on each",
    to: "ChatGPT visibility audit, Perplexity, Gemini and Google AI Overviews: what the audit checks on each" },

  // Links to the AI SEO consultant page
  { id: "singlepage-seo-for-startups", insertBefore: ["b0008tw", "h0008wk"], done: "is what I do as an ", blocks: [AI_LINK] },
  { id: "singlepage-seo-for-it-companies", insertBefore: ["b00063r", "h000676"], done: "is what I do as an ", blocks: [AI_LINK] },
  { id: "singlepage-manufacturing-seo", insertBefore: ["b00000e", "h00003d"], done: "is what I do as an ", blocks: [AI_LINK] },

  // IT companies
  { id: "singlepage-seo-for-it-companies", set: "seo.metaTitle", from: "IT Company SEO: Services, Stack, AI Answers | Bandziuk", to: "IT & Tech Company SEO: Services, Stack, AI | Bandziuk" },
  { id: "singlepage-seo-for-it-companies", set: "heading", from: "SEO for IT Companies", to: "SEO for IT companies and tech companies" },
  { id: "singlepage-seo-for-it-companies", heading: ["b00063r", "h00063u"],
    from: "SEO for IT companies: service, technology and industry in one search",
    to: "SEO for IT and tech companies: service, technology and industry in one search" },

  // Plastic surgeons
  { id: "singlepage-seo-for-plastic-surgeons", set: "seo.metaTitle", from: "Plastic Surgeon SEO: Procedures, Galleries, AI", to: "Plastic & Cosmetic Surgeon SEO Consultant | Bandziuk" },
  { id: "singlepage-seo-for-plastic-surgeons", set: "heading", from: "SEO for Plastic Surgeons and Plastic Surgery Practices", to: "SEO for plastic and cosmetic surgeons" },

  // Manufacturing: brick and building materials
  { id: "singlepage-manufacturing-seo", insertBefore: ["b00000e", "h000026"], done: "SEO for brick and building materials manufacturers", blocks: [
    ["h2", "SEO for brick and building materials manufacturers: product, format and certification pages"],
    ["p", "Brick, block and building materials makers sell to architects, contractors and merchants, and each of them searches differently. An architect looks for a finish, a colour or a format. A contractor looks for availability and the delivery area. A merchant looks for a supplier who can cover a region."],
    ["p", "So the site needs one page per product family, with formats, finishes, strength classes and certifications written as text, not locked in a PDF datasheet. Add pages for the regions you deliver to. ChatGPT and Google AI Overviews use the same facts when a buyer asks which manufacturers supply a given brick in their area."],
  ] },

  // Location hubs — EN
  { id: "singlepage-locations", heading: ["00a9a712b4c1", "b46f33eb853c"], from: "What actually differs from one market to another", to: "Website development and SEO for another market: what changes by country" },
  { id: "singlepage-locations", heading: ["00a9a712b4c1", "40625af59bff"], from: "Which of these pages applies to you", to: "Choosing the market page that applies to your business" },
  { id: "singlepage-locations", heading: ["00a9a712b4c1", "fc5058ab97c5"], style: "h2", from: "How projects are set up", to: "Working with a web developer and SEO consultant from Poland: contract, invoicing and time zones" },
  { id: "singlepage-locations", insertAfter: ["00a9a712b4c1", "fb06fceb4739"], done: "Can a web developer in Poland invoice an EU company in euros?", blocks: [
    ["h3", "Can a web developer in Poland invoice an EU company in euros?"],
    ["p", "Yes. I work as a registered business in Warsaw and invoice in euros. For a company in another EU country the invoice goes without Polish VAT under the reverse-charge rule, so both sides need a valid EU VAT number. Polish clients can be invoiced in złoty, euros or dollars."],
    ["h3", "Working remotely across European time zones: calls, replies and access"],
    ["p", "I work Monday to Saturday, 9:00–17:00 Warsaw time, in English, Polish or Russian. Calls are scheduled in your working hours, and I reply the same day. The domain, hosting and repository sit in your accounts from the start, so access never depends on me being online."],
    ["h3", "Checklist before hiring a web developer in another country"],
    ["p", "Five things, whoever you hire:"],
    ["li", "whether they can invoice your company in your currency, and how VAT is handled between your countries;"],
    ["li", "which language the contract is in and which country's law governs it;"],
    ["li", "whether the domain, hosting and repository will be registered to you;"],
    ["li", "how many working hours you share, and how fast replies come in practice;"],
    ["li", "whether you talk to the person doing the work or to an intermediary."],
  ] },

  // Location hubs — PL
  { id: "singlepage-locations.pl", heading: ["e99475c89301", "d7402b363c9e"], from: "Co realnie różni się między rynkami", to: "Strona internetowa i SEO na inny rynek: co zmienia się w zależności od kraju" },
  { id: "singlepage-locations.pl", heading: ["e99475c89301", "e3be5b452a67"], from: "Która z tych podstron dotyczy Was", to: "Wybór podstrony rynku dla Waszej firmy" },
  { id: "singlepage-locations.pl", heading: ["e99475c89301", "64abefd6fea4"], style: "h2", from: "Jak układa się współpraca", to: "Współpraca z wykonawcą strony i SEO z Warszawy: umowa, faktura i strefy czasowe" },
  { id: "singlepage-locations.pl", insertAfter: ["e99475c89301", "0dc134d2ec5c"], done: "Czy wykonawca z Polski może wystawić fakturę firmie z UE w euro?", blocks: [
    ["h3", "Czy wykonawca z Polski może wystawić fakturę firmie z UE w euro?"],
    ["p", "Tak. Prowadzę zarejestrowaną działalność w Warszawie. Firmom z Polski wystawiam fakturę w złotych, euro lub dolarach. Firmie z innego kraju UE wystawiam fakturę w euro bez polskiego VAT, w mechanizmie odwrotnego obciążenia, więc obie strony potrzebują ważnego numeru VAT-UE."],
    ["h3", "Zdalna współpraca z wykonawcą strony: godziny pracy, odpowiedzi i dostępy"],
    ["p", "Pracuję od poniedziałku do soboty, w godzinach 9:00–17:00, po polsku, angielsku i rosyjsku. Spotkania online ustalamy w Waszych godzinach pracy, a odpowiadam tego samego dnia. Z firmami z Warszawy i okolic mogę spotkać się osobiście, a przy większym projekcie dojadę też do innych miast w Polsce. Domena, hosting i repozytorium od początku są na Waszych kontach, więc dostęp nie zależy ode mnie."],
    ["h3", "Na co zwrócić uwagę, zlecając stronę wykonawcy z innego kraju"],
    ["p", "Pięć rzeczy, niezależnie od wykonawcy:"],
    ["li", "czy wystawi fakturę Waszej firmie w Waszej walucie i jak rozliczany jest VAT między krajami;"],
    ["li", "w jakim języku jest umowa i prawo którego kraju ją reguluje;"],
    ["li", "czy domena, hosting i repozytorium będą zarejestrowane na Was;"],
    ["li", "ile godzin pracy macie wspólnych i jak szybko faktycznie przychodzą odpowiedzi;"],
    ["li", "czy rozmawiacie z osobą, która wykonuje pracę, czy z pośrednikiem."],
  ] },

  // Location hubs — RU
  { id: "singlepage-locations.ru", heading: ["66428991bd04", "35e4c3cb461f"], from: "Что действительно различается от рынка к рынку", to: "Сайт и продвижение на другой рынок: что меняется от страны к стране" },
  { id: "singlepage-locations.ru", heading: ["66428991bd04", "ad75fa8fd0f1"], from: "Какая из этих страниц про вас", to: "Как выбрать страницу рынка для вашей компании" },
  { id: "singlepage-locations.ru", heading: ["66428991bd04", "f5b93b1fe8e3"], style: "h2", from: "Как устроена работа", to: "Работа с разработчиком и SEO-специалистом из Польши: договор, счёт и часовые пояса" },
  { id: "singlepage-locations.ru", insertAfter: ["66428991bd04", "4f7f04b64adb"], done: "Может ли подрядчик из Польши выставить счёт в евро компании из ЕС?", blocks: [
    ["h3", "Может ли подрядчик из Польши выставить счёт в евро компании из ЕС?"],
    ["p", "Да. Я работаю как зарегистрированный бизнес в Варшаве и выставляю счета в евро. Компании из другой страны ЕС счёт выставляется без польского НДС по механизму обратного начисления, поэтому обеим сторонам нужен действующий номер плательщика НДС в ЕС. Польским клиентам — в злотых, евро или долларах."],
    ["h3", "Удалённая работа с разработчиком из другой страны: часы, ответы и доступы"],
    ["p", "Работаю с понедельника по субботу, 9:00–17:00 по Варшаве, на русском, английском и польском. Созвоны ставим в ваши рабочие часы, отвечаю в тот же день. Домен, хостинг и репозиторий с самого начала оформлены на вас, поэтому доступы не зависят от того, на связи ли я."],
    ["h3", "На что смотреть, заказывая сайт у подрядчика из другой страны"],
    ["p", "Пять вещей, кого бы вы ни выбрали:"],
    ["li", "выставит ли он счёт вашей компании в вашей валюте и как считается НДС между странами;"],
    ["li", "на каком языке договор и право какой страны к нему применяется;"],
    ["li", "будут ли домен, хостинг и репозиторий оформлены на вас;"],
    ["li", "сколько рабочих часов у вас общих и как быстро на деле приходят ответы;"],
    ["li", "говорите ли вы с тем, кто делает работу, или с посредником."],
  ] },
];

const key = () => crypto.randomBytes(6).toString("hex");
const plain = (b) => (b.children || []).map((c) => c.text).join("");
const get = (obj, p) => p.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const byKey = (arr, k) => (arr || []).find((x) => x._key === k);
const span = (text, marks = []) => ({ _key: key(), _type: "span", marks, text });
function block([kind, ...a]) {
  if (kind === "plink") {
    const mk = key();
    return { _key: key(), _type: "block", style: "normal", markDefs: [{ _key: mk, _type: "link", href: a[2] }],
      children: [span(a[0]), span(a[1], [mk]), span(a[3])] };
  }
  const b = { _key: key(), _type: "block", style: kind === "li" ? "normal" : kind, markDefs: [], children: [span(a[0])] };
  if (kind === "li") Object.assign(b, { listItem: "bullet", level: 1 });
  return b;
}
const show = ([kind, ...a]) => (kind === "plink" ? `  ${a[0]}[${a[1]}](${a[2]})${a[3]}` : kind === "li" ? `  • ${a[0]}` : kind === "p" ? `  ${a[0]}` : `${kind.toUpperCase()} ${a[0]}`);
const short = (t) => (t.length > 110 ? t.slice(0, 109) + "…" : t);

(async () => {
  const ids = [...new Set(OPS.map((o) => o.id))];
  const drafts = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((i) => `drafts.${i}`) });
  if (drafts.length) {
    console.log(`Aborting: drafts exist, publish or discard them in Studio first: ${drafts.join(", ")}`);
    process.exit(1);
  }
  const docs = await client.fetch(`*[_id in $ids]`, { ids });
  const patches = []; // {id, rev, op}
  let skipped = 0;
  let last = "";
  for (const o of OPS) {
    const d = docs.find((x) => x._id === o.id);
    if (!d) throw new Error(`${o.id} not found`);
    if (last !== o.id) console.log(`\n${o.id}`);
    last = o.id;
    const add = (op) => patches.push({ id: d._id, rev: d._rev, op });

    if (o.set) {
      const now = get(d, o.set);
      if (now === o.to) { skipped++; continue; }
      if (now !== o.from) throw new Error(`${o.id} ${o.set} is «${now}», expected «${o.from}»`);
      console.log(`  ${o.set}: «${o.from}» → «${o.to}»`);
      add((p) => p.set({ [o.set]: o.to }));
    } else if (o.heading) {
      const [tk, hk] = o.heading;
      const h = byKey(byKey(d.contentBlocks, tk)?.content, hk);
      if (!h || h.children.length !== 1) throw new Error(`${o.id}: heading ${hk} not found or split into spans`);
      const now = plain(h);
      if (now === o.to && (!o.style || h.style === o.style)) { skipped++; continue; }
      if (now !== o.from && now !== o.to) throw new Error(`${o.id} heading ${hk} is «${now}», expected «${o.from}»`);
      const base = `contentBlocks[_key=="${tk}"].content[_key=="${hk}"]`;
      const set = { [`${base}.children[_key=="${h.children[0]._key}"].text`]: o.to };
      if (o.style) set[`${base}.style`] = o.style;
      console.log(`  ${h.style.toUpperCase()}${o.style && o.style !== h.style ? ` → ${o.style.toUpperCase()}` : ""}: «${short(now)}» → «${short(o.to)}»`);
      add((p) => p.set(set));
    } else {
      const [tk, ak] = o.insertBefore || o.insertAfter;
      const text = byKey(d.contentBlocks, tk);
      const anchor = byKey(text?.content, ak);
      if (!anchor) throw new Error(`${o.id}: anchor block ${ak} not found`);
      if (JSON.stringify(text.content).includes(o.done)) { skipped++; continue; }
      const where = o.insertBefore ? "before" : "after";
      console.log(`  insert ${where} «${short(plain(anchor))}»:`);
      for (const b of o.blocks) console.log(`    ${short(show(b))}`);
      const blocks = o.blocks.map(block);
      add((p) => p.insert(where, `contentBlocks[_key=="${tk}"].content[_key=="${ak}"]`, blocks));
    }
  }
  if (skipped) console.log(`\n${skipped} already done, skipped.`);
  if (!patches.length) return console.log("Nothing to do.");
  const docsTouched = new Set(patches.map((p) => p.id)).size;
  if (!APPLY) return console.log(`\nDry run: ${patches.length} changes in ${docsTouched} documents, nothing written. Add --apply to write.`);
  // One insert per patch; the revision guard on each document's first patch.
  const tx = client.transaction();
  const guarded = new Set();
  for (const p of patches) {
    const first = !guarded.has(p.id);
    guarded.add(p.id);
    tx.patch(p.id, (patch) => p.op(first ? patch.ifRevisionId(p.rev) : patch));
  }
  await tx.commit();
  console.log(`\nWritten: ${patches.length} changes in ${docsTouched} documents. The webhook revalidates the pages.`);
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
