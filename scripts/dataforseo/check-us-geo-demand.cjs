// scripts/dataforseo/check-us-geo-demand.cjs
//
// Спрос «ниша + штат / город США» на услуги для бизнеса: SEO, сайт, маркетинг.
//
// Прогон 03.12.2026 (check-gsc-marked-demand.cjs, us-matrix) проверил
// 10 ремёсел по 4 формулировкам. Спрос по местам нашёлся у contractor
// (49 мест), handyman (24) и HVAC (12, почти всё в Аризоне). Этот прогон
// расширяет проверку на четыре группы, выбранные владельцем 08.12:
// ремонт и дом, медицина, юристы и финансы, недвижимость. Те же 10 ремёсел
// перепроверяются с формулировками «marketing» и отраслевыми синонимами,
// которых в прошлый раз не было.
//
// Что считается: каждая головная фраза ниши («dental seo», «seo for lawyers»)
// сама по себе и с каждым из 50 штатов и 112 крупнейших городов (список из
// scripts/data/gsc-marked-2026-12.json, тот же, что 03.12) — «dental seo
// houston». Частоты Google Ads по США, 1000 фраз за вызов.
//
// Порог: Google Ads не даёт значений ниже 10, а 10 означает «от 0 до ~20».
// Поэтому в отчёте отдельно видно, где спрос — одна десятка, а где больше.
//
// Порядок слов: по умолчанию «фраза + место». С --both-orders добавляется
// «место + фраза» («houston dental seo») — вдвое дороже.
//
//   node scripts/dataforseo/check-us-geo-demand.cjs --dry-run
//   node scripts/dataforseo/check-us-geo-demand.cjs --budget 3
//   node scripts/dataforseo/check-us-geo-demand.cjs --groups medical,legal --budget 1
//   node scripts/dataforseo/check-us-geo-demand.cjs --both-orders --budget 5
//
// Вывод: research/dataforseo/us-geo-demand.{tsv,md}
// Ключи DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD — из .env.local.
// Прерванный прогон продолжается с места остановки: каждая пачка кешируется.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const axios = require("axios");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env.local"), quiet: true });

const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "research", "dataforseo");
const RAW = path.join(OUT, "raw");
const LOGIN = process.env.DATAFORSEO_API_LOGIN;
const PASSWORD = process.env.DATAFORSEO_API_PASSWORD;
const DRY_RUN = process.argv.includes("--dry-run");
const BOTH_ORDERS = process.argv.includes("--both-orders");
const argVal = (f, d) => { const i = process.argv.indexOf(f); return i > -1 ? process.argv[i + 1] : d; };
const BUDGET_USD = Number(argVal("--budget", 3));

const GEO = require(path.join(ROOT, "scripts", "data", "gsc-marked-2026-12.json")).us;

