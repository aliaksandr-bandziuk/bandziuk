// scripts/redesign-article-headings.cjs
//
// The «website redesign without losing SEO» article sits at position ~19 for
// «(how to) redesign (a) website without losing seo» (GSC, 09–11.2026, ~2,000
// impressions, no clicks). Approved by the owner on 2026-12-02:
//   · EN meta title and H1 take the «How to …» wording of the queries;
//   · three H2s per language renamed (two started with Why / Dlaczego /
//     Почему, the third now names the redesign and the query);
//   · the FAQ answer «How do you redesign a website without losing SEO?» on
//     the three redesign service pages gets one sentence linking to the
//     article (the article linked to the service, not the other way round).
//
// Every change checks the current text first: a value already new is
// skipped, a value that is neither old nor new stops the run. Aborts on
// drafts. Dry run by default; one transaction with --apply.
//
//   node scripts/redesign-article-headings.cjs
//   node scripts/redesign-article-headings.cjs --apply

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
const key = () => crypto.randomBytes(6).toString("hex");

const ARTICLES = [
  {
    id: "blog-redesign-traffic-loss",
    fields: [
      {
        path: "seo.metaTitle",
        from: "Website Redesign Without Losing SEO: The Full Checklist",
        to: "How to Redesign a Website Without Losing SEO: Full Checklist",
      },
      {
        path: "title",
        from: "Website redesign without losing SEO: what to check before, during and after",
        to: "How to redesign a website without losing SEO: what to check before, during and after",
      },
    ],
    headings: [
      ["8ec1090762cc", "f7f30289e816", "Why a website redesign loses rankings and traffic", "Eight technical mistakes that cost rankings and traffic after a website redesign"],
      ["8ec1090762cc", "f1e0a743a205", "Why development and SEO are decided together at the design stage", "Development and SEO decided together when planning a website redesign"],
      ["c38b3a98348a", "04a7c3f5c95f", "Where to start: baseline, redirect map, staging, checks", "Where to start a website redesign without losing SEO: baseline, redirect map, staging, checks"],
    ],
  },
  {
    id: "blog-redesign-traffic-loss.pl",
    fields: [],
    headings: [
      ["05739abed3eb", "230e86c75307", "Dlaczego redesign strony obniża pozycje i ruch", "Osiem błędów technicznych, przez które redesign strony obniża pozycje i ruch"],
      ["05739abed3eb", "5b649c9a696f", "Dlaczego development i pozycjonowanie strony ustala się razem na etapie projektu", "Development i pozycjonowanie ustalane razem przy planowaniu redesignu strony"],
      ["4ef0589400f1", "99b0142b6322", "Od czego zacząć: pomiary, mapa przekierowań, staging, kontrole", "Od czego zacząć redesign strony bez utraty SEO: pomiary, mapa przekierowań, staging, kontrole"],
    ],
  },
  {
    id: "blog-redesign-traffic-loss.ru",
    fields: [],
    headings: [
      ["0e2d1dac248f", "eddcce5983f2", "Почему редизайн сайта роняет позиции и трафик", "Восемь технических ошибок, из-за которых после редизайна сайта падают позиции и трафик"],
      ["0e2d1dac248f", "e29a9afdc87a", "Почему разработку и SEO решают вместе на этапе дизайна", "Разработка и SEO решаются вместе при планировании редизайна сайта"],
      ["e716e259b496", "42ea479b437b", "С чего начать: замеры, карта редиректов, стейджинг, проверки", "С чего начать редизайн сайта без потери позиций: замеры, карта редиректов, стейджинг, проверки"],
    ],
  },
];

// [doc, faqBlock key, item key, answer block key, before, link text, after, href]
const FAQ_LINKS = [
  ["singlepage-website-redesign", "1f76b7ac726b", "9e998b50be31", "9160b54b57d1",
    " The full checklist, from the baseline to the checks after launch, is in the article ",
    "how to redesign a website without losing SEO", ".", "/blog/website-redesign-without-losing-traffic"],
  ["singlepage-website-redesign.pl", "51f0bd487177", "d58461832eff", "1738149e50d4",
    " Pełna lista kontrolna, od pomiarów wyjściowych po kontrole po starcie, jest w artykule ",
    "redesign strony bez utraty SEO", ".", "/pl/blog/redesign-strony-bez-utraty-ruchu"],
  ["singlepage-website-redesign.ru", "cb0968653a44", "c9ccebb267db", "0ab4b7f633fd",
    " Полный чеклист, от замеров до проверок после запуска, есть в статье ",
    "о редизайне сайта без потери SEO", ".", "/ru/blog/redizayn-sayta-bez-poteri-trafika"],
];

