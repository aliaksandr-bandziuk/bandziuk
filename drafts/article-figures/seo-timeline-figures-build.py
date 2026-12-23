# Figures for the article «Monthly SEO services: month 1, 3, 6 and 12» (EN/PL/RU), third
# of the «what is included in SEO» series. Same style as seo-packages-figures-build.py.
#   fig-seo-timeline-signals-{lang}.png — the order in which SEO results appear
#   fig-seo-timeline-months-{lang}.png  — month 1 → 12 with the work in each period
#   cover-seo-timeline.png              — text-free: a framed 12-month Gantt chart; five
#                                         lanes start later and later, the last one orange
import pathlib, asyncio, sys
from playwright.async_api import async_playwright

OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
OUT.mkdir(parents=True, exist_ok=True)

CSS = """
:root{--surface:#111114;--ink:#fff;--ink-2:#c3c2b7;--muted:#898781;--acc:#f5a05c;--grey:rgba(255,255,255,.16);
--sans:"Inter",system-ui,"DejaVu Sans",sans-serif;--mono:"DejaVu Sans Mono",monospace;}
*{box-sizing:border-box}body{margin:0;background:#000;font-family:var(--sans)}
.fig{width:720px;background:var(--surface);padding:34px 36px 30px;margin:0 0 24px}
.kicker{font-family:var(--mono);font-size:12px;letter-spacing:.14em;color:var(--muted);margin:0 0 9px}
h2{font-size:24px;line-height:1.24;font-weight:600;color:var(--ink);margin:0 0 8px}
.sub{font-size:15px;line-height:1.45;color:var(--ink-2);margin:0 0 22px}
.note{font-size:13px;color:var(--muted);margin:20px 0 0;line-height:1.45}
.stairs{display:flex;flex-direction:column;gap:9px}
.st{display:grid;grid-template-columns:200px 1fr;gap:14px;align-items:center}
.st .lab{font-size:14px;color:var(--ink-2);text-align:right;line-height:1.25}
.st .lab b{display:block;color:#fff;font-size:14.5px}
.st .tr{position:relative;height:26px;background:rgba(255,255,255,.04);border-radius:7px}
.st .bar{position:absolute;top:0;bottom:0;border-radius:7px;background:rgba(245,160,92,.35)}
.st.last .bar{background:var(--acc)}
.axis{display:grid;grid-template-columns:200px 1fr;gap:14px;margin-top:8px}
.axis .ticks{position:relative;height:16px;font-family:var(--mono);font-size:11.5px;color:var(--muted)}
.axis .ticks span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.axis .ticks span:first-child{transform:none}
.axis .ticks span:last-child{transform:translateX(-100%)}
.per{display:grid;grid-template-columns:1.25fr 1.3fr 1.3fr 1.7fr;gap:10px}
.p{border:1px solid var(--grey);border-radius:12px;padding:13px 13px 14px;background:rgba(255,255,255,.03);min-height:210px}
.p.hi{border-color:var(--acc);background:rgba(245,160,92,.07)}
.p .m{font-family:var(--mono);font-size:12px;color:var(--acc);letter-spacing:.04em}
.p b{display:block;color:#fff;font-size:14px;margin:7px 0 8px;line-height:1.28}
.p ul{margin:0;padding-left:16px;font-size:12.5px;color:var(--ink-2);line-height:1.42}
.p li{margin:0 0 4px}
.scale{display:grid;grid-template-columns:repeat(12,1fr);margin-top:10px;font-family:var(--mono);font-size:11px;color:var(--muted);text-align:center}
"""

