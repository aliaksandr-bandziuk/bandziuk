// scripts/dataforseo/check-handyman-cities-serp.cjs
//
// Пилот «handyman по городам США»: нужны ли страницы под города.
//
// Прогон 03.12.2026 (check-gsc-marked-demand.cjs) дал спрос по городам только
// у handyman: «website design for handyman <город>» по 10 в месяц в 21 городе,
// плюс показы в Search Console по Милуоки (12, поз. 9.4), Манчестеру (12, поз.
// 33), Конкорду и Оверленд-Парку (по 1, поз. 6). Десятка у Google Ads —
// нижняя ступень, то есть это «от 0 до ~20», а не точная цифра.
//
// Вопрос к выдаче один: Google по этим запросам показывает страницы под город
// или общие страницы? Если в топ-10 почти нет страниц, где город назван в
// заголовке или адресе, то страница под город ничего не добавит к нашей
// общей /handyman-website-design, которая уже собирает эти запросы. Если
// страниц городов много и среди них есть домены нашего калибра — пилот имеет
// смысл, и отчёт покажет, на каких городах начинать.
//
// По каждому запросу считается:
//   - наша позиция и какой адрес стоит;
//   - сколько в топ-10 страниц под этот город (город в заголовке или адресе);
//   - сколько из них у доменов до 200 ссылающихся доменов (у нас ~74);
//   - каталоги в топ-10, локальная карта и AI Overview;
//   - медиана ссылающихся доменов по топ-10.
// Отдельно — кто держит страницы городов в нескольких городах сразу: это
// агентства с шаблонными городскими страницами, по ним видно, работает ли
// такой приём в этой нише.
//
//   node scripts/dataforseo/check-handyman-cities-serp.cjs --dry-run
//   node scripts/dataforseo/check-handyman-cities-serp.cjs --budget 1
//   node scripts/dataforseo/check-handyman-cities-serp.cjs --only milwaukee,boston --patterns 1
//   node scripts/dataforseo/check-handyman-cities-serp.cjs --cache-only
//
// Режим «фразы из прогона частот» (добавлен 08.12.2026): вместо городов
// handyman берутся все фразы с местом и спросом от --min из TSV
// check-us-geo-demand.cjs — юристы, стоматологи, медицина и т. д.
//   node scripts/dataforseo/check-handyman-cities-serp.cjs --from-tsv research/dataforseo/us-geo-demand.tsv --min 20 --out us-geo-serp --dry-run
//
// Вывод: research/dataforseo/handyman-cities-serp.{csv,md}
// Ключи DATAFORSEO_API_LOGIN / DATAFORSEO_API_PASSWORD — из .env.local.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const axios = require("axios");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env.local"), quiet: true });

const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "research", "dataforseo");
const RAW = path.join(OUT, "raw");
const OUR = "bandziuk.com";

const LOGIN = process.env.DATAFORSEO_API_LOGIN;
const PASSWORD = process.env.DATAFORSEO_API_PASSWORD;
const DRY_RUN = process.argv.includes("--dry-run");
const CACHE_ONLY = process.argv.includes("--cache-only");
const argVal = (f, d) => { const i = process.argv.indexOf(f); return i > -1 ? process.argv[i + 1] : d; };
const BUDGET_USD = Number(argVal("--budget", 1));
// Глубина 50: в Search Console Манчестер стоит на 33, при depth 10–20 мы бы
// себя не увидели.
const DEPTH = Number(argVal("--depth", 50));

// Города: 21 с объёмом 10 из прогона 03.12 и 3 из Search Console. Штаты —
// отдельно: правила допуска handyman в США задаются штатом, и если города
// окажутся пустыми, следующий вопрос — не делать ли страницы по штатам.
//
// Неоднозначные названия: Arlington (TX/VA), Glendale (AZ/CA), Concord (NH/CA),
// Washington (штат или округ Колумбия), Manchester (NH; показы в Search Console
// могут быть британскими — проверить по стране в GSC), Lincoln (NE).
const GEOS = [
  ...["arlington", "baltimore", "boston", "chula vista", "colorado springs", "dallas", "fort wayne", "fresno",
    "glendale", "houston", "indianapolis", "knoxville", "lincoln", "manchester", "miami", "reno",
    "san francisco", "san jose", "spokane", "tulsa", "washington"].map((g) => ({ g, kind: "город", src: "объём 10" })),
  ...["milwaukee", "concord", "overland park"].map((g) => ({ g, kind: "город", src: "Search Console" })),
  ...["california", "texas", "iowa", "montana", "kentucky"].map((g) => ({ g, kind: "штат", src: g === "kentucky" ? "Search Console" : "объём 10" })),
];

