// scripts/dataforseo/check-7e-demand.cjs
//
// Demand behind stage 3 batch 7e of the GSC marked-queries plan (07.12.2026):
// EN version of the Warsaw SEO page (/pl/oferty/pozycjonowanie-stron-warszawa,
// /ru/uslugi/prodvizhenie-saitov-varshava), EN and RU versions of
// /pl/pozycjonowanie-stron-lodz, and an EN version of /pl/oferty/strona-wizytowka.
// Before writing: is there any EN / RU / UK demand for Łódź, which EN wording
// for Warsaw, and whether «business card website» in English means the same
// thing as «strona wizytówka» or something else (digital business cards).
//
//   node scripts/dataforseo/check-7e-demand.cjs --dry-run
//   node scripts/dataforseo/check-7e-demand.cjs
//
// Calls: Google Ads search volume 6 × 0.09 USD + Labs keyword suggestions
// 3 × ~0.02 USD. About 0.60 USD; the run stops before --budget (default 1 USD).
// Raw answers are cached, a repeat costs 0.
// Keys: DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD from .env.local.
// Output: research/dataforseo/7e-demand.{json,tsv}.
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
const ARGS = process.argv.slice(2);
const DRY_RUN = ARGS.includes("--dry-run");
const b = ARGS.indexOf("--budget");
const BUDGET_USD = b > -1 ? Number(ARGS[b + 1]) : 1;

const PHRASES = {
  // Warsaw and Łódź in English, searched from Poland
  encity: [
    "seo warsaw", "seo agency warsaw", "seo company warsaw", "seo services warsaw", "seo consultant warsaw",
    "seo specialist warsaw", "seo freelancer warsaw", "seo expert warsaw", "warsaw seo", "seo warszawa",
    "seo poland", "seo agency poland", "seo company poland", "seo services poland", "seo consultant poland",
    "web design warsaw", "website development warsaw",
    "seo lodz", "seo łódź", "seo agency lodz", "seo company lodz", "seo services lodz", "lodz seo",
    "web design lodz", "website development lodz",
  ],
  // «strona wizytówka» in English: what the phrase means and which wording carries demand
  enwiz: [
    "business card website", "business card website design", "website business card", "digital business card website",
    "one page website", "one page website design", "one page business website", "single page website",
    "simple website for small business", "simple business website", "basic website for small business",
    "brochure website", "brochure website design", "small business website", "small business website design",
    "website for freelancers", "personal website", "personal website design", "portfolio website for freelancers",
    "cheap website for small business", "website for sole trader", "website for self employed",
  ],
  // Łódź in Russian and Ukrainian, searched from Poland
  ru: [
    "продвижение сайтов лодзь", "продвижение сайта лодзь", "seo лодзь", "раскрутка сайта лодзь",
    "создание сайтов лодзь", "разработка сайтов лодзь", "сайт лодзь", "продвижение сайтов в польше",
    "продвижение сайта варшава", "seo варшава",
  ],
  uk: [
    "просування сайтів лодзь", "просування сайту лодзь", "розкрутка сайту лодзь", "seo лодзь",
    "створення сайтів лодзь", "розробка сайтів лодзь", "розкрутка сайту варшава", "просування сайтів у польщі",
  ],
};
const MARKETS = {
  encity: [{ label: "PL", location_code: 2616, language_code: "en" }],
  enwiz: [{ label: "US", location_code: 2840, language_code: "en" }, { label: "UK", location_code: 2826, language_code: "en" }, { label: "PL", location_code: 2616, language_code: "en" }],
  ru: [{ label: "PL", location_code: 2616, language_code: "ru" }],
  uk: [{ label: "PL", location_code: 2616, language_code: "uk" }],
};
// Labs suggestions: real longer queries containing the seed
const SEEDS = [
  { seed: "business card website", m: MARKETS.enwiz[0] },
  { seed: "brochure website", m: MARKETS.enwiz[1] },
  { seed: "one page website", m: MARKETS.enwiz[0] },
];

