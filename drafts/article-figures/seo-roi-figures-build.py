# Figures for the article «SEO, GEO and AEO ROI over 1, 2 and 3 years» (EN/PL/RU).
# Same style as seo-timeline-figures-build.py.
#   fig-seo-roi-years-{lang}.png — net result after 1, 2 and 3 years in three businesses
#   fig-seo-roi-paths-{lang}.png — flat renovation month by month: continue / support / stop
#   cover-seo-roi.png            — text-free: monthly bars go from a small minus to a growing
#                                  plus, a line over them, the last bars orange
# The model is the one of the article: 12 months of work, then support (or work, or nothing);
# pace of new customers as in src/lib/seoRoi/calc.ts. The numbers are computed here.
import pathlib, asyncio, sys
from playwright.async_api import async_playwright

OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "."); OUT.mkdir(parents=True, exist_ok=True)
PACE = {"small": [0, 0, .3, .55, .8], "country": [0, 0, .15, .35, .55, .75, .9]}

def line(n, profit, per_year, rivals, fee, after, growth):
    rep, co, out, cash = profit * (per_year - 1) / 12, [], [0], 0
    for m in range(36):
        p = PACE[rivals]; k = n * (p[m] if m < len(p) else 1)
        if m >= 12: k *= (1 + growth) ** (m // 12)
        co.append(k)
        cash += k * profit + sum(co[max(0, m - 12):m]) * rep - (fee if m < 12 else after)
        out.append(cash)
    return out

BIZ = {"eur": [(1, 2600, 1, "small", 800, 150), (2, 1000, 1, "small", 800, 150), (40, 30, 2, "country", 800, 150)],
       "pln": [(1, 11000, 1, "small", 3500, 600), (2, 4300, 1, "small", 3500, 600), (40, 130, 2, "country", 3500, 600)]}

CSS = """
*{box-sizing:border-box}body{margin:0;background:#000;font-family:"Inter",system-ui,"DejaVu Sans",sans-serif}
.fig{width:720px;background:#111114;padding:34px 36px 30px;margin:0 0 24px}
.kicker{font-family:"DejaVu Sans Mono",monospace;font-size:12px;letter-spacing:.14em;color:#898781;margin:0 0 9px}
h2{font-size:24px;line-height:1.24;font-weight:600;color:#fff;margin:0 0 8px}
.sub{font-size:15px;line-height:1.45;color:#c3c2b7;margin:0 0 24px}
.note{font-size:13px;color:#898781;margin:22px 0 0;line-height:1.45}
.biz{margin:0 0 22px}.biz b{display:block;color:#fff;font-size:15px;margin:0 0 9px}
.r{display:grid;grid-template-columns:92px 1fr;gap:14px;align-items:center;margin:0 0 7px;font-size:13.5px;color:#c3c2b7}
.r>span{text-align:right}.t{display:flex;align-items:center;gap:10px}
.bar{height:20px;border-radius:5px;background:#f5a05c}.y1 .bar{opacity:.38}.y2 .bar{opacity:.66}
.v{font-family:"DejaVu Sans Mono",monospace;font-size:13px;color:#fff;white-space:nowrap}
svg text{font-family:"Inter",sans-serif}
"""
T = {
 "en": dict(cur="eur", k1="NET RESULT OF SEO AND GEO", t1="Most of the profit comes in the second and third year",
  s1="Profit from new customers minus everything spent on SEO, GEO and AEO, counted from the start.",
  biz=["Flat renovation", "B2B services in a narrow niche", "Online store in its own niche"], y=["1 year", "2 years", "3 years"],
  n1="Illustrative calculation: 12 months of work at 800 € a month, then support at 150 € a month.",
  k2="AFTER THE FIRST YEAR", t2="Continue SEO and GEO, support the site or stop",
  s2="Flat renovation: net result by month, one extra order a month.", l=["Work continues", "Support", "Nobody works on the site"],
  ax=["start", "year 1", "year 2", "year 3"], pb="money back: month 5",
  n2="Illustrative: 25% more customers a year if the work continues, the same number with support, 25% fewer if nothing is done."),
 "pl": dict(cur="pln", k1="WYNIK SEO I GEO", t1="Większość zysku przychodzi w drugim i trzecim roku",
  s1="Zysk z nowych klientów minus wszystkie wydatki na SEO, GEO i AEO, licząc od początku.",
  biz=["Remonty mieszkań", "Usługi B2B w wąskiej niszy", "Sklep internetowy we własnej niszy"], y=["po roku", "po 2 latach", "po 3 latach"],
  n1="Liczby umowne: 12 miesięcy pracy po 3500 zł miesięcznie, potem opieka za 600 zł miesięcznie.",
  k2="PO PIERWSZYM ROKU", t2="Dalsze SEO i GEO, opieka nad stroną albo zatrzymanie",
  s2="Remonty mieszkań: wynik miesiąc po miesiącu, jedno dodatkowe zlecenie w miesiącu.", l=["Dalsza praca", "Opieka", "Nikt nie zajmuje się stroną"],
  ax=["start", "1. rok", "2. rok", "3. rok"], pb="zwrot: 5. miesiąc",
  n2="Liczby umowne: co roku o 25% więcej klientów przy dalszej pracy, tyle samo z opieką, o 25% mniej, gdy nic się nie robi."),
 "ru": dict(cur="eur", k1="ЧИСТЫЙ РЕЗУЛЬТАТ SEO И GEO", t1="Основная прибыль приходит во второй и третий год",
  s1="Прибыль от новых клиентов минус все расходы на SEO, GEO и AEO, если считать с начала работы.",
  biz=["Ремонт квартир", "Услуги B2B в узкой нише", "Интернет-магазин в своей нише"], y=["1 год", "2 года", "3 года"],
  n1="Условные цифры: 12 месяцев работы по 800 € в месяц, потом поддержка за 150 € в месяц.",
  k2="ПОСЛЕ ПЕРВОГО ГОДА", t2="Продолжать SEO и GEO, поддерживать сайт или остановиться",
  s2="Ремонт квартир: результат по месяцам, один дополнительный заказ в месяц.", l=["Работа продолжается", "Поддержка", "Сайтом не занимаются"],
  ax=["старт", "1-й год", "2-й год", "3-й год"], pb="вложения вернулись: 5-й месяц",
  n2="Условные цифры: при продолжении клиентов на 25% больше каждый год, при поддержке столько же, без работы на 25% меньше."),
}
def money(v, lang):
    r = int(abs(v) / 100 + .5) * 100
    s = f"{r:,}".replace(",", "," if lang == "en" else "\u202f")
    return ("+" if v >= 0 else "−") + s + (" zł" if lang == "pl" else " €")

def build(lang):
    L = T[lang]; B = BIZ[L["cur"]]
    data = [line(*b, 0) for b in B]; top = max(d[36] for d in data)
    rows = ""
    for name, d in zip(L["biz"], data):
        rows += f'<div class="biz"><b>{name}</b>' + "".join(
            f'<div class="r y{i+1}"><span>{y}</span><div class="t"><div class="bar" style="width:{max(4, d[m]/top*410):.0f}px"></div><div class="v">{money(d[m], lang)}</div></div></div>'
            for i, (y, m) in enumerate(zip(L["y"], (12, 24, 36)))) + "</div>"
    f1 = f'<div class="fig" id="years"><p class="kicker">{L["k1"]}</p><h2>{L["t1"]}</h2><p class="sub">{L["s1"]}</p>{rows}<p class="note" style="margin-top:4px">{L["n1"]}</p></div>'
    n, pr, py, rv, fee, sup = B[0]
    S = [line(n, pr, py, rv, fee, fee, .25), line(n, pr, py, rv, fee, sup, 0), line(n, pr, py, rv, fee, 0, -.25)]
    W, H, x0, x1, yt, yb = 648, 330, 8, 500, 18, 292
    lo, hi = min(S[0]), S[0][36]; X = lambda m: x0 + m / 36 * (x1 - x0); Y = lambda v: yb - (v - lo) / (hi - lo) * (yb - yt)
    col, wd = ["#f5a05c", "#ffffff", "#7d7b75"], [4, 3, 3]; g = ""
    for m in (12, 24, 36): g += f'<line x1="{X(m):.1f}" y1="{yt}" x2="{X(m):.1f}" y2="{yb}" stroke="rgba(255,255,255,.07)"/>'
    g += f'<line x1="{x0}" y1="{Y(0):.1f}" x2="{x1}" y2="{Y(0):.1f}" stroke="rgba(255,255,255,.35)"/>'
    ly = [Y(S[0][36]) + 2, max(Y(S[1][36]), Y(S[0][36]) + 56), 0]; ly[2] = max(Y(S[2][36]), ly[1] + 50)  # labels never touch
    for i in (2, 1, 0):
        a = 12 if i else 0
        g += f'<path d="M' + " L".join(f"{X(m):.1f} {Y(S[i][m]):.1f}" for m in range(a, 37)) + f'" fill="none" stroke="{col[i]}" stroke-width="{wd[i]}" stroke-linejoin="round" stroke-linecap="round"/>'
        yy = Y(S[i][36]); g += f'<circle cx="{x1}" cy="{yy:.1f}" r="5" fill="{col[i]}"/>'
        words = L["l"][i].split(" "); lines = [L["l"][i]] if len(L["l"][i]) <= 16 else [" ".join(words[:len(words)//2]) , " ".join(words[len(words)//2:])]
        g += f'<text x="{x1+14}" y="{ly[i]:.1f}" font-size="15" font-weight="600" fill="{col[i] if i<2 else "#c3c2b7"}">{money(S[i][36], lang)}</text>'
        for j, w in enumerate(lines): g += f'<text x="{x1+14}" y="{ly[i]+17+j*15:.1f}" font-size="12.5" fill="#c3c2b7">{w}</text>'
    pm = next(m for m in range(1, 37) if all(v >= 0 for v in S[1][m:]))
    g += f'<circle cx="{X(pm):.1f}" cy="{Y(S[1][pm]):.1f}" r="6" fill="#111114" stroke="#f5a05c" stroke-width="3"/><text x="{x0}" y="{Y(0)-62:.1f}" font-size="13" fill="#fff">{L["pb"].split(":")[0]}:</text><text x="{x0}" y="{Y(0)-45:.1f}" font-size="13" fill="#fff">{L["pb"].split(":")[1].strip()}</text><path d="M{x0+30} {Y(0)-38:.1f} L{X(pm)-6:.1f} {Y(0)-9:.1f}" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>'
    for m, t, an in zip((0, 12, 24, 36), L["ax"], ("start", "middle", "middle", "middle")): g += f'<text x="{X(m):.1f}" y="{yb+26}" font-size="13" fill="#898781" text-anchor="{an}">{t}</text>'
    f2 = f'<div class="fig" id="paths"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p><svg width="{W}" height="{H}" viewBox="0 0 {W} {H}">{g}</svg><p class="note" style="margin-top:12px">{L["n2"]}</p></div>'
    p = OUT / f"seo-roi-figures-{lang}.html"
    p.write_text(f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}</body></html>', encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 8% 110%, rgba(245,160,92,.15), transparent 60%),radial-gradient(1100px 640px at 92% -14%, rgba(57,135,229,.15), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div><svg viewBox="0 0 1672 941" id="g"></svg></div><script>
let rnd=(()=>{let x=77;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;document.getElementById('s').innerHTML=h;
const V=__DATA__;const s=[];const N=V.length,x0=236,w=1200,cw=w/N,base=690,hi=Math.max(...V),lo=Math.min(...V),k=470/hi,kd=84/-lo;
V.forEach((v,i)=>{const x=x0+i*cw+cw*.14,bw=cw*.72,up=v>=0,H=up?Math.max(10,v*k):Math.max(10,-v*kd);
 s.push(`<rect x="${x}" y="${up?base-8-H:base+8}" width="${bw}" height="${H}" rx="${Math.min(12,H/2)}" fill="${up?(i>=N-6?'#f5a05c':`rgba(245,160,92,${(0.18+0.5*i/N).toFixed(2)})`):'rgba(57,135,229,.55)'}"/>`)});
s.push(`<rect x="${x0-30}" y="${base-2}" width="${w+60}" height="4" rx="2" fill="rgba(255,255,255,.28)"/>`);
const first=V.findIndex(v=>v>=0);const P=V.map((v,i)=>[x0+i*cw+cw/2,base-8-Math.max(10,v*k)-36]).slice(first+1);const n=P.length;
let d=`M ${P[0][0]} ${P[0][1]}`;for(let i=0;i<n-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],e=P[Math.min(n-1,i+2)];d+=` C ${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`}
s.push(`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>`);
const L=P[n-1];s.push(`<circle cx="${L[0]}" cy="${L[1]}" r="26" fill="rgba(245,160,92,.22)"/><circle cx="${L[0]}" cy="${L[1]}" r="12" fill="#f5a05c"/>`);
document.getElementById('g').innerHTML=s.join('');
</script></body></html>"""

async def main():
    q = line(*BIZ["eur"][2], 0); q = [q[m] for m in range(2, 37, 2)]
    (OUT / "seo-roi-cover.html").write_text(COVER.replace("__DATA__", str([round(v) for v in q])), encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1400})
        for lang in T:
            await pg.goto(build(lang).resolve().as_uri()); await pg.wait_for_timeout(300)
            for f in ("years", "paths"): await pg.locator(f"#{f}").screenshot(path=str(OUT / f"fig-seo-roi-{f}-{lang}.png"))
        cp = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await cp.goto((OUT / "seo-roi-cover.html").resolve().as_uri()); await cp.wait_for_timeout(300)
        await cp.locator(".cover").screenshot(path=str(OUT / "cover-seo-roi.png")); await b.close()

asyncio.run(main())