// Ниши: головные фразы без места. Формулировки — те, которыми ищут владельцы
// бизнеса (агентство, сайт, продвижение), а не клиенты самой ниши.
const GROUPS = {
  home: {
    label: "Ремонт и дом",
    niches: {
      remodeling: ["remodeling seo", "remodeling contractor seo", "remodeling marketing", "remodeling website design", "kitchen remodeling seo"],
      painting: ["painting contractor seo", "painter seo", "painting contractor marketing", "painting company website design"],
      concrete: ["concrete contractor seo", "concrete company marketing", "concrete company website design"],
      fencing: ["fence company seo", "fence company marketing", "fence company website design"],
      flooring: ["flooring seo", "flooring company marketing", "flooring company website design"],
      pool: ["pool service seo", "pool builder seo", "pool builder marketing", "pool company website design"],
      "tree service": ["tree service seo", "tree service marketing", "tree service website design"],
      cleaning: ["cleaning company seo", "cleaning business seo", "house cleaning seo", "cleaning business marketing", "cleaning company website design"],
      moving: ["moving company seo", "seo for movers", "moving company marketing", "moving company website design"],
      solar: ["solar seo", "solar company seo", "solar marketing", "solar website design"],
      "home builder": ["home builder seo", "custom home builder seo", "home builder marketing", "home builder website design"],
      "pressure washing": ["pressure washing seo", "pressure washing marketing", "pressure washing website design"],
      "junk removal": ["junk removal seo", "junk removal marketing"],
      locksmith: ["locksmith seo", "locksmith marketing"],
      restoration: ["water damage restoration seo", "restoration company seo", "restoration marketing"],
    },
  },
  trades10: {
    label: "10 ремёсел (перепроверка, новые формулировки)",
    niches: {
      contractor: ["contractor marketing", "general contractor seo", "construction seo", "construction company seo", "construction company website design", "construction marketing"],
      handyman: ["handyman marketing", "handyman website"],
      hvac: ["hvac marketing", "hvac website design", "seo for hvac companies"],
      roofing: ["roofing marketing", "roofing company seo", "roofing website design", "roofer seo"],
      plumbing: ["plumbing seo", "plumbing marketing", "plumbing website design", "plumber seo"],
      electrician: ["electrician seo", "electrical contractor seo", "electrician marketing"],
      landscaping: ["landscaping marketing", "lawn care seo", "lawn care marketing", "landscaping website design"],
      "pest control": ["pest control marketing", "pest control website design"],
      "carpet cleaning": ["carpet cleaning seo", "carpet cleaning marketing"],
      "garage door": ["garage door marketing", "garage door seo"],
    },
  },
  medical: {
    label: "Медицина",
    niches: {
      dental: ["dental seo", "seo for dentists", "dentist seo", "dental marketing", "dental website design"],
      "med spa": ["med spa seo", "med spa marketing", "med spa website design"],
      "plastic surgery": ["plastic surgery seo", "plastic surgeon seo", "plastic surgery marketing", "plastic surgery website design"],
      chiropractic: ["chiropractic seo", "chiropractor seo", "chiropractic marketing", "chiropractic website design"],
      "physical therapy": ["physical therapy seo", "physical therapy marketing", "physical therapy website design"],
      veterinary: ["veterinary seo", "veterinary marketing", "veterinary website design"],
      medical: ["medical seo", "healthcare seo", "medical practice marketing", "medical website design"],
      orthodontist: ["orthodontist seo", "orthodontic marketing"],
      therapist: ["therapist seo", "seo for therapists", "therapist website design"],
    },
  },
  legal: {
    label: "Юристы и финансы",
    niches: {
      "law firm": ["law firm seo", "seo for lawyers", "lawyer seo", "attorney seo", "law firm marketing", "legal marketing", "law firm website design"],
      "personal injury": ["personal injury seo", "personal injury lawyer seo", "personal injury marketing"],
      accounting: ["cpa seo", "accounting firm seo", "seo for accountants", "cpa marketing", "accounting firm website design"],
      insurance: ["insurance agency seo", "insurance agency marketing", "insurance agency website design"],
      mortgage: ["mortgage seo", "mortgage broker seo", "mortgage marketing"],
      "financial advisor": ["financial advisor seo", "financial advisor marketing", "financial advisor website design"],
    },
  },
  realestate: {
    label: "Недвижимость",
    niches: {
      "real estate": ["real estate seo", "seo for realtors", "realtor seo", "real estate marketing", "real estate website design", "realtor website design"],
      "property management": ["property management seo", "property management marketing", "property management website design"],
      "real estate investor": ["real estate investor seo", "real estate investor website"],
    },
  },
};
const SELECTED = String(argVal("--groups", Object.keys(GROUPS).join(","))).split(",").map((s) => s.trim()).filter(Boolean);
for (const g of SELECTED) if (!GROUPS[g]) throw new Error(`Нет группы ${g}. Есть: ${Object.keys(GROUPS).join(", ")}`);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let spent = 0, planned = 0, calls = 0, lastCall = 0;