# lanes: label, sublabel, start month, end month (of 12)
T = {
 "en": dict(
  k1="THE ORDER OF SEO RESULTS", t1="Indexing comes first, enquiries come last",
  s1="When each signal usually appears for new pages on an existing site with moderate competition.",
  lanes=[("Crawled and indexed","days to weeks",0.3,12),("Impressions","Search Console",1,12),("Higher positions","new pages",2,12),("Clicks","from the first page",3,12),("Enquiries","calls, forms, bookings",3.5,12)],
  ticks=["start","3","6","9","12 months"],
  src="Crawling: Google «Ask Google to recrawl». Ranking time for new pages: the author's projects.",
  k2="MONTHLY SEO TIMELINE", t2="Month 1 to month 12: the work in each period",
  s2="The review at the end of the minimum term decides what the next months go into.",
  per=[("MONTH 1","Audit and baseline",["access and audit","baseline incl. AI answers","page map","first fixes"]),
       ("MONTHS 2–3","New pages and maps",["new and rewritten pages","Business Profile","first impressions"]),
       ("MONTHS 4–6","Rankings and enquiries",["pages reach page one","enquiries grow","review of the plan"]),
       ("MONTHS 7–12","Authority and expansion",["mentions and links earned","articles for buyers' questions","new services, places or languages","competitive searches move"])],
  src2="Minimum term for monthly SEO: 3–6 months, 6 in competitive industries."),
 "pl": dict(
  k1="KOLEJNOŚĆ EFEKTÓW POZYCJONOWANIA", t1="Najpierw indeksowanie, na końcu zapytania od klientów",
  s1="Kiedy zwykle pojawia się każdy sygnał dla nowych podstron na istniejącej stronie przy umiarkowanej konkurencji.",
  lanes=[("Zeskanowane i zaindeksowane","dni lub tygodnie",0.3,12),("Wyświetlenia","Search Console",1,12),("Wyższe pozycje","nowe podstrony",2,12),("Kliknięcia","z pierwszej strony",3,12),("Zapytania","telefony, formularze, rezerwacje",3.5,12)],
  ticks=["start","3","6","9","12 mies."],
  src="Skanowanie: Google, „Prośba o ponowne zindeksowanie”. Czas pozycjonowania nowych podstron: projekty autora.",
  k2="HARMONOGRAM STAŁEGO POZYCJONOWANIA", t2="Od 1. do 12. miesiąca: praca w każdym okresie",
  s2="Przegląd na końcu minimalnego okresu decyduje, na co pójdą kolejne miesiące.",
  per=[("1. MIESIĄC","Audyt i punkt wyjścia",["dostępy i audyt","punkt wyjścia z odpowiedziami AI","mapa podstron","pierwsze poprawki"]),
       ("2.–3. MIESIĄC","Nowe podstrony i mapy",["nowe i przepisane podstrony","wizytówka Google","pierwsze wyświetlenia"]),
       ("4.–6. MIESIĄC","Pozycje i zapytania",["podstrony na pierwszej stronie","rosną zapytania","przegląd planu"]),
       ("7.–12. MIESIĄC","Autorytet i rozszerzenie",["zdobyte wzmianki i linki","artykuły na pytania kupujących","nowe usługi, miejscowości lub języki","ruszają konkurencyjne frazy"])],
  src2="Minimalny okres stałego pozycjonowania: 3–6 miesięcy, w branżach konkurencyjnych 6."),
 "ru": dict(
  k1="ПОРЯДОК РЕЗУЛЬТАТОВ SEO", t1="Сначала индексация, заявки — последними",
  s1="Когда обычно появляется каждый сигнал для новых страниц на существующем сайте при умеренной конкуренции.",
  lanes=[("Просканированы и в индексе","дни или недели",0.3,12),("Показы","Search Console",1,12),("Рост позиций","новые страницы",2,12),("Клики","с первой страницы",3,12),("Заявки","звонки, формы, записи",3.5,12)],
  ticks=["старт","3","6","9","12 мес."],
  src="Сканирование: Google, «Повторное сканирование». Сроки выхода новых страниц: проекты автора.",
  k2="ПЛАН ЕЖЕМЕСЯЧНОГО ПРОДВИЖЕНИЯ", t2="С 1-го по 12-й месяц: работа в каждом периоде",
  s2="Разбор в конце минимального срока решает, на что пойдут следующие месяцы.",
  per=[("1-Й МЕСЯЦ","Аудит и исходные данные",["доступы и аудит","исходные данные с ответами ИИ","карта страниц","первые правки"]),
       ("2–3-Й МЕСЯЦ","Новые страницы и карты",["новые и переписанные страницы","карточка в Google","первые показы"]),
       ("4–6-Й МЕСЯЦ","Позиции и заявки",["страницы на первой странице","растут заявки","разбор плана"]),
       ("7–12-Й МЕСЯЦ","Авторитет и расширение",["полученные упоминания и ссылки","статьи на вопросы покупателей","новые услуги, города или языки","сдвиг конкурентных запросов"])],
  src2="Минимальный срок ежемесячного продвижения: 3–6 месяцев, в конкурентных нишах 6."),
}