const get = (obj, p) => p.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const byKey = (arr, k) => (arr || []).find((x) => x._key === k);

async function main() {
  const ids = [...ARTICLES.map((a) => a.id), ...FAQ_LINKS.map((f) => f[0])];
  const drafts = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((i) => `drafts.${i}`) });
  if (drafts.length) {
    console.log(`Aborting: drafts exist, publish or discard them in Studio first: ${drafts.join(", ")}`);
    process.exit(1);
  }
  const docs = await client.fetch(`*[_id in $ids]`, { ids });
  const doc = (id) => {
    const d = docs.find((x) => x._id === id);
    if (!d) throw new Error(`${id} not found in Sanity`);
    return d;
  };
  const plan = new Map(); // id -> {rev, set: {}}
  const add = (d, p, v) => {
    if (!plan.has(d._id)) plan.set(d._id, { rev: d._rev, set: {} });
    plan.get(d._id).set[p] = v;
  };
  const check = (id, label, now, from, to) => {
    if (now === to) return console.log(`  skip  ${label}: already new`), false;
    if (now !== from) throw new Error(`${id} ${label}: text is «${now}», expected «${from}» — changed in Studio, check by hand`);
    console.log(`  ${label}\n        «${from}»\n      → «${to}»`);
    return true;
  };

  for (const a of ARTICLES) {
    const d = doc(a.id);
    console.log(`\n${a.id}`);
    for (const f of a.fields) if (check(a.id, f.path, get(d, f.path), f.from, f.to)) add(d, f.path, f.to);
    for (const [tk, hk, from, to] of a.headings) {
      const h = byKey(byKey(d.contentBlocks, tk)?.content, hk);
      if (!h) throw new Error(`${a.id}: heading ${tk}/${hk} not found`);
      if (h.children.length !== 1) throw new Error(`${a.id}: heading ${hk} has ${h.children.length} spans, edit by hand`);
      if (check(a.id, `${h.style.toUpperCase()} ${hk}`, h.children[0].text, from, to))
        add(d, `contentBlocks[_key=="${tk}"].content[_key=="${hk}"].children[_key=="${h.children[0]._key}"].text`, to);
    }
  }

  for (const [id, fk, ik, bk, before, text, after, href] of FAQ_LINKS) {
    const d = doc(id);
    const item = byKey(byKey(d.contentBlocks, fk)?.faq?.items, ik);
    const block = byKey(item?.answer, bk);
    if (!block) throw new Error(`${id}: FAQ answer ${fk}/${ik}/${bk} not found`);
    console.log(`\n${id} — FAQ «${item.question}»`);
    if ((block.markDefs || []).some((m) => m.href === href)) {
      console.log("  skip: the link is already there");
      continue;
    }
    const mk = key();
    const next = {
      ...block,
      markDefs: [...(block.markDefs || []), { _key: mk, _type: "link", href }],
      children: [
        ...block.children,
        { _key: key(), _type: "span", marks: [], text: before.replace(/^ /, block.children.at(-1).text.endsWith(" ") ? "" : " ") },
        { _key: key(), _type: "span", marks: [mk], text },
        { _key: key(), _type: "span", marks: [], text: after },
      ],
    };
    console.log(`  add: …${before}[${text}](${href})${after}`);
    add(d, `contentBlocks[_key=="${fk}"].faq.items[_key=="${ik}"].answer[_key=="${bk}"]`, next);
  }

  if (!plan.size) return console.log("\nNothing to do.");
  if (!APPLY) return console.log(`\nDry run: ${plan.size} documents to change, nothing written. Add --apply to write.`);
  const tx = client.transaction();
  for (const [id, p] of plan) tx.patch(id, (patch) => patch.ifRevisionId(p.rev).set(p.set));
  await tx.commit();
  console.log(`\nWritten: ${[...plan.keys()].join(", ")}. The webhook revalidates the pages.`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
