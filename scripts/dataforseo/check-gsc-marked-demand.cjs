// scripts/dataforseo/check-gsc-marked-demand.cjs
//
// Demand behind the 376 queries the owner marked in the GSC export of
// 03.12.2026 (7 days, column A = 1), grouped into 67 clusters in
// scripts/data/gsc-marked-2026-12.json together with the page each cluster
// lands on in GSC (3 months) and the head phrases of each cluster in EN, PL
// and RU — the last ones decide which language versions are worth making.
//
// Modes (each call is paid; the cost of every call is printed, the run stops
// before the budget is exceeded; raw answers are cached, a repeat costs 0):
//   volume  — Google Ads search volume of the marked queries and the head
//             phrases, per market (6 calls × 0.09 USD)
//   suggest — DataForSEO Labs keyword suggestions for the cluster seeds:
//             real longer queries that contain the seed (~70 calls × ~0.02 USD)
//   us      — trade × US state/city matrix (6,400 phrases, 7 calls × 0.09 USD)
//             plus Labs suggestions for the trade seeds (18 calls × ~0.02 USD)
//   uk      — trade × UK city matrix (1,200 phrases, 2 calls × 0.09 USD)
//   all     — everything above, about 3 USD (103 calls)
//
//   node scripts/dataforseo/check-gsc-marked-demand.cjs all --dry-run
//   node scripts/dataforseo/check-gsc-marked-demand.cjs all
//   node scripts/dataforseo/check-gsc-marked-demand.cjs volume --budget 1
//
// Markets as in the other scripts here:
//   en → US, UK; pl → Poland (Polish); ru → Poland, Ukraine, Kazakhstan (Russian).
//
// Keys: DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD from .env.local (never in code).
// Output: research/dataforseo/gsc-marked-demand.json (everything) and
// gsc-marked-demand.tsv (one row per phrase and market).
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const axios = require("axios");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env.local"), quiet: true });

const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "research", "dataforseo");
const RAW = path.join(OUT, "raw");
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "data", "gsc-marked-2026-12.json"), "utf8"));
const LOGIN = process.env.DATAFORSEO_API_LOGIN;
const PASSWORD = process.env.DATAFORSEO_API_PASSWORD;

const ARGS = process.argv.slice(2);
const DRY_RUN = ARGS.includes("--dry-run");
const MODES = ["volume", "suggest", "us", "uk"];
const MODE = [...MODES, "all"].find((m) => ARGS.includes(m)) || "all";
const RUN = MODE === "all" ? MODES : [MODE];
const budgetArg = ARGS.indexOf("--budget");
const BUDGET_USD = budgetArg > -1 ? Number(ARGS[budgetArg + 1]) : 3.5;
const SUGGEST_LIMIT = 100;

const MARKETS = {
  en: [
    { label: "US", location_code: 2840, language_code: "en" },
    { label: "UK", location_code: 2826, language_code: "en" },
  ],
  pl: [{ label: "PL", location_code: 2616, language_code: "pl" }],
  ru: [
    { label: "PL", location_code: 2616, language_code: "ru" },
    { label: "UA", location_code: 2804, language_code: "ru" },
    { label: "KZ", location_code: 2398, language_code: "ru" },
  ],
};

