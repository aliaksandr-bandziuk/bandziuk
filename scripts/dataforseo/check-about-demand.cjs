// scripts/dataforseo/check-about-demand.cjs
//
// Research for the /about rebuild (EN /about, PL /pl/o-mnie, RU /ru/obo-mne).
//
// The question is not "how do we rank /about for seo consultant". Role queries
// already belong to service pages: /services/seo-consultant,
// /pl/oferty/freelancer-seo, /ru/uslugi/chastnyi-seo-specialist. If /about
// chases them too, the site competes with itself. So the script measures three
// things:
//   1. brand: searches for the name — what /about should own;
//   2. role: the role queries, as a control and to see the size of what the
//      service pages carry;
//   3. choosing: how people pick a specialist ("how to choose", "reviews",
//      "portfolio") — the questions an about page can answer with facts.
// And, with `serp`, which bandziuk.com URL Google shows for the head role
// queries and the name, and whether "about me" pages appear in those results
// at all.
//
// Markets follow the other scripts here, with Russian widened to where the
// Russian pages get impressions:
//   en → US, UK; pl → Poland (Polish); ru → Poland, Ukraine, Kazakhstan (Russian).
//
// Modes (each call is paid; the script goes one call at a time, prints the cost
// of every call and stops before the budget is exceeded):
//   volume — Google Ads search volume, one call per market (6 calls)
//   ideas  — DataForSEO Labs keyword ideas from the main role seeds (3 calls)
//   serp   — Google organic top 20 for head queries (8 calls)
//   all    — everything above
//
//   node scripts/dataforseo/check-about-demand.cjs all --dry-run
//   node scripts/dataforseo/check-about-demand.cjs volume
//   node scripts/dataforseo/check-about-demand.cjs all --locales=en,pl --budget 1
//
// Keys: DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD from .env.local (never in code).
// Raw responses are cached in research/dataforseo/raw/ (git-ignored), so a
// repeated run costs nothing.
// Output: research/dataforseo/about-demand.json, about-demand.md, about-demand.tsv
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
const MODE = ["volume", "ideas", "serp", "all"].find((m) => ARGS.includes(m)) || "all";
const budgetArg = ARGS.indexOf("--budget");
const BUDGET_USD = budgetArg > -1 ? Number(ARGS[budgetArg + 1]) : 1.0;
const localesArg = ARGS.find((a) => a.startsWith("--locales="));
const LOCALES = localesArg ? localesArg.split("=")[1].split(",") : ["en", "pl", "ru"];
const limitArg = ARGS.find((a) => a.startsWith("--limit="));
const IDEAS_LIMIT = limitArg ? Number(limitArg.split("=")[1]) : 200;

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

const KEYWORDS = {
  en: {
    brand: ["aliaksandr bandziuk", "bandziuk", "bandziuk seo", "aliaksandr bandziuk seo", "bandziuk.com"],
    role: [
      "seo consultant", "freelance seo consultant", "independent seo consultant", "seo specialist", "seo expert",
      "technical seo consultant", "ai seo consultant", "geo consultant", "hire seo consultant",
      "seo consultant poland", "seo consultant warsaw", "seo consultant europe",
    ],
    choosing: [
      "how to choose an seo consultant", "how to hire an seo consultant", "what to look for in an seo consultant",
      "seo consultant reviews", "seo consultant portfolio", "seo consultant experience", "questions to ask an seo consultant",
      "seo consultant vs agency", "is an seo consultant worth it",
    ],
  },
  pl: {
    brand: ["aliaksandr bandziuk", "bandziuk", "bandziuk seo", "bandziuk.com"],
    role: [
      "specjalista seo", "konsultant seo", "freelancer seo", "ekspert seo", "specjalista seo warszawa",
      "konsultant seo warszawa", "specjalista seo freelancer", "niezależny specjalista seo", "ekspert ai seo", "specjalista geo",
    ],
    choosing: [
      "jak wybrać specjalistę seo", "specjalista seo opinie", "specjalista seo portfolio", "freelancer seo czy agencja",
      "czy warto zatrudnić specjalistę seo", "pytania do specjalisty seo",
    ],
  },
  ru: {
    brand: ["александр бандюк", "бандюк", "бандюк seo", "aliaksandr bandziuk", "bandziuk"],
    role: [
      "seo специалист", "seo консультант", "частный seo специалист", "сео специалист фрилансер", "seo эксперт",
      "seo специалист варшава", "seo специалист польша", "ai seo консультант",
    ],
    choosing: [
      "как выбрать seo специалиста", "seo специалист отзывы", "seo специалист портфолио", "seo специалист или агентство",
      "вопросы seo специалисту",
    ],
  },
};

