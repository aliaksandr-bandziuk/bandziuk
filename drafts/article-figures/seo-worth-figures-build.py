# Figures for the article «Is SEO worth it in 2027» (EN/PL/RU), fourth of the
# «what is included in SEO» series. Same style as seo-timeline-figures-build.py.
#   fig-seo-worth-clicks-{lang}.png  — field experiment (arXiv 2608.18352, March 2026) + Pew 2026 survey
#                                      + Pew March 2025 browsing data
#   fig-seo-worth-openai-{lang}.png  — the owner's screenshot of OpenAI's «Growth Marketing Manager,
#                                      B2B SEO & AEO» posting (shot-openai-seo-job.jpg, next to this
#                                      script) with key quotes from the posting below it
#   cover-seo-worth-it.png           — text-free: an AI answer panel resting on a foundation
#                                      of search-result blocks
import pathlib, asyncio, sys
from playwright.async_api import async_playwright

OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
OUT.mkdir(parents=True, exist_ok=True)
SHOT = (pathlib.Path(__file__).resolve().parent / "shot-openai-seo-job.jpg").as_uri()

CSS = """
:root{--surface:#111114;--ink:#fff;--ink-2:#c3c2b7;--muted:#898781;--acc:#f5a05c;--acc2:rgba(245,160,92,.38);--grey:rgba(255,255,255,.16);
--sans:"Inter",system-ui,"DejaVu Sans",sans-serif;--mono:"DejaVu Sans Mono",monospace;}
*{box-sizing:border-box}body{margin:0;background:#000;font-family:var(--sans)}
.fig{width:720px;background:var(--surface);padding:34px 36px 30px;margin:0 0 24px}
.kicker{font-family:var(--mono);font-size:12px;letter-spacing:.14em;color:var(--muted);margin:0 0 9px}
h2{font-size:24px;line-height:1.24;font-weight:600;color:var(--ink);margin:0 0 8px}
.sub{font-size:15px;line-height:1.45;color:var(--ink-2);margin:0 0 20px}
.note{font-size:13px;color:var(--muted);margin:18px 0 0;line-height:1.45}
.grp{margin:0 0 16px}
.grp h3{margin:0 0 9px;font-size:14px;color:#fff;font-weight:600}
.r{display:grid;grid-template-columns:230px 1fr;gap:14px;align-items:center;margin:0 0 7px}
.r .lab{font-size:13.5px;color:var(--ink-2);text-align:right;line-height:1.25}
.b{display:flex;align-items:center;gap:8px}
.b span{height:18px;border-radius:5px;display:block}
.b em{font-style:normal;font-family:var(--mono);font-size:13px;color:var(--ink-2);white-space:nowrap}
.r.hi .b em{color:#ffc796;font-weight:600}
.dv{display:grid;grid-template-columns:230px 1fr;gap:14px;align-items:center;margin:0 0 7px}
.dv .lab{font-size:13.5px;color:var(--ink-2);text-align:right;line-height:1.25}
.trk{position:relative;height:22px}
.trk .ax{position:absolute;left:190px;top:-4px;bottom:-4px;width:1.5px;background:rgba(255,255,255,.4)}
.trk span{position:absolute;top:2px;height:18px;border-radius:5px}
.trk em{position:absolute;top:3px;font-style:normal;font-family:var(--mono);font-size:13px;color:var(--ink-2);white-space:nowrap}
.dv.hi .trk em{color:#ffc796;font-weight:600}
.card{border:1.5px solid var(--acc);border-radius:14px;background:rgba(245,160,92,.06);padding:20px 22px}
.card .src{display:flex;align-items:center;gap:10px;margin:0 0 6px}
.card .src i{display:inline-flex;width:30px;height:30px;border-radius:50%;background:#fff;color:#111;font-style:normal;font-weight:700;font-size:13px;align-items:center;justify-content:center}
.card .src span{font-size:13px;color:var(--muted);font-family:var(--mono)}
.card .shot{display:block;width:100%;border-radius:10px;border:1px solid rgba(255,255,255,.18);margin:0 0 16px}
.card .role{font-size:19px;color:#fff;font-weight:600;margin:6px 0 14px;line-height:1.3}
.q{border-left:3px solid var(--acc);padding:4px 0 4px 14px;margin:0 0 12px;font-size:14.5px;color:#fff;line-height:1.45}
.q small{display:block;font-size:12.5px;color:var(--ink-2);margin-top:3px}
"""