let spent = 0;
let calls = 0;
let lastCall = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Google Ads rejects punctuation and phrases over 80 characters or 10 words.
function clean(q) {
  const s = String(q).toLowerCase().replace(/[?!,;:"'()&/\\]/g, " ").replace(/\s+/g, " ").trim();
  if (!s || s.length > 80 || s.split(" ").length > 10) return null;
  return s;
}
const langOf = (q) => (/[а-яёії]/i.test(q) ? "ru" : /[ąćęłńóśźż]|pozycjonowanie|cennik|kosztuje|strona|strony|jakie|dlaczego|konsultacje|gabinetu/i.test(q) ? "pl" : "en");

function cacheFile(endpoint, body) {
  const h = crypto.createHash("sha1").update(endpoint + JSON.stringify(body)).digest("hex").slice(0, 16);
  return path.join(RAW, `gscm-${h}.json`);
}

async function call(endpoint, task, label, estimate) {
  const body = [task];
  const file = cacheFile(endpoint, body);
  if (fs.existsSync(file)) {
    console.log(`  cache  ${label}`);
    return JSON.parse(fs.readFileSync(file, "utf8"));
  }
  calls++;
  if (DRY_RUN) {
    spent += estimate;
    console.log(`  would call (~${estimate.toFixed(3)} USD)  ${label}`);
    return null;
  }
  if (!LOGIN || !PASSWORD) throw new Error("DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD are missing in .env.local");
  if (spent + estimate > BUDGET_USD) throw new Error(`budget ${BUDGET_USD} USD reached (${spent.toFixed(4)} spent), stopped before ${label}`);
  let res, t;
  for (let attempt = 1; ; attempt++) {
    // Google Ads endpoints are rate-limited; Labs is not, but a short pause costs nothing.
    const gap = endpoint.includes("google_ads") ? 7000 : 600;
    if (lastCall) await sleep(Math.max(0, gap - (Date.now() - lastCall)));
    lastCall = Date.now();
    res = await axios.post(`https://api.dataforseo.com/v3${endpoint}`, body, {
      auth: { username: LOGIN, password: PASSWORD },
      timeout: 180000,
      validateStatus: () => true,
    });
    t = res.data && res.data.tasks && res.data.tasks[0];
    const msg = (t && t.status_message) || (res.data && res.data.status_message) || `HTTP ${res.status}`;
    const limited = res.status === 429 || /too many requests/i.test(msg);
    if (limited && attempt < 6) {
      const wait = 20000 * attempt;
      console.log(`  rate limit on ${label}, waiting ${wait / 1000} s (attempt ${attempt})`);
      await sleep(wait);
      continue;
    }
    if (!t || t.status_code !== 20000) throw new Error(`${label}: ${msg}`);
    break;
  }
  const cost = res.data.cost || 0;
  spent += cost;
  fs.mkdirSync(RAW, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(res.data));
  console.log(`  ${cost.toFixed(4)} USD  ${label}  (total ${spent.toFixed(4)})`);
  return res.data;
}

// Google Ads search volume for a list of phrases in one market, 1000 per call.
async function adsVolume(phrases, m, label) {
  const out = new Map();
  const list = [...new Set(phrases.map(clean).filter(Boolean))];
  for (let i = 0; i < list.length; i += 1000) {
    const chunk = list.slice(i, i + 1000);
    const data = await call(
      "/keywords_data/google_ads/search_volume/live",
      { keywords: chunk, location_code: m.location_code, language_code: m.language_code },
      `${label} ${m.language_code}/${m.label} (${chunk.length} phrases)`,
      0.09,
    );
    for (const it of (data && data.tasks[0].result) || []) {
      out.set(it.keyword.toLowerCase(), { volume: it.search_volume, cpc: it.cpc, competition: it.competition });
    }
  }
  return out;
}

async function volume() {
  const rows = [];
  for (const lang of ["en", "pl", "ru"]) {
    const marked = DATA.marked.filter((r) => langOf(r.q) === lang);
    const heads = [];
    for (const [cl, c] of Object.entries(DATA.clusters)) for (const h of c.heads[lang] || []) heads.push({ cl, h });
    const phrases = [...marked.map((r) => r.q), ...heads.map((x) => x.h)];
    for (const m of MARKETS[lang]) {
      const vol = await adsVolume(phrases, m, "volume");
      for (const r of marked) {
        const v = vol.get(clean(r.q)) || {};
        rows.push({ kind: "marked", cluster: r.cl, lang, market: m.label, keyword: r.q, gsc_impr_7d: r.imp, gsc_pos_7d: r.pos, ...v });
      }
      for (const { cl, h } of heads) {
        const v = vol.get(clean(h)) || {};
        rows.push({ kind: "head", cluster: cl, lang, market: m.label, keyword: h, ...v });
      }
    }
  }
  return rows;
}

// Labs keyword suggestions: queries that contain the seed. Labs has fewer
// location/language pairs than Google Ads (no Russian for Poland), so try
// the language's markets in order.
async function suggestOne(seed, lang, tag, retried = false) {
  for (const m of MARKETS[lang]) {
    try {
      const data = await call(
        "/dataforseo_labs/google/keyword_suggestions/live",
        { keyword: seed, location_code: m.location_code, language_code: m.language_code, limit: SUGGEST_LIMIT, include_seed_keyword: true, order_by: ["keyword_info.search_volume,desc"] },
        `suggest ${lang}/${m.label} "${seed}"`,
        0.02,
      );
      const items = (data && data.tasks[0].result && data.tasks[0].result[0] && data.tasks[0].result[0].items) || [];
      const seedItem = data && data.tasks[0].result && data.tasks[0].result[0] && data.tasks[0].result[0].seed_keyword_data;
      const rows = items.map((i) => ({ kind: tag, seed, lang, market: m.label, keyword: i.keyword, volume: i.keyword_info ? i.keyword_info.search_volume : null, cpc: i.keyword_info ? i.keyword_info.cpc : null, intent: i.search_intent_info ? i.search_intent_info.main_intent : null }));
      if (seedItem && seedItem.keyword_info) rows.unshift({ kind: tag, seed, lang, market: m.label, keyword: seed, volume: seedItem.keyword_info.search_volume, cpc: seedItem.keyword_info.cpc, intent: null });
      return rows;
    } catch (e) {
      if (/budget/i.test(e.message)) throw e;
      if (!/invalid field|not supported|no data|location/i.test(e.message)) {
        // A server-side failure (e.g. «Internal Error») on one seed should not
        // stop the run: try once more after a pause, then skip the seed.
        if (!retried) {
          console.log(`  ${e.message} — retrying in 10 s`);
          await sleep(10000);
          return suggestOne(seed, lang, tag, true);
        }
        console.log(`  ${e.message} — skipped`);
        return [];
      }
      console.log(`  ${e.message} — trying the next market`);
    }
  }
  return [];
}

async function suggest() {
  const rows = [];
  for (const lang of ["en", "pl", "ru"]) for (const seed of DATA.seeds[lang] || []) rows.push(...(await suggestOne(seed, lang, "suggest")));
  return rows;
}

function matrix(trades, patterns, geos) {
  const rows = [];
  for (const t of trades) for (const p of patterns) {
    rows.push({ trade: t, pattern: p, geo: "", keyword: p.replace("{t}", t).replace(" {g}", "") });
    for (const g of geos) rows.push({ trade: t, pattern: p, geo: g, keyword: p.replace("{t}", t).replace("{g}", g) });
  }
  return rows;
}

async function geoMatrix(cfg, geos, m, label) {
  const plan = matrix(cfg.trades, cfg.patterns, geos);
  const vol = await adsVolume(plan.map((r) => r.keyword), m, label);
  return plan.map((r) => ({ kind: label, market: m.label, ...r, ...(vol.get(clean(r.keyword)) || {}) }));
}

async function us() {
  const geos = [...DATA.us.states, ...DATA.us.cities];
  const rows = await geoMatrix(DATA.us, geos, MARKETS.en[0], "us-matrix");
  for (const seed of DATA.us.suggest) rows.push(...(await suggestOne(seed, "en", "us-suggest")));
  return rows;
}

async function uk() {
  return geoMatrix(DATA.uk, DATA.uk.cities, MARKETS.en[1], "uk-matrix");
}

(async () => {
  console.log(`modes ${RUN.join(",")}, budget ${BUDGET_USD} USD${DRY_RUN ? ", DRY RUN" : ""}`);
  const fns = { volume, suggest, us, uk };
  const result = {};
  for (const m of RUN) {
    console.log(`\n${m}`);
    result[m] = await fns[m]();
  }
  if (DRY_RUN) return console.log(`\nDry run: ${calls} paid calls planned, about ${spent.toFixed(2)} USD. Nothing sent.`);

  fs.mkdirSync(OUT, { recursive: true });
  const jsonFile = path.join(OUT, "gsc-marked-demand.json");
  const prev = fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, "utf8")) : {};
  const merged = { ...prev, ...result, updated: new Date().toISOString() };
  fs.writeFileSync(jsonFile, JSON.stringify(merged, null, 1));
  const cols = ["kind", "cluster", "seed", "trade", "pattern", "geo", "lang", "market", "keyword", "volume", "cpc", "competition", "intent", "gsc_impr_7d", "gsc_pos_7d"];
  const tsv = [cols.join("\t")];
  for (const m of MODES) for (const r of merged[m] || []) tsv.push(cols.map((c) => (r[c] == null ? "" : String(r[c]))).join("\t"));
  fs.writeFileSync(path.join(OUT, "gsc-marked-demand.tsv"), tsv.join("\n"));
  console.log(`\nWritten research/dataforseo/gsc-marked-demand.{json,tsv}: ${tsv.length - 1} rows. Spent ${spent.toFixed(4)} USD in ${calls} paid calls.`);
})().catch((e) => {
  console.error(e.response ? JSON.stringify(e.response.data).slice(0, 500) : e.message);
  if (spent) console.error(`Spent before the stop: ${spent.toFixed(4)} USD (answers so far are cached, a rerun continues from there).`);
  process.exit(1);
});