// Seeds for Labs keyword ideas (one call per locale, first market).
const IDEA_SEEDS = {
  en: ["seo consultant", "freelance seo consultant", "independent seo consultant"],
  pl: ["specjalista seo", "konsultant seo", "freelancer seo"],
  ru: ["seo специалист", "seo консультант", "частный seo специалист"],
};

// Head queries for the SERP check: [locale, market label, query].
const SERP = [
  ["en", "US", "seo consultant"],
  ["en", "US", "freelance seo consultant"],
  ["en", "US", "aliaksandr bandziuk"],
  ["pl", "PL", "specjalista seo"],
  ["pl", "PL", "freelancer seo"],
  ["pl", "PL", "aliaksandr bandziuk"],
  ["ru", "PL", "seo специалист"],
  ["ru", "PL", "частный seo специалист"],
];

const OWN = /(^|\.)bandziuk\.com$/i;
const ABOUT_PATH = /\/(about|about-me|about-us|o-mnie|o-nas|obo-mne|o-nas|o-sebe|o-kompanii)(\/|$)/i;

let spent = 0;
let lastCall = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = [];

function cacheFile(endpoint, body) {
  const h = crypto.createHash("sha1").update(endpoint + JSON.stringify(body)).digest("hex").slice(0, 16);
  return path.join(RAW, `about-${h}.json`);
}

