// scripts/dataforseo/check-vacation-rental-demand.cjs
//
// Demand behind a new page «SEO for vacation rentals» (stage 3 of the GSC
// marked-queries plan, 06.12.2026). GSC: «seo service for holiday rentals»
// lands on /hotel-seo at 86; «vacation rental seo» 70/month (DataForSEO,
// 03.12). Before writing the page: which wordings people actually use — EN
// (vacation rental / short-term rental / Airbnb / holiday let), PL
// (apartamenty, wynajem krótkoterminowy) and RU (посуточная аренда,
// апартаменты, гостевой дом) — and the real longer queries around them.
//
//   node scripts/dataforseo/check-vacation-rental-demand.cjs --dry-run
//   node scripts/dataforseo/check-vacation-rental-demand.cjs
//
// Calls: Google Ads search volume 6 × 0.09 USD (EN: US, UK; PL: Poland;
// RU: Poland, Ukraine, Kazakhstan) + Labs keyword suggestions 6 × ~0.02 USD.
// About 0.65 USD; the run stops before --budget (default 1 USD). Raw answers
// are cached, a repeat costs 0.
// Keys: DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD from .env.local.
// Output: research/dataforseo/vacation-rental-demand.{json,tsv}.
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
  en: [
    "vacation rental seo", "seo for vacation rentals", "vacation rental seo services", "vacation rental seo agency",
    "vacation rental seo company", "seo service for holiday rentals", "vacation rental marketing", "vacation rental marketing agency",
    "vacation rental website seo", "airbnb seo", "airbnb listing seo", "airbnb seo tips", "short term rental seo",
    "seo for short term rentals", "str seo", "holiday let seo", "holiday rental seo", "seo for holiday lets",
    "holiday cottage seo", "self catering seo", "vrbo seo", "vacation rental direct booking",
    "how to get more direct bookings vacation rental", "direct booking website vacation rental", "vacation rental website",
    "vacation rental website design", "vacation rental property management seo", "seo for property management companies",
    "cabin rental seo", "villa rental seo", "glamping seo", "bed and breakfast seo", "guest house seo",
    "vacation rental google business profile", "vacation rental keywords", "airbnb vs direct booking",
  ],
  pl: [
    "pozycjonowanie apartamentów", "pozycjonowanie strony apartamentów", "pozycjonowanie apartamentów na wynajem",
    "pozycjonowanie wynajmu krótkoterminowego", "wynajem krótkoterminowy seo", "seo dla apartamentów",
    "strona dla apartamentów", "strona internetowa apartamentu", "strona dla wynajmu krótkoterminowego",
    "rezerwacje bezpośrednie apartamenty", "jak zwiększyć rezerwacje bezpośrednie", "pozycjonowanie domków letniskowych",
    "pozycjonowanie domków do wynajęcia", "pozycjonowanie pensjonatu", "pozycjonowanie agroturystyki",
    "marketing apartamentów", "jak wypromować apartament", "promocja apartamentu", "airbnb seo",
    "jak wypozycjonować ofertę na booking", "zarządzanie najmem krótkoterminowym", "firma zarządzająca apartamentami",
    "apartamenty na wynajem strona www", "wynajem apartamentów marketing",
  ],
  ru: [
    "продвижение посуточной аренды", "продвижение сайта посуточной аренды", "сайт посуточной аренды",
    "сайт для посуточной аренды квартир", "продвижение апартаментов", "продвижение сайта апартаментов",
    "продвижение гостевого дома", "продвижение сайта гостевого дома", "продвижение мини гостиницы",
    "прямые бронирования", "как получить прямые бронирования", "продвижение объявления на booking",
    "продвижение на airbnb", "как продвинуть объявление на airbnb", "seo для посуточной аренды",
    "продвижение виллы", "сайт для аренды виллы", "продвижение глэмпинга", "продвижение базы отдыха",
    "управление посуточной арендой", "маркетинг посуточной аренды",
  ],
};
const MARKETS = {
  en: [{ label: "US", location_code: 2840, language_code: "en" }, { label: "UK", location_code: 2826, language_code: "en" }],
  pl: [{ label: "PL", location_code: 2616, language_code: "pl" }],
  ru: [{ label: "PL", location_code: 2616, language_code: "ru" }, { label: "UA", location_code: 2804, language_code: "ru" }, { label: "KZ", location_code: 2398, language_code: "ru" }],
};
// Labs suggestions: real longer queries containing the seed (Labs has no ru for Poland)
const SEEDS = [
  { seed: "vacation rental seo", m: MARKETS.en[0] },
  { seed: "airbnb seo", m: MARKETS.en[0] },
  { seed: "short term rental seo", m: MARKETS.en[0] },
  { seed: "holiday let", m: MARKETS.en[1] },
  { seed: "apartamenty na wynajem", m: MARKETS.pl[0] },
  { seed: "посуточная аренда", m: MARKETS.ru[2] },
];

let spent = 0, lastCall = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (q) => String(q).toLowerCase().replace(/[?!,;:"'()&/\\]/g, " ").replace(/\s+/g, " ").trim();
const cacheFile = (endpoint, body) => path.join(RAW, `vr-${crypto.createHash("sha1").update(endpoint + JSON.stringify(body)).digest("hex").slice(0, 16)}.json`);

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
  for (const lang of ["en", "pl", "ru"]) {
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
  fs.writeFileSync(path.join(OUT, "vacation-rental-demand.json"), JSON.stringify(rows, null, 1));
  const tsv = ["kind\tlang\tmarket\tseed\tkeyword\tvolume\tcpc", ...rows.map((r) => [r.kind, r.lang, r.market, r.seed || "", r.keyword, r.volume ?? "", r.cpc ?? ""].join("\t"))].join("\n");
  fs.writeFileSync(path.join(OUT, "vacation-rental-demand.tsv"), tsv);
  console.log(`\n${rows.length} rows, spent ${spent.toFixed(4)} USD → research/dataforseo/vacation-rental-demand.{json,tsv}`);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
