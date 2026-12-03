// scripts/remove-honest-wording.cjs
//
// Headings (H1, H2, H3, step titles) and meta titles / descriptions that
// carried «честный» / «uczciwy» / «honest», rewritten in all three languages:
// 24 headings and 4 meta fields, approved by the owner on 2026-12-02 and
// applied the same day. Body text was left as it is.
//
// Each edit checks the current text: already new → skipped; neither old nor
// new → the run stops (the text was changed in Studio, check by hand).
// Aborts on drafts. Dry run by default; one transaction with --apply.
//
//   node scripts/remove-honest-wording.cjs
//   node scripts/remove-honest-wording.cjs --apply

const path = require("path");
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

// field: whole value (or a part of it with part: true); heading: [text block key, heading key];
// step: [steps block key, step key]
const EDITS = [
  // SEO report article
  { id: "blog-branded-traffic-bought-links", heading: ["799dc091a20c", "0a295a8e0e90"],
    from: "What an honest SEO report looks like",
    to: "SEO report without inflated numbers: the figures a normal one shows" },
  { id: "blog-branded-traffic-bought-links.pl", heading: ["1a67d8242278", "caf9d1f31b82"],
    from: "Jak wygląda uczciwy raport z pozycjonowania strony",
    to: "Raport z pozycjonowania strony bez zawyżonych liczb: jak wygląda prawidłowy" },
  { id: "blog-branded-traffic-bought-links.ru", heading: ["be7e2422ff0a", "6c03379fde8c"],
    from: "Как выглядит честный отчёт по SEO-продвижению сайта",
    to: "Отчёт по SEO-продвижению сайта без накруток: как выглядит нормальный" },

  // Hidden demand article
  { id: "blog-hidden-demand", heading: ["06823580be29", "8a0a3328747b"],
    from: "Programmatic SEO done honestly: why three hundred landing pages is a map, not spam",
    to: "Programmatic SEO done right: three hundred landing pages as a map, not spam" },
  { id: "blog-hidden-demand.pl", heading: ["2c7c26d18e02", "5799f77373e1"],
    from: "Programmatic SEO zrobione uczciwie: dlaczego trzysta podstron to mapa, a nie spam",
    to: "Programmatic SEO zrobione dobrze: trzysta podstron jako mapa, a nie spam" },
  { id: "blog-hidden-demand.ru", heading: ["baf36ffff848", "aa5147e3bc8f"],
    from: "Программные страницы, сделанные честно: почему триста посадочных — это карта, а не спам",
    to: "Программные страницы, сделанные правильно: триста посадочных как карта, а не спам" },

  // llms.txt article
  { id: "blog-llms-txt.pl", field: "title",
    from: "Czy Twoja strona potrzebuje pliku llms.txt? Uczciwa odpowiedź",
    to: "Czy Twoja strona potrzebuje pliku llms.txt? Kiedy tak, a kiedy nie" },
  { id: "blog-llms-txt.ru", field: "title",
    from: "Нужен ли сайту файл llms.txt: честный ответ",
    to: "Нужен ли сайту файл llms.txt: когда да, а когда нет" },
  { id: "blog-llms-txt.ru", field: "seo.metaTitle",
    from: "Нужен ли сайту файл llms.txt: честный ответ на 2026 год",
    to: "Файл llms.txt для сайта в 2026 году: нужен или нет" },

  // Small business SEO article
  { id: "blog-small-business-seo.pl", heading: ["c25cf140e494", "7b1f315f357c"],
    from: "Linki i wzmianki, które mała firma może zdobyć uczciwie",
    to: "Linki i wzmianki, które mała firma może zdobyć bez kupowania" },
  { id: "blog-small-business-seo.ru", heading: ["356fd7952477", "fef9b78d5892"],
    from: "Ссылки на сайт и упоминания, которые малый бизнес может получить честно",
    to: "Ссылки на сайт и упоминания, которые малый бизнес может получить без покупки" },

  // Website cost article
  { id: "blog-small-business-website-cost.pl", field: "seo.metaDescription", part: true,
    from: "jak odróżnić uczciwą cenę od złej", to: "jak odróżnić rozsądną cenę od złej" },
  { id: "blog-small-business-website-cost.ru", field: "seo.metaDescription", part: true,
    from: "как отличить честную цену от плохой", to: "как отличить адекватную цену от плохой" },
  { id: "blog-small-business-website-cost.ru", heading: ["e10223f28553", "13f03c892641"],
    from: "Сколько берут за создание сайта и как понять, честная ли цена",
    to: "Сколько берут за создание сайта и как понять, адекватна ли цена" },

  // RU bad SEO specialist article
  { id: "90cd9906-6186-4afd-be5c-1d1243f2c844", field: "seo.metaDescription", part: true,
    from: "Честный разбор от эксперта.", to: "Разбор от практикующего SEO-специалиста." },

  // AI misinformation correction
  { id: "service-ai-misinformation-correction", heading: ["de88a38a5281", "b-19"],
    from: "The honest limit: what can't be corrected in ChatGPT or any AI answer",
    to: "Limits of AI correction: what can't be corrected in ChatGPT or any AI answer" },
  { id: "service-ai-misinformation-correction.pl", heading: ["df998e2e8319", "b-19"],
    from: "Uczciwa granica: czego nie da się poprawić w ChatGPT ani w żadnej odpowiedzi AI",
    to: "Granice korekty w AI: czego nie da się poprawić w ChatGPT ani w żadnej odpowiedzi AI" },
  { id: "service-ai-misinformation-correction.ru", heading: ["f0e403e99a2a", "b-51"],
    from: "Честная граница: что нельзя исправить ни в ChatGPT, ни в любом другом ответе ИИ",
    to: "Пределы исправления данных в ИИ: что нельзя исправить ни в ChatGPT, ни в любом другом ответе ИИ" },

  // Niche pages
  { id: "singlepage-bank-seo", heading: ["b0005ll", "h0005n0"],
    from: "How long results take at a bank, honestly stated",
    to: "Bank SEO timeline: how long results take in a regulated institution" },
  { id: "singlepage-security-company-seo", heading: ["b0002j7", "h0002jx"],
    from: "The honest limit: search will not win you a tender",
    to: "Limits of security company SEO: search will not win you a tender" },
  { id: "singlepage-orthodontist-website-design", heading: ["b0003ak", "h0003b7"],
    from: "Before-and-after smile galleries on an orthodontist website: consent and honest photos",
    to: "Before-and-after smile galleries on an orthodontist website: patient consent and real case photos" },
  { id: "singlepage-locksmith-seo.pl", heading: ["b0008uj", "h0008uy"],
    from: "Fałszywe wizytówki ślusarzy w Mapach Google: jak wygrać uczciwą firmą",
    to: "Fałszywe wizytówki ślusarzy w Mapach Google: jak wygrać z nimi prawdziwym zakładem" },

  // Market pages: first step of «how the work starts»
  { id: "singlepage-seo-australia", step: ["16746efef0b7", "78710c9eaa4f"],
    from: "An honest read on whether the ceiling justifies the budget",
    to: "Audit: whether the Australian market ceiling justifies the budget" },
  { id: "singlepage-seo-australia.pl", step: ["9d8f59227c05", "968149da04f7"],
    from: "Uczciwa ocena, czy sufit uzasadnia budżet",
    to: "Audyt: czy pułap rynku australijskiego uzasadnia budżet" },
  { id: "singlepage-seo-australia.ru", step: ["dedfbf513f38", "455529959a06"],
    from: "Честная оценка, оправдывает ли потолок бюджет",
    to: "Аудит: оправдывает ли потолок австралийского рынка бюджет" },
  { id: "singlepage-seo-uk", step: ["5ac20211019e", "190db8b86aad"],
    from: "An honest read on whether it's worth entering",
    to: "Audit: whether the UK market is worth entering" },
  { id: "singlepage-seo-uk.pl", step: ["588111b96cca", "022aa164aab7"],
    from: "Uczciwa ocena, czy w ogóle warto wchodzić",
    to: "Audyt: czy w ogóle warto wchodzić na rynek brytyjski" },
  { id: "singlepage-seo-uk.ru", step: ["9493f9c430f9", "9eb2294d51a5"],
    from: "Честная оценка, стоит ли вообще заходить",
    to: "Аудит: стоит ли вообще выходить на британский рынок" },
];