// 1 — формулировка из Search Console, 2 — главная формулировка ниши
// («handyman website design» 50/мес по США).
const ALL_PATTERNS = ["website design for handyman {g}", "handyman website design {g}"];
const PATTERNS = String(argVal("--patterns", "1,2")).split(",").map((n) => ALL_PATTERNS[Number(n) - 1]).filter(Boolean);
const ONLY = String(argVal("--only", "")).split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
const FROM_TSV = argVal("--from-tsv", "");
const MIN = Number(argVal("--min", 20));
const STEM = argVal("--out", FROM_TSV ? "us-geo-serp" : "handyman-cities-serp");

// Список запросов: города handyman × формулировки или фразы из TSV частот.
function jobs() {
  if (FROM_TSV) {
    const lines = fs.readFileSync(path.resolve(ROOT, FROM_TSV), "utf8").split(/\r?\n/).filter(Boolean);
    const head = lines.shift().split("\t");
    const col = (n) => head.indexOf(n);
    const seen = new Set();
    const out = [];
    for (const line of lines) {
      const c = line.split("\t");
      const geo = c[col("geo")], keyword = c[col("keyword")], volume = Number(c[col("volume")] || 0);
      if (!geo || volume < MIN || seen.has(keyword)) continue;
      seen.add(keyword);
      out.push({ geo: { g: geo, kind: c[col("kind")], src: `${c[col("niche")]}, ${volume}/мес` }, keyword, volume });
    }
    return out.sort((a, b) => b.volume - a.volume);
  }
  const geos = ONLY.length ? GEOS.filter((x) => ONLY.includes(x.g)) : GEOS;
  if (!geos.length) throw new Error(`--only не совпал ни с одним городом. Есть: ${GEOS.map((x) => x.g).join(", ")}`);
  const out = [];
  for (const geo of geos) for (const p of PATTERNS) out.push({ geo, keyword: p.replace("{g}", geo.g) });
  return out;
}

const AGGREGATOR = /^(www\.)?(clutch\.co|designrush\.com|themanifest\.com|sortlist\.com|upcity\.com|expertise\.com|goodfirms\.co|upwork\.com|fiverr\.com|freelancer\.com|yelp\.com|thumbtack\.com|angi\.com|angieslist\.com|homeadvisor\.com|houzz\.com|porch\.com|bark\.com|nextdoor\.com|yellowpages\.com|bbb\.org|manta\.com|trustpilot\.com|indeed\.com|glassdoor\.com|youtube\.com|facebook\.com|linkedin\.com|instagram\.com|reddit\.com|quora\.com|medium\.com|wikipedia\.org|google\.)/i;

// Хост из выдачи. Часть результатов DataForSEO отдаёт обёрнутой в
// google.com/goto — настоящий хост тогда в breadcrumb (claude/dataforseo-goto-urls.md).
const isDomain = (h) => /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(String(h || ""));
function hostOf(item) {
  const u = String(item.url || "");
  const d = String(item.domain || "").toLowerCase().replace(/^www\./, "");
  const wrapped = /^(www\.)?google\./i.test(d) || /google\.[a-z.]+\/goto/i.test(u);
  if (!wrapped && d) return d;
  const m = String(item.breadcrumb || "").match(/^https?:\/\/([^\s›/]+)/i);
  if (m) return m[1].toLowerCase().replace(/^www\./, "");
  const wn = String(item.website_name || "").trim().toLowerCase();
  return isDomain(wn) ? wn : "";
}
// Адрес для отчёта: настоящий url, если он не обёрнут, иначе breadcrumb.
function urlOf(item) {
  const u = String(item.url || "");
  if (u && !/google\.[a-z.]+\/goto/i.test(u)) return u;
  return String(item.breadcrumb || u);
}
// Страница под город: город назван в заголовке, адресе или breadcrumb.
// Дефисы и подчёркивания в адресе читаются как пробелы, слитное написание
// («sanfrancisco») тоже засчитывается.
function namesGeo(item, g) {
  const text = [item.title, urlOf(item), item.breadcrumb].join(" ").toLowerCase().replace(/(%20|[-_+/,])+/g, " ");
  return text.includes(g) || text.replace(/\s+/g, "").includes(g.replace(/\s+/g, ""));
}