def build(lang):
    L = T[lang]
    rows = "".join(
        f'<div class="st{" last" if i == len(L["lanes"]) - 1 else ""}"><div class="lab"><b>{a}</b>{b}</div>'
        f'<div class="tr"><div class="bar" style="left:{s/12*100:.1f}%;right:{(12-e)/12*100:.1f}%"></div></div></div>'
        for i, (a, b, s, e) in enumerate(L["lanes"]))
    ticks = "".join(f'<span style="left:{m/12*100:.2f}%">{t}</span>' for m, t in zip([0, 3, 6, 9, 12], L["ticks"]))
    f1 = (f'<div class="fig" id="signals"><p class="kicker">{L["k1"]}</p><h2>{L["t1"]}</h2><p class="sub">{L["s1"]}</p>'
          f'<div class="stairs">{rows}</div><div class="axis"><span></span><div class="ticks">{ticks}</div></div><p class="note">{L["src"]}</p></div>')
    per = "".join(f'<div class="p{" hi" if i == 2 else ""}"><div class="m">{m}</div><b>{t}</b><ul>{"".join(f"<li>{x}</li>" for x in xs)}</ul></div>'
                  for i, (m, t, xs) in enumerate(L["per"]))
    scale = "".join(f"<span>{i}</span>" for i in range(1, 13))
    f2 = (f'<div class="fig" id="months"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p>'
          f'<div class="per">{per}</div><p class="note">{L["src2"]}</p></div>')
    html = f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}</body></html>'
    p = OUT / f"seo-timeline-figures-{lang}.html"; p.write_text(html, encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
/* Text-free cover: a framed 12-month Gantt chart. Twelve column ticks along the top; five
   lanes start further right one after another (indexing, impressions, positions, clicks,
   enquiries); the last lane is orange. */
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 8% 110%, rgba(245,160,92,.15), transparent 60%),
            radial-gradient(1100px 640px at 92% -14%, rgba(57,135,229,.15), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}
svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div><svg viewBox="0 0 1672 941" id="g"></svg></div>
<script>
let rnd=(()=>{let x=41;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;
document.getElementById('s').innerHTML=h;
const s=[];const fx=170,fy=150,fw=1332,fh=640;const gx=fx+250,gw=fw-310,cw=gw/12;
s.push(`<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="28" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.14)" stroke-width="1.5"/>`);
for(let m=0;m<12;m++){const x=gx+m*cw;
  s.push(`<line x1="${x}" y1="${fy+90}" x2="${x}" y2="${fy+fh-50}" stroke="rgba(255,255,255,${m%3===0?0.10:0.05})" stroke-width="1"/>`);
  s.push(`<rect x="${x+cw/2-14}" y="${fy+48}" width="28" height="8" rx="4" fill="rgba(255,255,255,${m%3===0?0.25:0.12})"/>`);}
const starts=[0.3,1,2,3,3.5];const lh=58,lg=36,ly0=fy+120;
starts.forEach((st,i)=>{const y=ly0+i*(lh+lg);const last=i===starts.length-1;
  s.push(`<rect x="${fx+50}" y="${y+lh/2-6}" width="${120+rnd()*50}" height="12" rx="6" fill="rgba(255,255,255,.18)"/>`);
  s.push(`<rect x="${gx}" y="${y}" width="${gw}" height="${lh}" rx="12" fill="rgba(255,255,255,.035)"/>`);
  const x=gx+st*cw;s.push(`<rect x="${x}" y="${y}" width="${gx+gw-x}" height="${lh}" rx="12" fill="${last?'#f5a05c':'rgba(245,160,92,'+(0.14+i*0.07).toFixed(2)+')'}"/>`);
  if(i>0){const px=gx+starts[i-1]*cw, py=y-lg-lh/2+lh/2+lh/2;
    s.push(`<path d="M ${px+10} ${y-lg} L ${px+10} ${y+lh/2} L ${x} ${y+lh/2}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-dasharray="5 6"/>`);}
});
document.getElementById('g').innerHTML=s.join('');
</script></body></html>"""

async def main():
    (OUT / "seo-timeline-cover.html").write_text(COVER, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1200})
        for lang in T:
            await pg.goto(build(lang).resolve().as_uri())
            await pg.wait_for_timeout(300)
            await pg.locator("#signals").screenshot(path=str(OUT / f"fig-seo-timeline-signals-{lang}.png"))
            await pg.locator("#months").screenshot(path=str(OUT / f"fig-seo-timeline-months-{lang}.png"))
        cp = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await cp.goto((OUT / "seo-timeline-cover.html").resolve().as_uri())
        await cp.wait_for_timeout(300)
        await cp.locator(".cover").screenshot(path=str(OUT / "cover-seo-timeline.png"))
        await b.close()

asyncio.run(main())