NEWC = {'en': {'k1': 'AI ANSWERS AND CLICKS, 2025–2026', 't1': 'Clicks from Google to websites drop where AI answers take over', 's1': 'Field experiment with 1,100 U.S. adults, March 2026, and Pew Research Center data.', 'g1': 'Clicks to websites compared with ordinary Google, 2026 experiment', 'd': ['AI Overviews and AI Mode hidden', 'ordinary Google', 'every search sent to AI Mode'], 'pp': 'pp', 'g2': 'U.S. adults who often see AI summaries in search', 'y': ['August 2025', 'August 2026'], 'g3': 'Clicks on a search result, March 2025', 'c3': ['without AI summary', 'with AI summary'], 'u3': 'of visits', 'src': 'Sources: Wang et al., «AI in Search Reduces Publisher Referrals Without Improving User Experience», arXiv, 18 Aug 2026 (preprint); Pew Research Center, 7 Dec 2026 and 22 Jul 2025.'}, 'pl': {'k1': 'ODPOWIEDZI AI A KLIKNIĘCIA, 2025–2026', 't1': 'Kliknięcia z Google do stron spadają tam, gdzie odpowiada AI', 's1': 'Eksperyment terenowy z udziałem 1100 dorosłych w USA, marzec 2026, oraz dane Pew Research Center.', 'g1': 'Przejścia na strony w porównaniu ze zwykłym Google, eksperyment 2026', 'd': ['AI Overviews i AI Mode ukryte', 'zwykłe Google', 'każde wyszukiwanie w AI Mode'], 'pp': 'p.p.', 'g2': 'Dorośli w USA, którzy często widzą podsumowania AI', 'y': ['sierpień 2025', 'sierpień 2026'], 'g3': 'Kliknięcia w wynik wyszukiwania, marzec 2025', 'c3': ['bez podsumowania AI', 'z podsumowaniem AI'], 'u3': 'wizyt', 'src': 'Źródła: Wang i in., „AI in Search Reduces Publisher Referrals Without Improving User Experience”, arXiv, 18.08.2026 (preprint); Pew Research Center, 7.12.2026 i 22.07.2025.'}, 'ru': {'k1': 'ОТВЕТЫ ИИ И КЛИКИ, 2025–2026', 't1': 'Клики из Google на сайты падают там, где отвечает ИИ', 's1': 'Полевой эксперимент с 1100 взрослыми в США, март 2026, и данные Pew Research Center.', 'g1': 'Переходы на сайты по сравнению с обычным Google, эксперимент 2026', 'd': ['AI Overviews и AI Mode скрыты', 'обычный Google', 'все запросы в AI Mode'], 'pp': 'п.п.', 'g2': 'Взрослые в США, которые часто видят ИИ-сводки', 'y': ['август 2025', 'август 2026'], 'g3': 'Клики по результату поиска, март 2025', 'c3': ['без ИИ-сводки', 'с ИИ-сводкой'], 'u3': 'визитов', 'src': 'Источники: Wang и др., «AI in Search Reduces Publisher Referrals Without Improving User Experience», arXiv, 18.08.2026 (препринт); Pew Research Center, 07.12.2026 и 22.07.2025.'}}