async function call(endpoint, task, label) {
  const body = [task];
  const file = cacheFile(endpoint, body);
  if (fs.existsSync(file)) {
    console.log(`  cache  ${label}`);
    return JSON.parse(fs.readFileSync(file, "utf8"));
  }
  if (DRY_RUN) {
    console.log(`  would call ${endpoint}  ${label}`);
    return null;
  }
  if (!LOGIN || !PASSWORD) throw new Error("DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD are missing in .env.local");
  if (spent >= BUDGET_USD) throw new Error(`budget ${BUDGET_USD} USD reached, stopped before ${label}`);
  // Google Ads endpoints are rate-limited: pause between calls and, on
  // "Too many requests", wait and try again instead of stopping the run.
  let res, t;
  for (let attempt = 1; ; attempt++) {
    if (lastCall) await sleep(Math.max(0, 7000 - (Date.now() - lastCall)));
    lastCall = Date.now();
    res = await axios.post(`https://api.dataforseo.com/v3${endpoint}`, body, {
      auth: { username: LOGIN, password: PASSWORD },
      timeout: 120000,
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
  log.push({ label, cost });
  return res.data;
}

async function volume() {
  const rows = [];
  for (const lang of LOCALES) {
    const groups = KEYWORDS[lang];
    const all = Object.values(groups).flat();
    for (const m of MARKETS[lang]) {
      const data = await call(
        "/keywords_data/google_ads/search_volume/live",
        { keywords: all, location_code: m.location_code, language_code: m.language_code },
        `volume ${lang}/${m.label} (${all.length} keywords)`,
      );
      const items = (data && data.tasks[0].result) || [];
      const byKw = new Map(items.map((i) => [i.keyword.toLowerCase(), i]));
      for (const [group, kws] of Object.entries(groups)) {
        for (const kw of kws) {
          const i = byKw.get(kw.toLowerCase());
          rows.push({ lang, market: m.label, group, keyword: kw, volume: i ? i.search_volume : null, cpc: i ? i.cpc : null, competition: i ? i.competition : null });
        }
      }
    }
  }
  return rows;
}

async function ideas() {
  const rows = [];
  for (const lang of LOCALES) {
    // Labs supports fewer location/language pairs than Google Ads (no Russian
    // for Poland), so try the language's markets in order.
    let data = null, m = null;
    for (const cand of MARKETS[lang]) {
      m = cand;
      try {
        data = await call(
          "/dataforseo_labs/google/keyword_ideas/live",
          { keywords: IDEA_SEEDS[lang], location_code: m.location_code, language_code: m.language_code, limit: IDEAS_LIMIT, order_by: ["keyword_info.search_volume,desc"] },
          `ideas ${lang}/${m.label}`,
        );
        break;
      } catch (e) {
        if (!/invalid field/i.test(e.message)) throw e;
        console.log(`  ${e.message} — trying the next market`);
      }
    }
    const items = (data && data.tasks[0].result && data.tasks[0].result[0] && data.tasks[0].result[0].items) || [];
    for (const i of items) {
      rows.push({ lang, market: m.label, keyword: i.keyword, volume: i.keyword_info ? i.keyword_info.search_volume : null, intent: i.search_intent_info ? i.search_intent_info.main_intent : null });
    }
  }
  return rows;
}

async function serp() {
  const rows = [];
  for (const [lang, label, query] of SERP) {
    if (!LOCALES.includes(lang)) continue;
    const m = MARKETS[lang].find((x) => x.label === label);
    let data;
    try {
      data = await call(
        "/serp/google/organic/live/advanced",
        { keyword: query, location_code: m.location_code, language_code: m.language_code, depth: 20 },
        `serp ${lang}/${label} "${query}"`,
      );
    } catch (e) {
      if (/budget/i.test(e.message)) throw e;
      console.log(`  ${e.message} — skipped`);
      rows.push({ lang, market: label, query, error: e.message, own: [], aboutPages: [], top: [] });
      continue;
    }
    const items = ((data && data.tasks[0].result && data.tasks[0].result[0].items) || []).filter((i) => i.type === "organic");
    const own = items.filter((i) => OWN.test(i.domain || ""));
    const about = items.filter((i) => ABOUT_PATH.test(new URL(i.url).pathname));
    rows.push({
      lang, market: label, query,
      own: own.map((i) => `${i.rank_group}: ${new URL(i.url).pathname}`),
      aboutPages: about.map((i) => `${i.rank_group}: ${i.domain}${new URL(i.url).pathname}`),
      top: items.slice(0, 20).map((i) => `${i.rank_group}. ${i.domain}${new URL(i.url).pathname}`),
    });
  }
  return rows;
}

function md(result) {
  const out = ["# /about research (DataForSEO)", ""];
  if (result.volume) {
    out.push("## Search volume by group", "");
    for (const lang of LOCALES) {
      for (const group of Object.keys(KEYWORDS[lang])) {
        out.push(`### ${lang} · ${group}`, "", `| keyword | ${MARKETS[lang].map((m) => m.label).join(" | ")} |`, `|---|${MARKETS[lang].map(() => "---").join("|")}|`);
        for (const kw of KEYWORDS[lang][group]) {
          const cells = MARKETS[lang].map((m) => {
            const r = result.volume.find((x) => x.lang === lang && x.market === m.label && x.keyword === kw);
            return r && r.volume != null ? String(r.volume) : "—";
          });
          out.push(`| ${kw} | ${cells.join(" | ")} |`);
        }
        out.push("");
      }
    }
  }
  if (result.serp) {
    out.push("## Google top 20: own URLs and about pages", "");
    for (const r of result.serp) {
      if (r.error) { out.push(`### ${r.lang}/${r.market} — "${r.query}"`, "", `- error: ${r.error}`, ""); continue; }
      out.push(`### ${r.lang}/${r.market} — "${r.query}"`, "", `- bandziuk.com: ${r.own.length ? r.own.join(", ") : "not in top 20"}`, `- about pages in top 20: ${r.aboutPages.length ? r.aboutPages.join(", ") : "none"}`, "");
      out.push(...r.top.map((t) => `  ${t}`), "");
    }
  }
  if (result.ideas) {
    out.push("## Keyword ideas (top by volume)", "");
    for (const lang of LOCALES) {
      out.push(`### ${lang}`, "");
      for (const r of result.ideas.filter((x) => x.lang === lang).slice(0, 60)) out.push(`- ${r.keyword} — ${r.volume ?? "—"}${r.intent ? ` (${r.intent})` : ""}`);
      out.push("");
    }
  }
  out.push(`Spent this run: ${spent.toFixed(4)} USD.`);
  return out.join("\n");
}

(async () => {
  console.log(`mode ${MODE}, locales ${LOCALES.join(",")}, budget ${BUDGET_USD} USD${DRY_RUN ? ", DRY RUN" : ""}`);
  const result = {};
  if (MODE === "volume" || MODE === "all") result.volume = await volume();
  if (MODE === "ideas" || MODE === "all") result.ideas = await ideas();
  if (MODE === "serp" || MODE === "all") result.serp = await serp();
  if (DRY_RUN) return console.log("\nDry run: nothing sent.");

  fs.mkdirSync(OUT, { recursive: true });
  const prevFile = path.join(OUT, "about-demand.json");
  const prev = fs.existsSync(prevFile) ? JSON.parse(fs.readFileSync(prevFile, "utf8")) : {};
  const merged = { ...prev, ...result, updated: new Date().toISOString() };
  fs.writeFileSync(prevFile, JSON.stringify(merged, null, 1));
  fs.writeFileSync(path.join(OUT, "about-demand.md"), md(merged));
  if (merged.volume) {
    const tsv = ["lang\tmarket\tgroup\tkeyword\tvolume\tcpc\tcompetition", ...merged.volume.map((r) => [r.lang, r.market, r.group, r.keyword, r.volume ?? "", r.cpc ?? "", r.competition ?? ""].join("\t"))];
    fs.writeFileSync(path.join(OUT, "about-demand.tsv"), tsv.join("\n"));
  }
  console.log(`\nWritten research/dataforseo/about-demand.{json,md,tsv}. Spent ${spent.toFixed(4)} USD.`);
})().catch((e) => {
  console.error(e.response ? JSON.stringify(e.response.data).slice(0, 500) : e.message);
  process.exit(1);
});
