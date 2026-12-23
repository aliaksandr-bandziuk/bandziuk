// scripts/dataforseo/check-gsc-dec22-demand.cjs
//
// Demand behind the 34 GSC queries the owner picked on 22.12.2026 (last 7
// days, EN/PL/RU) and the head phrases of each topic in every language, so we
// can see which phrases go onto existing pages, which pages need a language
// version and which topics deserve a new page. Data: scripts/data/gsc-dec22.json.
//
// Modes (each call is paid; the cost of every call is printed, the run stops
// before the budget is exceeded; raw answers are cached, a repeat costs 0):
//   volume    — Google Ads search volume of the queries and head phrases,
//               per market (6 calls × 0.09 USD)
//   suggest   — DataForSEO Labs keyword suggestions for the seeds: real
//               longer queries that contain the seed (~28 calls × ~0.02 USD)
//   questions — Google SERP with People also ask for the «what is included
//               in SEO» family of questions (10 calls × ~0.003 USD)
//   all       — everything above, about 1.2 USD
//
//   node scripts/dataforseo/check-gsc-dec22-demand.cjs all --dry-run
//   node scripts/dataforseo/check-gsc-dec22-demand.cjs all
//
// Markets as in the other scripts here:
//   en → US, UK; pl → Poland (Polish); ru → Poland, Ukraine, Kazakhstan (Russian).
//
// Keys: DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD from .env.local (never in code).
// Output: research/dataforseo/gsc-dec22-demand.json and gsc-dec22-demand.tsv.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const axios = require("axios");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env.local"), quiet: true });

const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "research", "dataforseo");
const RAW = path.join(OUT, "raw");
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "data", "gsc-dec22.json"), "utf8"));
const LOGIN = process.env.DATAFORSEO_API_LOGIN;
const PASSWORD = process.env.DATAFORSEO_API_PASSWORD;

const ARGS = process.argv.slice(2);
const DRY_RUN = ARGS.includes("--dry-run");
const MODES = ["volume", "suggest", "questions"];
const MODE = [...MODES, "all"].find((m) => ARGS.includes(m)) || "all";
const RUN = MODE === "all" ? MODES : [MODE];
const budgetArg = ARGS.indexOf("--budget");
const BUDGET_USD = budgetArg > -1 ? Number(ARGS[budgetArg + 1]) : 2;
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
const SERP_MARKET = {
  en: { label: "US", location_code: 2840, language_code: "en" },
  pl: { label: "PL", location_code: 2616, language_code: "pl" },
  ru: { label: "PL", location_code: 2616, language_code: "ru" },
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
const langOf = (q) => (/[а-яёії]/i.test(q) ? "ru" : /[ąćęłńóśźż]|pozycjonowanie|cennik|strony|strona|kancelarii|dlaczego|gabinetu|fotowoltaika/i.test(q) ? "pl" : "en");

function cacheFile(endpoint, body) {
  const h = crypto.createHash("sha1").update(endpoint + JSON.stringify(body)).digest("hex").slice(0, 16);
  return path.join(RAW, `gscd22-${h}.json`);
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
    const qs = DATA.queries.filter((r) => langOf(r.q) === lang);
    const heads = [];
    for (const [t, h] of Object.entries(DATA.heads)) for (const p of h[lang] || []) heads.push({ t, p });
    const phrases = [...qs.map((r) => r.q), ...heads.map((x) => x.p)];
    for (const m of MARKETS[lang]) {
      const vol = await adsVolume(phrases, m, "volume");
      for (const r of qs) rows.push({ kind: "query", topic: r.t, lang, market: m.label, keyword: r.q, ...(vol.get(clean(r.q)) || {}) });
      for (const { t, p } of heads) rows.push({ kind: "head", topic: t, lang, market: m.label, keyword: p, ...(vol.get(clean(p)) || {}) });
    }
  }
  return rows;
}