T = {
 "en": dict(
  k1="AI SUMMARIES AND CLICKS", t1="With an AI summary, people click a result about half as often",
  s1="Pew Research Center, browsing data of 900 U.S. adults, March 2025.",
  g=[("Clicks on a search result", ["without AI summary", "with AI summary"]),
     ("Clicks on a link inside the AI summary", ["pages with AI summary"]),
     ("Browsing session ended after the page", ["without AI summary", "with AI summary"]),
     ("Searches that show an AI summary", ["1–2 word searches", "10+ word searches"])],
  unit="of visits", unit2="of searches",
  src="Source: Pew Research Center, «Google users are less likely to click on links when an AI summary appears in the results», 22 July 2025.",
  k2="OPENAI IS HIRING FOR SEO", t2="The company behind ChatGPT hires for SEO and AEO in one role",
  s2="Job posting on openai.com/careers, screenshot from 23 December 2026.",
  role="Growth Marketing Manager, B2B SEO & AEO",
  quotes=[("“deep expertise in search engine optimization (SEO)”", "About the role"),
          ("“Own the technical SEO roadmap … crawlability, indexing, rendering, site architecture, internal linking, structured data”", "In this role, you will"),
          ("“Develop and test AEO approaches …”", "In this role, you will"),
          ("“10+ years in SEO or growth marketing”", "You might thrive in this role if you have")],
  src2="Source: openai.com/careers/growth-marketing-manager-b2b-seo-and-aeo-san-francisco"),
 "pl": dict(
  k1="PODSUMOWANIA AI A KLIKNIĘCIA", t1="Przy podsumowaniu AI ludzie klikają wynik mniej więcej o połowę rzadziej",
  s1="Pew Research Center, dane o przeglądaniu 900 dorosłych w USA, marzec 2025.",
  g=[("Kliknięcia w wynik wyszukiwania", ["bez podsumowania AI", "z podsumowaniem AI"]),
     ("Kliknięcia w link w podsumowaniu AI", ["strony z podsumowaniem AI"]),
     ("Sesja zakończona po tej stronie", ["bez podsumowania AI", "z podsumowaniem AI"]),
     ("Wyszukiwania z podsumowaniem AI", ["zapytania z 1–2 słów", "zapytania z 10+ słów"])],
  unit="wizyt", unit2="wyszukiwań",
  src="Źródło: Pew Research Center, „Google users are less likely to click on links when an AI summary appears in the results”, 22 lipca 2025.",
  k2="OPENAI ZATRUDNIA DO SEO", t2="Firma, która stworzyła ChatGPT, zatrudnia do SEO i AEO na jednym stanowisku",
  s2="Oferta pracy na openai.com/careers, zrzut ekranu z 23 grudnia 2026. Cytaty w oryginale.",
  role="Growth Marketing Manager, B2B SEO & AEO",
  quotes=[("“deep expertise in search engine optimization (SEO)”", "głęboka wiedza z SEO"),
          ("“Own the technical SEO roadmap … crawlability, indexing, rendering, site architecture, internal linking, structured data”", "odpowiedzialność za plan SEO technicznego"),
          ("“Develop and test AEO approaches …”", "rozwijanie i testowanie podejść AEO"),
          ("“10+ years in SEO or growth marketing”", "ponad 10 lat w SEO lub growth marketingu")],
  src2="Źródło: openai.com/careers/growth-marketing-manager-b2b-seo-and-aeo-san-francisco"),
 "ru": dict(
  k1="ИИ-СВОДКИ И КЛИКИ", t1="При ИИ-сводке по результату кликают примерно вдвое реже",
  s1="Pew Research Center, данные о действиях в браузере 900 взрослых в США, март 2025.",
  g=[("Клики по результату поиска", ["без ИИ-сводки", "с ИИ-сводкой"]),
     ("Клики по ссылке внутри ИИ-сводки", ["страницы с ИИ-сводкой"]),
     ("Сессия закончилась после этой страницы", ["без ИИ-сводки", "с ИИ-сводкой"]),
     ("Поиски, в которых есть ИИ-сводка", ["запросы из 1–2 слов", "запросы из 10+ слов"])],
  unit="визитов", unit2="поисков",
  src="Источник: Pew Research Center, «Google users are less likely to click on links when an AI summary appears in the results», 22 июля 2025.",
  k2="OPENAI НАНИМАЕТ НА SEO", t2="Компания, создавшая ChatGPT, нанимает на SEO и AEO в одну роль",
  s2="Вакансия на openai.com/careers, скриншот от 23 декабря 2026. Цитаты в оригинале.",
  role="Growth Marketing Manager, B2B SEO & AEO",
  quotes=[("“deep expertise in search engine optimization (SEO)”", "глубокая экспертиза в SEO"),
          ("“Own the technical SEO roadmap … crawlability, indexing, rendering, site architecture, internal linking, structured data”", "ответственность за план технического SEO"),
          ("“Develop and test AEO approaches …”", "разработка и проверка подходов AEO"),
          ("“10+ years in SEO or growth marketing”", "более 10 лет в SEO или growth-маркетинге")],
  src2="Источник: openai.com/careers/growth-marketing-manager-b2b-seo-and-aeo-san-francisco"),
}

def build(lang):
    L = T[lang]
    C = NEWC[lang]
    def dv(lab, v, hi):
        w = abs(v) * 9.5
        if v > 0: bar = f'<span style="left:190px;width:{w:.0f}px;background:var(--grey)"></span><em style="left:{198+w:.0f}px">+{str(v).replace(".", "," if lang!="en" else ".")} {C["pp"]}</em>'
        elif v < 0: bar = f'<span style="left:{190-w:.0f}px;width:{w:.0f}px;background:var(--acc)"></span><em style="left:198px">−{str(-v).replace(".", "," if lang!="en" else ".")} {C["pp"]}</em>'
        else: bar = f'<em style="left:198px">0</em>'
        return f'<div class="dv{" hi" if hi else ""}"><div class="lab">{lab}</div><div class="trk"><i class="ax"></i>{bar}</div></div>'
    g1 = "".join(dv(l, v, h) for l, v, h in zip(C["d"], [8.8, 0, -18.8], [False, False, True]))
    def row(lab, v, unit, hi):
        return f'<div class="r{" hi" if hi else ""}"><div class="lab">{lab}</div><div class="b"><span style="width:{max(4, v/60*300):.0f}px;background:{"var(--acc)" if hi else "var(--grey)"}"></span><em>{v}%{(" " + unit) if unit else ""}</em></div></div>'
    g2 = "".join(row(l, v, "", h) for l, v, h in zip(C["y"], [45, 59], [False, True]))
    g3 = "".join(row(l, v, C["u3"], h) for l, v, h in zip(C["c3"], [15, 8], [False, True]))
    grps = f'<div class="grp"><h3>{C["g1"]}</h3>{g1}</div><div class="grp"><h3>{C["g2"]}</h3>{g2}</div><div class="grp"><h3>{C["g3"]}</h3>{g3}</div>'
    f1 = f'<div class="fig" id="clicks"><p class="kicker">{C["k1"]}</p><h2>{C["t1"]}</h2><p class="sub">{C["s1"]}</p>{grps}<p class="note">{C["src"]}</p></div>'
    qs = "".join(f'<div class="q">{q}<small>{c}</small></div>' for q, c in L["quotes"])
    f2 = (f'<div class="fig" id="openai"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p>'
          f'<div class="card"><img class="shot" src="{SHOT}">{qs}</div><p class="note">{L["src2"]}</p></div>')
    html = f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}</body></html>'
    p = OUT / f"seo-worth-figures-{lang}.html"; p.write_text(html, encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
/* Text-free cover: an AI answer panel (orange outline) resting on a foundation of stacked
   search-result blocks; thin lines rise from the blocks into the panel. GEO stands on SEO. */
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 8% 110%, rgba(245,160,92,.15), transparent 60%),
            radial-gradient(1100px 640px at 92% -14%, rgba(57,135,229,.15), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}
svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div><svg viewBox="0 0 1672 941" id="g"></svg></div>
<script>
let rnd=(()=>{let x=53;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;
document.getElementById('s').innerHTML=h;
const s=[],L=[];const cx=836;
// foundation: three rows of result blocks
const bw=170,bh=64,g=16;
const rows=[[6,610],[5,690],[4,770]];
const tops=[];
rows.forEach(([n,y],ri)=>{const W=n*bw+(n-1)*g,x0=cx-W/2;
  for(let i=0;i<n;i++){const x=x0+i*(bw+g);
    s.push(`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="rgba(255,255,255,${(0.045+ri*0.01).toFixed(3)})" stroke="rgba(255,255,255,.14)"/>`);
    s.push(`<rect x="${x+18}" y="${y+18}" width="${90+rnd()*50}" height="9" rx="4.5" fill="rgba(57,135,229,.55)"/>`);
    s.push(`<rect x="${x+18}" y="${y+36}" width="${60+rnd()*70}" height="7" rx="3.5" fill="rgba(255,255,255,.16)"/>`);
    if(ri===0)tops.push(x+bw/2);}
});
// AI panel
const pw=760,ph=380,px=cx-pw/2,py=170;
tops.forEach((x,i)=>{const tx=px+120+i*((pw-240)/(tops.length-1));
  L.push(`<path d="M ${x} 610 C ${x} 580, ${tx} ${py+ph+40}, ${tx} ${py+ph}" fill="none" stroke="rgba(245,160,92,${0.25+(i%3)*0.15})" stroke-width="2.5"/>`);});
s.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="28" fill="rgba(245,160,92,.06)" stroke="#f5a05c" stroke-width="2.5"/>`);
s.push(`<circle cx="${px+52}" cy="${py+56}" r="16" fill="rgba(245,160,92,.25)" stroke="#f5a05c" stroke-width="2"/>`);
s.push(`<rect x="${px+82}" y="${py+50}" width="220" height="12" rx="6" fill="rgba(255,255,255,.3)"/>`);
[0.9,0.82,0.94,0.6].forEach((w,i)=>s.push(`<rect x="${px+40}" y="${py+110+i*34}" width="${(pw-80)*w}" height="10" rx="5" fill="rgba(255,255,255,.16)"/>`));
[0,1,2].forEach(i=>{const x=px+40+i*230;s.push(`<rect x="${x}" y="${py+262}" width="210" height="72" rx="12" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.16)"/>`);
  s.push(`<rect x="${x+16}" y="${py+282}" width="120" height="9" rx="4.5" fill="rgba(57,135,229,.6)"/>`);s.push(`<rect x="${x+16}" y="${py+302}" width="90" height="7" rx="3.5" fill="rgba(255,255,255,.18)"/>`);});
document.getElementById('g').innerHTML=L.join('')+s.join('');
</script></body></html>"""

async def main():
    (OUT / "seo-worth-cover.html").write_text(COVER, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1200})
        for lang in T:
            await pg.goto(build(lang).resolve().as_uri())
            await pg.wait_for_timeout(300)
            await pg.locator("#clicks").screenshot(path=str(OUT / f"fig-seo-worth-clicks-{lang}.png"))
            await pg.locator("#openai").screenshot(path=str(OUT / f"fig-seo-worth-openai-{lang}.png"))
        cp = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await cp.goto((OUT / "seo-worth-cover.html").resolve().as_uri())
        await cp.wait_for_timeout(300)
        await cp.locator(".cover").screenshot(path=str(OUT / "cover-seo-worth-it.png"))
        await b.close()

asyncio.run(main())