// Цена выдачи замерена 24.11.2026: $0.0113 за вызов при depth 100. Оценка по
// глубине — первая десятка $0.002, каждая следующая около $0.0011.
const serpEstimate = () => 0.002 + (Math.ceil(DEPTH / 10) - 1) * 0.0011;
const ESTIMATE = { "serp/google/organic/live/advanced": serpEstimate(), "backlinks/bulk_referring_domains/live": 0.03 };
let spent = 0, cachedCost = 0, planned = 0, budgetStop = false;

const cacheKey = (e, p) => path.join(RAW, `${e.replace(/[^a-z0-9]+/gi, "_")}__${crypto.createHash("sha1").update(e + JSON.stringify(p)).digest("hex").slice(0, 16)}.json`);

async function call(endpoint, payload, label, attempt = 1) {
  const file = cacheKey(endpoint, payload);
  if (fs.existsSync(file)) {
    const cached = JSON.parse(fs.readFileSync(file, "utf8"));
    cachedCost += Number(cached.cost || 0);
    return cached;
  }
  const estimate = ESTIMATE[endpoint] ?? 0.05;
  if (DRY_RUN) { planned += estimate; return null; }
  if (CACHE_ONLY) return null;
  if (spent + estimate > BUDGET_USD) { budgetStop = true; return null; }
  const res = await axios.post(`https://api.dataforseo.com/v3/${endpoint}`, [payload], { auth: { username: LOGIN, password: PASSWORD }, timeout: 180000 });
  const body = res.data;
  spent += Number(body.cost || 0);
  const task = body.tasks && body.tasks[0];
  // 40106 — выдача пришла не целиком (часть страниц глубины не получена, за
  // них не списано). Первые страницы при этом есть, и топ-10 читается — такой
  // ответ сохраняем. Прогон 08.12.2026 не кешировал их и терял результат.
  const usable = body.status_code === 20000 && task && (task.status_code === 20000 || (task.status_code === 40106 && task.result));
  if (!usable) {
    console.warn(`  ! ${label}: ${task ? task.status_code + " " + task.status_message : body.status_message}`);
    // 40101 — сбой на стороне DataForSEO. 08.12.2026 девять запросов из 58
    // упали дважды подряд, поэтому три попытки с нарастающей паузой.
    if (attempt < 3 && task && task.status_code === 40101) {
      await new Promise((r) => setTimeout(r, 3000 * attempt));
      return call(endpoint, payload, label, attempt + 1);
    }
  } else {
    if (task.status_code === 40106) console.warn(`  ~ ${label}: выдача неполная (40106), топ-10 есть`);
    fs.mkdirSync(RAW, { recursive: true });
    fs.writeFileSync(file, JSON.stringify(body, null, 1));
  }
  return body;
}
const result0 = (b) => (b && b.tasks && b.tasks[0] && b.tasks[0].result && b.tasks[0].result[0]) || null;

const median = (arr) => { const v = arr.filter((x) => typeof x === "number").sort((a, b) => a - b); return v.length ? v[Math.floor(v.length / 2)] : ""; };
const WEAK = 200;            // доменов нашего калибра: до 200 ссылающихся доменов
const REACHABLE_MEDIAN = 800; // как в striking-serp.cjs: ~десятикратный запас к нашим донорам