function clean(q) {
  const s = String(q).toLowerCase().replace(/[?!,;:"'()&/\\]/g, " ").replace(/\s+/g, " ").trim();
  if (!s || s.length > 80 || s.split(" ").length > 10) return null;
  return s;
}
const cacheFile = (endpoint, body) => path.join(RAW, `usgeo-${crypto.createHash("sha1").update(endpoint + JSON.stringify(body)).digest("hex").slice(0, 16)}.json`);

async function call(endpoint, task, label, estimate) {
  const body = [task];
  const file = cacheFile(endpoint, body);
  if (fs.existsSync(file)) { console.log(`  кеш  ${label}`); return JSON.parse(fs.readFileSync(file, "utf8")); }
  calls++;
  if (DRY_RUN) { planned += estimate; console.log(`  будет вызов (~$${estimate.toFixed(2)})  ${label}`); return null; }
  if (!LOGIN || !PASSWORD) throw new Error("Нет DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD в .env.local");
  if (spent + estimate > BUDGET_USD) throw new Error(`лимит $${BUDGET_USD} достигнут (потрачено $${spent.toFixed(4)}), остановлено перед ${label}`);
  let res, t;
  for (let attempt = 1; ; attempt++) {
    // Google Ads ограничивает частоту вызовов — пауза 7 с, как в check-gsc-marked-demand.cjs.
    if (lastCall) await sleep(Math.max(0, 7000 - (Date.now() - lastCall)));
    lastCall = Date.now();
    res = await axios.post(`https://api.dataforseo.com/v3${endpoint}`, body, { auth: { username: LOGIN, password: PASSWORD }, timeout: 180000, validateStatus: () => true });
    t = res.data && res.data.tasks && res.data.tasks[0];
    const msg = (t && t.status_message) || (res.data && res.data.status_message) || `HTTP ${res.status}`;
    if ((res.status === 429 || /too many requests/i.test(msg)) && attempt < 6) {
      console.log(`  ограничение частоты на ${label}, жду ${20 * attempt} с`);
      await sleep(20000 * attempt);
      continue;
    }
    if (!t || t.status_code !== 20000) throw new Error(`${label}: ${msg}`);
    break;
  }
  spent += res.data.cost || 0;
  fs.mkdirSync(RAW, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(res.data));
  console.log(`  $${(res.data.cost || 0).toFixed(4)}  ${label}  (всего $${spent.toFixed(4)})`);
  return res.data;
}

(async () => {
  const geos = [
    ...GEO.states.map((g) => ({ g, kind: "штат" })),
    ...GEO.cities.map((g) => ({ g, kind: "город" })),
  ];
  // План: строка на каждую фразу × место (и без места).
  const plan = [];
  for (const gk of SELECTED) for (const [niche, heads] of Object.entries(GROUPS[gk].niches)) for (const head of heads) {
    plan.push({ group: gk, niche, head, geo: "", kind: "без места", order: "", keyword: head });
    for (const { g, kind } of geos) {
      plan.push({ group: gk, niche, head, geo: g, kind, order: "фраза+место", keyword: `${head} ${g}` });
      if (BOTH_ORDERS) plan.push({ group: gk, niche, head, geo: g, kind, order: "место+фраза", keyword: `${g} ${head}` });
    }
  }
  const list = [...new Set(plan.map((r) => clean(r.keyword)).filter(Boolean))];
  const heads = plan.filter((r) => !r.geo).length;
  console.log(`групп ${SELECTED.length}, ниш ${new Set(plan.map((r) => r.group + r.niche)).size}, головных фраз ${heads}, мест ${geos.length}`);
  console.log(`фраз к проверке ${list.length}, вызовов ${Math.ceil(list.length / 1000)}`);

  const vol = new Map();
  for (let i = 0; i < list.length; i += 1000) {
    const chunk = list.slice(i, i + 1000);
    const data = await call("/keywords_data/google_ads/search_volume/live",
      { keywords: chunk, location_code: 2840, language_code: "en" },
      `частоты США ${i + 1}–${i + chunk.length}`, 0.09);
    for (const it of (data && data.tasks[0].result) || []) vol.set(it.keyword.toLowerCase(), { volume: it.search_volume, cpc: it.cpc, competition: it.competition });
  }
  if (DRY_RUN) {
    console.log(`\nпробный прогон: ${calls} платных вызовов, около $${planned.toFixed(2)}, лимит $${BUDGET_USD}. Ничего не отправлено.`);
    console.log(`время: около ${Math.ceil(calls * 25 / 60)} мин (пауза 7 с + ответ 10–30 с на вызов)`);
    return;
  }
  for (const r of plan) Object.assign(r, vol.get(clean(r.keyword)) || {});

  fs.mkdirSync(OUT, { recursive: true });
  const cols = ["group", "niche", "head", "kind", "geo", "order", "keyword", "volume", "cpc", "competition"];
  fs.writeFileSync(path.join(OUT, "us-geo-demand.tsv"),
    [cols.join("\t"), ...plan.map((r) => cols.map((c) => (r[c] == null ? "" : String(r[c]))).join("\t"))].join("\n") + "\n");

  // Сводки
  const withVol = plan.filter((r) => r.geo && r.volume > 0);
  const L = ["# Спрос «ниша + штат / город США»", "",
    `Собрано ${new Date().toISOString().slice(0, 10)}, Google Ads, США. Головных фраз ${heads}, мест ${geos.length} (50 штатов, ${GEO.cities.length} городов), фраз проверено ${list.length}. Потрачено $${spent.toFixed(2)}.`, "",
    "10 у Google Ads — нижняя ступень («от 0 до ~20»). Колонка «> 10» показывает места, где спрос точно больше этого шума.", "",
    "## По нишам", "",
    "| Группа | Ниша | Спрос без места (сумма) | Мест со спросом | Из них штатов | Мест с > 10 | Сумма по местам | Лучшие места |",
    "|---|---|---|---|---|---|---|---|"];
  const niches = [...new Set(plan.map((r) => `${r.group}|${r.niche}`))];
  const nicheRows = niches.map((k) => {
    const [gk, niche] = k.split("|");
    const rows = plan.filter((r) => r.group === gk && r.niche === niche);
    const bare = rows.filter((r) => !r.geo).reduce((s, r) => s + (r.volume || 0), 0);
    const geoRows = rows.filter((r) => r.geo && r.volume > 0);
    const byGeo = {};
    for (const r of geoRows) byGeo[r.geo] = (byGeo[r.geo] || 0) + r.volume;
    const places = Object.entries(byGeo).sort((a, b) => b[1] - a[1]);
    const states = new Set(geoRows.filter((r) => r.kind === "штат").map((r) => r.geo)).size;
    const big = places.filter(([, v]) => v > 10).length;
    const sum = places.reduce((s, [, v]) => s + v, 0);
    return { gk, niche, bare, places, states, big, sum };
  }).sort((a, b) => b.sum - a.sum || b.bare - a.bare);
  for (const n of nicheRows) L.push(`| ${GROUPS[n.gk].label} | ${n.niche} | ${n.bare} | ${n.places.length} | ${n.states} | ${n.big} | ${n.sum} | ${n.places.slice(0, 6).map(([g, v]) => `${g} ${v}`).join(", ")} |`);

  L.push("", "## Фразы с местом и спросом больше 10", "", "| Ниша | Фраза | Спрос | CPC |", "|---|---|---|---|");
  for (const r of withVol.filter((r) => r.volume > 10).sort((a, b) => b.volume - a.volume)) L.push(`| ${r.niche} | ${r.keyword} | ${r.volume} | ${r.cpc ?? ""} |`);

  L.push("", "## По местам (все ниши вместе)", "", "| Место | Тип | Ниш со спросом | Сумма | Ниши |", "|---|---|---|---|---|");
  const byPlace = {};
  for (const r of withVol) {
    const p = (byPlace[r.geo] ||= { kind: r.kind, sum: 0, niches: {} });
    p.sum += r.volume; p.niches[r.niche] = (p.niches[r.niche] || 0) + r.volume;
  }
  for (const [g, p] of Object.entries(byPlace).sort((a, b) => b[1].sum - a[1].sum).slice(0, 60)) {
    const ns = Object.entries(p.niches).sort((a, b) => b[1] - a[1]);
    L.push(`| ${g} | ${p.kind} | ${ns.length} | ${p.sum} | ${ns.slice(0, 6).map(([n, v]) => `${n} ${v}`).join(", ")} |`);
  }

  L.push("", "## Головные фразы без места", "", "| Ниша | Фраза | Спрос | CPC |", "|---|---|---|---|");
  for (const r of plan.filter((r) => !r.geo).sort((a, b) => (b.volume || 0) - (a.volume || 0))) L.push(`| ${r.niche} | ${r.keyword} | ${r.volume ?? 0} | ${r.cpc ?? ""} |`);

  fs.writeFileSync(path.join(OUT, "us-geo-demand.md"), L.join("\n") + "\n");
  console.log(`\nготово: research/dataforseo/us-geo-demand.{tsv,md}, строк ${plan.length}, со спросом по местам ${withVol.length}. Потрачено $${spent.toFixed(4)} за ${calls} вызовов.`);
})().catch((e) => {
  console.error(e.response ? JSON.stringify(e.response.data).slice(0, 500) : e.message);
  if (spent) console.error(`Потрачено до остановки $${spent.toFixed(4)}; ответы закешированы, повторный запуск продолжит с этого места.`);
  process.exit(1);
});