let spent = 0, lastCall = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (q) => String(q).toLowerCase().replace(/[?!,;:"'()&/\\]/g, " ").replace(/\s+/g, " ").trim();
const cacheFile = (endpoint, body) => path.join(RAW, `7e-${crypto.createHash("sha1").update(endpoint + JSON.stringify(body)).digest("hex").slice(0, 16)}.json`);

async function call(endpoint, task, label, estimate) {
  const body = [task];
  const file = cacheFile(endpoint, body);
  if (fs.existsSync(file)) { console.log(`  cache  ${label}`); return JSON.parse(fs.readFileSync(file, "utf8")); }
  if (DRY_RUN) { spent += estimate; console.log(`  would call (~${estimate.toFixed(2)} USD)  ${label}`); return null; }
  if (!LOGIN || !PASSWORD) throw new Error("DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD are missing in .env.local");
  if (spent + estimate > BUDGET_USD) throw new Error(`budget ${BUDGET_USD} USD reached (${spent.toFixed(4)} spent), stopped before ${label}`);
  let res, t;
  for (let attempt = 1; ; attempt++) {
    const gap = endpoint.includes("google_ads") ? 7000 : 600;
    if (lastCall) await sleep(Math.max(0, gap - (Date.now() - lastCall)));
    lastCall = Date.now();
    res = await axios.post(`https://api.dataforseo.com/v3${endpoint}`, body, { auth: { username: LOGIN, password: PASSWORD }, timeout: 180000, validateStatus: () => true });
    t = res.data && res.data.tasks && res.data.tasks[0];
    const msg = (t && t.status_message) || (res.data && res.data.status_message) || `HTTP ${res.status}`;
    if ((res.status === 429 || /too many requests/i.test(msg)) && attempt < 6) { await sleep(20000 * attempt); continue; }
    if (!t || t.status_code !== 20000) {
      if (attempt < 2 && /internal error/i.test(msg)) { console.log(`  ${msg} — retrying in 10 s`); await sleep(10000); continue; }
      throw new Error(`${label}: ${msg}`);
    }
    break;
  }
  spent += res.data.cost || 0;
  fs.mkdirSync(RAW, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(res.data));
  console.log(`  ${(res.data.cost || 0).toFixed(4)} USD  ${label}  (total ${spent.toFixed(4)})`);
  return res.data;
}

(async () => {
  const rows = [];
  for (const lang of ["encity", "enwiz", "ru", "uk"]) {
    const list = [...new Set(PHRASES[lang].map(clean))];
    for (const m of MARKETS[lang]) {
      const data = await call("/keywords_data/google_ads/search_volume/live", { keywords: list, location_code: m.location_code, language_code: m.language_code }, `volume ${lang}/${m.label} (${list.length})`, 0.09);
      const got = new Map(((data && data.tasks[0].result) || []).map((i) => [i.keyword.toLowerCase(), i]));
      for (const k of list) { const i = got.get(k) || {}; rows.push({ kind: "volume", lang, market: m.label, keyword: k, volume: i.search_volume ?? null, cpc: i.cpc ?? null }); }
    }
  }
  for (const { seed, m } of SEEDS) {
    try {
      const data = await call("/dataforseo_labs/google/keyword_suggestions/live", { keyword: seed, location_code: m.location_code, language_code: m.language_code, limit: 100, include_seed_keyword: true, order_by: ["keyword_info.search_volume,desc"] }, `suggest ${m.language_code}/${m.label} "${seed}"`, 0.02);
      const r0 = data && data.tasks[0].result && data.tasks[0].result[0];
      for (const i of (r0 && r0.items) || []) rows.push({ kind: "suggest", lang: m.language_code, market: m.label, seed, keyword: i.keyword, volume: i.keyword_info ? i.keyword_info.search_volume : null, cpc: i.keyword_info ? i.keyword_info.cpc : null });
    } catch (e) { if (/budget/i.test(e.message)) throw e; console.log(`  ${e.message} — skipped`); }
  }
  if (DRY_RUN) return console.log(`\nDry run: about ${spent.toFixed(2)} USD, nothing called.`);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "7e-demand.json"), JSON.stringify(rows, null, 1));
  const tsv = ["kind\tlang\tmarket\tseed\tkeyword\tvolume\tcpc", ...rows.map((r) => [r.kind, r.lang, r.market, r.seed || "", r.keyword, r.volume ?? "", r.cpc ?? ""].join("\t"))].join("\n");
  fs.writeFileSync(path.join(OUT, "7e-demand.tsv"), tsv);
  console.log(`\n${rows.length} rows, spent ${spent.toFixed(4)} USD → research/dataforseo/7e-demand.{json,tsv}`);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