const get = (obj, p) => p.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const byKey = (arr, k) => (arr || []).find((x) => x._key === k);

async function main() {
  const ids = [...new Set(EDITS.map((e) => e.id))];
  const drafts = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((i) => `drafts.${i}`) });
  if (drafts.length) {
    console.log(`Aborting: drafts exist, publish or discard them in Studio first: ${drafts.join(", ")}`);
    process.exit(1);
  }
  const docs = await client.fetch(`*[_id in $ids]`, { ids });
  const plan = new Map();
  let skipped = 0;
  let last = "";

  for (const e of EDITS) {
    const d = docs.find((x) => x._id === e.id);
    if (!d) throw new Error(`${e.id} not found in Sanity`);
    let now, setPath, label;
    if (e.field) {
      now = get(d, e.field);
      setPath = e.field;
      label = e.field;
    } else if (e.heading) {
      const [tk, hk] = e.heading;
      const h = byKey(byKey(d.contentBlocks, tk)?.content, hk);
      if (!h) throw new Error(`${e.id}: heading ${tk}/${hk} not found`);
      if (h.children.length !== 1) throw new Error(`${e.id}: heading ${hk} has ${h.children.length} spans, edit by hand`);
      now = h.children[0].text;
      setPath = `contentBlocks[_key=="${tk}"].content[_key=="${hk}"].children[_key=="${h.children[0]._key}"].text`;
      label = h.style.toUpperCase();
    } else {
      const [bk, sk] = e.step;
      const s = byKey(byKey(d.contentBlocks, bk)?.steps, sk);
      if (!s) throw new Error(`${e.id}: step ${bk}/${sk} not found`);
      now = s.title;
      setPath = `contentBlocks[_key=="${bk}"].steps[_key=="${sk}"].title`;
      label = "step title";
    }
    if (typeof now !== "string") throw new Error(`${e.id} ${label}: no text found`);

    const done = e.part ? now.includes(e.to) && !now.includes(e.from) : now === e.to;
    if (done) {
      skipped++;
      continue;
    }
    if (e.part ? !now.includes(e.from) : now !== e.from)
      throw new Error(`${e.id} ${label}: text is «${now}», expected «${e.from}» — changed in Studio, check by hand`);
    const next = e.part ? now.replace(e.from, e.to) : e.to;

    if (last !== e.id) console.log(`\n${e.id} (${d.language})`);
    last = e.id;
    console.log(`  ${label}\n      «${e.part ? e.from : now}»\n    → «${e.to}»`);
    if (!plan.has(d._id)) plan.set(d._id, { rev: d._rev, set: {} });
    plan.get(d._id).set[setPath] = next;
  }

  const count = [...plan.values()].reduce((n, p) => n + Object.keys(p.set).length, 0);
  if (skipped) console.log(`\n${skipped} already changed, skipped.`);
  if (!plan.size) return console.log("\nNothing to do.");
  if (!APPLY) return console.log(`\nDry run: ${count} edits in ${plan.size} documents, nothing written. Add --apply to write.`);
  const tx = client.transaction();
  for (const [id, p] of plan) tx.patch(id, (patch) => patch.ifRevisionId(p.rev).set(p.set));
  await tx.commit();
  console.log(`\nWritten: ${count} edits in ${plan.size} documents. The webhook revalidates the pages.`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