async function main() {
  if (!DRY_RUN && !CACHE_ONLY && (!LOGIN || !PASSWORD)) throw new Error("Нет доступов DATAFORSEO в .env.local");
  const list = jobs();
  console.log(FROM_TSV
    ? `фраз из ${FROM_TSV} со спросом от ${MIN}: ${list.length}, глубина ${DEPTH}`
    : `запросов: ${list.length} (места × формулировки), глубина ${DEPTH}`);

  const rows = [];
  const domains = new Set();
  const cityPages = []; // { domain, url, title, geo, keyword, pos }
  for (const { geo, keyword } of list) {
    {
      const body = await call("serp/google/organic/live/advanced", {
        keyword, location_code: 2840, language_code: "en", depth: DEPTH, device: "desktop",
      }, keyword);
      const res = result0(body);
      const items = (res && res.items) || [];
      const organic = items.filter((it) => it.type === "organic");
      const types = new Set(items.map((it) => it.type));
      const top10 = organic.slice(0, 10);
      const ourIdx = organic.findIndex((it) => hostOf(it).includes(OUR));
      top10.forEach((it, i) => {
        const h = hostOf(it);
        if (isDomain(h)) domains.add(h);
        if (namesGeo(it, geo.g) && !AGGREGATOR.test(h)) cityPages.push({ domain: h, url: urlOf(it), title: it.title || "", geo: geo.g, keyword, pos: i + 1 });
      });
      rows.push({
        geo: geo.g, kind: geo.kind, src: geo.src, keyword,
        ourPos: ourIdx > -1 ? ourIdx + 1 : "",
        ourUrl: ourIdx > -1 ? urlOf(organic[ourIdx]) : "",
        hosts: top10.map(hostOf),
        cityFlags: top10.map((it) => namesGeo(it, geo.g) && !AGGREGATOR.test(hostOf(it))),
        aggregators: top10.filter((it) => AGGREGATOR.test(hostOf(it))).length,
        localPack: types.has("local_pack") || types.has("map"),
        aiOverview: types.has("ai_overview"),
        empty: top10.length === 0,
      });
      console.log(`  ${keyword}${top10.length ? "" : "  (выдача не получена)"}`);
      if (budgetStop) break;
    }
    if (budgetStop) break;
  }
  if (budgetStop) console.log(`\n! лимит $${BUDGET_USD} исчерпан — отчёт по тому, что успели получить`);

  // Сила доменов топ-10 — одним вызовом на каждую сотню доменов.
  const strength = {};
  const all = [...domains];
  for (let i = 0; i < all.length; i += 100) {
    const batch = all.slice(i, i + 100);
    const body = await call("backlinks/bulk_referring_domains/live", { targets: batch }, `сила доменов ${i + 1}–${i + batch.length}`);
    const res = result0(body);
    for (const it of (res && res.items) || []) strength[(it.target || "").replace(/^www\./, "")] = it.referring_main_domains ?? it.referring_domains ?? null;
  }

  if (DRY_RUN) {
    console.log(`\nпробный прогон: вызовов на ~$${planned.toFixed(3)} (выдача ~$${ESTIMATE["serp/google/organic/live/advanced"].toFixed(4)} за вызов + сила доменов), лимит $${BUDGET_USD}`);
    console.log("сила доменов в оценку войдёт только после получения выдачи — добавь ~$0.03–0.09");
    return;
  }

  for (const r of rows) {
    const rd = r.hosts.map((h) => strength[h]);
    r.medianRD = median(rd);
    r.cityPages = r.cityFlags.filter(Boolean).length;
    r.weakCityPages = r.cityFlags.filter((f, i) => f && typeof rd[i] === "number" && rd[i] <= WEAK).length;
    r.verdict = r.empty ? "выдача не получена"
      : r.cityPages <= 1 ? "выдача общая — страница города не нужна"
      : r.weakCityPages >= 1 && (r.medianRD === "" || r.medianRD <= REACHABLE_MEDIAN) ? "страница города может войти"
      : "страницы городов у сильных доменов";
  }
  for (const c of cityPages) c.rd = strength[c.domain] ?? "";

  // CSV
  const head = ["geo", "kind", "src", "keyword", "ourPos", "ourUrl", "cityPages", "weakCityPages", "aggregators", "medianRD", "localPack", "aiOverview", "verdict", "top10"];
  const csv = (v) => { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${STEM}.csv`),
    [head.join(","), ...rows.map((r) => head.map((h) => csv(h === "top10" ? r.hosts.map((d, i) => `${d}${r.cityFlags[i] ? "*" : ""}`).join(" ") : r[h])).join(","))].join("\n") + "\n");

  // Markdown
  const ok = rows.filter((r) => !r.empty);
  const count = (v) => ok.filter((r) => r.verdict === v).length;
  const ours = ok.filter((r) => r.ourPos);
  const L = [
    FROM_TSV ? `# Ниши по городам и штатам США: выдача (фразы со спросом от ${MIN})` : "# Handyman по городам США: выдача", "",
    `Собрано ${new Date().toISOString().slice(0, 10)}, Google US, desktop, глубина ${DEPTH}. Запросов ${rows.length}, выдача получена у ${ok.length}.`, "",
    `- выдача общая (страниц под город в топ-10 не больше одной): ${count("выдача общая — страница города не нужна")}`,
    `- страница города может войти: ${count("страница города может войти")}`,
    `- страницы городов у сильных доменов: ${count("страницы городов у сильных доменов")}`,
    `- bandziuk.com найден в топ-${DEPTH}: ${ours.length} из ${ok.length}`, "",
    `«Страница под город» — город в заголовке, адресе или breadcrumb, каталоги не считаются. «Слабая» — у домена до ${WEAK} ссылающихся доменов. «Может войти» — хотя бы одна слабая страница города в топ-10 и медиана топ-10 до ${REACHABLE_MEDIAN} доноров.`, "",
    "| Город / штат | Запрос | Наша поз. | Страниц города в топ-10 | Из них слабых | Каталогов | Медиана доноров | Карта | AI Overview | Вывод |",
    "|---|---|---|---|---|---|---|---|---|---|",
  ];
  for (const r of rows) L.push(`| ${r.geo} (${r.kind}, ${r.src}) | ${r.keyword} | ${r.ourPos || "—"} | ${r.empty ? "—" : r.cityPages} | ${r.empty ? "—" : r.weakCityPages} | ${r.aggregators} | ${r.medianRD} | ${r.localPack ? "да" : ""} | ${r.aiOverview ? "да" : ""} | ${r.verdict} |`);

  L.push("", "## Наши адреса в выдаче", "");
  if (!ours.length) L.push("Нигде в пределах глубины.");
  for (const r of ours) L.push(`- ${r.keyword}: ${r.ourPos} — ${r.ourUrl}`);

  // Домены со страницами городов: сколько городов у каждого.
  const byDomain = {};
  for (const c of cityPages) {
    const d = (byDomain[c.domain] ||= { rd: c.rd, geos: new Set(), sample: [] });
    d.geos.add(c.geo);
    if (d.sample.length < 3) d.sample.push(`${c.url} (${c.pos})`);
  }
  const doms = Object.entries(byDomain).sort((a, b) => b[1].geos.size - a[1].geos.size);
  L.push("", "## Кто держит страницы под города", "", "Домены со страницами, где город назван, — сколько городов покрыто, доноры, примеры адресов (в скобках позиция).", "",
    "| Домен | Городов | Доноров | Примеры |", "|---|---|---|---|");
  for (const [d, v] of doms) L.push(`| ${d} | ${v.geos.size} | ${v.rd} | ${v.sample.join("<br>")} |`);

  // Общие страницы, которые стоят в выдаче многих городов сразу.
  const general = {};
  for (const r of ok) r.hosts.forEach((h, i) => { if (!r.cityFlags[i] && h) (general[h] ||= new Set()).add(r.geo); });
  const gen = Object.entries(general).filter(([, s]) => s.size >= 3).sort((a, b) => b[1].size - a[1].size).slice(0, 25);
  L.push("", "## Общие страницы, которые стоят по многим городам", "", "| Домен | Городов в топ-10 | Доноров | Каталог |", "|---|---|---|---|");
  for (const [d, s] of gen) L.push(`| ${d} | ${s.size} | ${strength[d] ?? ""} | ${AGGREGATOR.test(d) ? "да" : ""} |`);

  fs.writeFileSync(path.join(OUT, `${STEM}.md`), L.join("\n") + "\n");
  console.log(`\nготово: research/dataforseo/${STEM}.{csv,md}`);
  console.log(`общая выдача ${count("выдача общая — страница города не нужна")}, может войти ${count("страница города может войти")}, сильные ${count("страницы городов у сильных доменов")}; мы в выдаче ${ours.length} из ${ok.length}`);
  console.log(`потрачено $${spent.toFixed(4)} (из кеша на $${cachedCost.toFixed(4)})`);
}
main().catch((e) => { console.error("\n" + (e.response ? JSON.stringify(e.response.data).slice(0, 400) : e.message)); process.exit(1); });