// Labs has fewer location/language pairs than Google Ads (no Russian for
// Poland), so try the language's markets in order.
async function suggestOne(seed, lang, retried = false) {
  for (const m of MARKETS[lang]) {
    try {
      const data = await call(
        "/dataforseo_labs/google/keyword_suggestions/live",
        { keyword: seed, location_code: m.location_code, language_code: m.language_code, limit: SUGGEST_LIMIT, include_seed_keyword: true, order_by: ["keyword_info.search_volume,desc"] },
        `suggest ${lang}/${m.label} "${seed}"`,
        0.02,
      );
      const res = data && data.tasks[0].result && data.tasks[0].result[0];
      const items = (res && res.items) || [];
      const rows = items.map((i) => ({ kind: "suggest", seed, lang, market: m.label, keyword: i.keyword, volume: i.keyword_info ? i.keyword_info.search_volume : null, cpc: i.keyword_info ? i.keyword_info.cpc : null, intent: i.search_intent_info ? i.search_intent_info.main_intent : null }));
      const s = res && res.seed_keyword_data;
      if (s && s.keyword_info) rows.unshift({ kind: "suggest", seed, lang, market: m.label, keyword: seed, volume: s.keyword_info.search_volume, cpc: s.keyword_info.cpc, intent: null });
      return rows;
    } catch (e) {
      if (/budget/i.test(e.message)) throw e;
      if (!/invalid field|not supported|no data|location/i.test(e.message)) {
        if (!retried) {
          console.log(`  ${e.message} — retrying in 10 s`);
          await sleep(10000);
          return suggestOne(seed, lang, true);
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
  for (const lang of ["en", "pl", "ru"]) for (const seed of DATA.suggest[lang] || []) rows.push(...(await suggestOne(seed, lang)));
  return rows;
}

// SERP with People also ask expanded one level: the questions Google itself
// pairs with «what is included when you pay for SEO», for an article series.
async function questions() {
  const rows = [];
  for (const lang of ["en", "pl", "ru"]) {
    for (const keyword of DATA.serp[lang] || []) {
      const m = SERP_MARKET[lang];
      let data = null;
      try { data = await call(
        "/serp/google/organic/live/advanced",
        { keyword, location_code: m.location_code, language_code: m.language_code, depth: 20, people_also_ask_click_depth: 1 },
        `serp ${lang}/${m.label} "${keyword}"`,
        0.0035,
      ); } catch (e) {
        if (/budget/i.test(e.message)) throw e;
        console.log(`  ${e.message} — skipped`);
        continue;
      }
      const res = data && data.tasks[0].result && data.tasks[0].result[0];
      const blocks = (res && res.items) || [];
      const paa = [...new Set(blocks.filter((b) => b.type === "people_also_ask").flatMap((b) => (b.items || []).map((q) => q.title)).filter(Boolean))];
      const organic = blocks.filter((b) => b.type === "organic").slice(0, 10).map((b) => `${b.rank_group}. ${b.domain} — ${b.title}`);
      const ownPos = blocks.filter((b) => b.type === "organic" && /bandziuk\.com$/.test(b.domain || "")).map((b) => b.rank_group);
      const aiOverview = blocks.some((b) => String(b.type).includes("ai_overview"));
      rows.push({ kind: "serp", lang, market: m.label, keyword, paa, organic, own: ownPos, aiOverview });
    }
  }
  return rows;
}

(async () => {
  console.log(`modes ${RUN.join(",")}, budget ${BUDGET_USD} USD${DRY_RUN ? ", DRY RUN" : ""}`);
  const fns = { volume, suggest, questions };
  const result = {};
  for (const m of RUN) {
    console.log(`\n${m}`);
    result[m] = await fns[m]();
  }
  if (DRY_RUN) return console.log(`\nDry run: ${calls} paid calls planned, about ${spent.toFixed(2)} USD. Nothing sent.`);

  fs.mkdirSync(OUT, { recursive: true });
  const jsonFile = path.join(OUT, "gsc-dec22-demand.json");
  const prev = fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, "utf8")) : {};
  const merged = { ...prev, ...result, updated: new Date().toISOString() };
  fs.writeFileSync(jsonFile, JSON.stringify(merged, null, 1));
  const cols = ["kind", "topic", "seed", "lang", "market", "keyword", "volume", "cpc", "competition", "intent"];
  const tsv = [cols.join("\t")];
  for (const m of ["volume", "suggest"]) for (const r of merged[m] || []) tsv.push(cols.map((c) => (r[c] == null ? "" : String(r[c]))).join("\t"));
  fs.writeFileSync(path.join(OUT, "gsc-dec22-demand.tsv"), tsv.join("\n"));
  console.log(`\nWritten research/dataforseo/gsc-dec22-demand.{json,tsv}: ${tsv.length - 1} rows. Spent ${spent.toFixed(4)} USD in ${calls} paid calls.`);
})().catch((e) => {
  console.error(e.response ? JSON.stringify(e.response.data).slice(0, 500) : e.message);
  if (spent) console.error(`Spent before the stop: ${spent.toFixed(4)} USD (answers so far are cached, a rerun continues from there).`);
  process.exit(1);
});
