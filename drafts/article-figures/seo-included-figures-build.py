# Figures for the article «What is included in SEO services» (EN/PL/RU), first of the
# «what is included in SEO» series. Same style as products-ai-figures-build.py.
#   fig-seo-included-parts-{lang}.png  — the six parts of a monthly SEO service
#   fig-seo-included-cycle-{lang}.png  — the monthly SEO cycle
#   cover-what-is-included-in-seo.png  — text-free: a month calendar filling with work blocks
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
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.card{border:1px solid var(--grey);border-radius:12px;padding:14px 16px 15px;background:rgba(255,255,255,.03)}
.card.hi{border-color:var(--acc);background:rgba(245,160,92,.07)}
.card .n{font-family:var(--mono);font-size:12px;color:var(--acc);letter-spacing:.08em}
.card b{display:block;color:#fff;font-size:15.5px;margin:5px 0 5px;line-height:1.28}
.card span{display:block;font-size:13px;color:var(--ink-2);line-height:1.42}
.card em{display:block;font-style:normal;font-family:var(--mono);font-size:11.5px;color:var(--muted);margin-top:8px}
.cyc{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;position:relative}
.step{border:1px solid var(--grey);border-radius:12px;padding:13px 12px;background:rgba(255,255,255,.03);min-height:150px;position:relative}
.step .n{width:26px;height:26px;border-radius:50%;background:var(--acc);color:#111;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center}
.step b{display:block;color:#fff;font-size:14px;margin:10px 0 5px;line-height:1.28}
.step span{display:block;font-size:12.5px;color:var(--ink-2);line-height:1.4}
.step:not(:last-child):after{content:"→";position:absolute;right:-11px;top:14px;color:var(--muted);font-size:16px}
.loop{margin-top:14px;border:1px dashed var(--grey);border-radius:10px;padding:10px 14px;font-size:13px;color:var(--ink-2);display:flex;align-items:center;gap:10px}
.loop i{font-style:normal;color:var(--acc);font-size:18px}
"""

T = {
 "en": dict(
  k1="SEO DELIVERABLES", t1="Six parts of a monthly SEO service",
  s1="What you pay for each month, and what each part should leave behind.",
  parts=[("Technical SEO","Indexing, redirects, speed, structured data, sitemap","→ change log"),
         ("Keywords and structure","Which search belongs to which page","→ page map"),
         ("Pages and content","New and improved pages, answers to buyers' questions","→ list of published pages"),
         ("Local SEO and authority","Business Profile, reviews, earned mentions and links","→ list of links, none bought"),
         ("AI search visibility (GEO, AEO)","Facts ChatGPT, Perplexity and Gemini can quote","→ dated AI answers check"),
         ("Measurement and reporting","Enquiries from search by page, then traffic","→ report in enquiries")],
  src="Based on Google's «Do you need an SEO?» guide and the author's monthly SEO plans.",
  k2="THE MONTHLY SEO CYCLE", t2="Each month starts from the results of the previous one",
  s2="The first one or two months lean towards steps 1 and 2; later months towards 3 and 4.",
  steps=[("Check","Site health, rankings, AI answers"),("Fix","What blocks crawling and indexing"),
         ("Publish","New or improved pages for target searches"),("Earn","Mentions, reviews, links"),
         ("Measure","Enquiries by page, then traffic")],
  loop="The report sets the priorities for next month.", src2="Minimum term for monthly SEO: 3–6 months, 6 in competitive industries."),
 "pl": dict(
  k1="ZAKRES USŁUGI SEO", t1="Sześć części miesięcznego pozycjonowania",
  s1="Za co płacisz co miesiąc i co każda część powinna po sobie zostawić.",
  parts=[("SEO techniczne","Indeksowanie, przekierowania, szybkość, dane strukturalne, mapa witryny","→ lista zmian"),
         ("Frazy i struktura","Które zapytanie należy do której podstrony","→ mapa podstron"),
         ("Podstrony i treści","Nowe i poprawione podstrony, odpowiedzi na pytania klientów","→ lista opublikowanych podstron"),
         ("SEO lokalne i autorytet","Wizytówka Google, opinie, zdobyte wzmianki i linki","→ lista linków, nic kupionego"),
         ("Widoczność w AI (GEO, AEO)","Fakty, które ChatGPT, Perplexity i Gemini mogą zacytować","→ datowane sprawdzenie odpowiedzi AI"),
         ("Pomiar i raporty","Zapytania z wyszukiwarki według podstron, potem ruch","→ raport w zapytaniach")],
  src="Na podstawie poradnika Google „Czy potrzebujesz specjalisty ds. SEO?” i miesięcznych planów autora.",
  k2="MIESIĘCZNY CYKL POZYCJONOWANIA", t2="Każdy miesiąc zaczyna się od wyników poprzedniego",
  s2="Pierwszy miesiąc lub dwa to głównie kroki 1 i 2, kolejne to głównie 3 i 4.",
  steps=[("Sprawdź","Stan strony, pozycje, odpowiedzi AI"),("Popraw","To, co blokuje roboty i indeksowanie"),
         ("Opublikuj","Nowe lub poprawione podstrony pod zapytania"),("Zdobądź","Wzmianki, opinie, linki"),
         ("Zmierz","Zapytania według podstron, potem ruch")],
  loop="Raport wyznacza priorytety na kolejny miesiąc.", src2="Minimalny okres stałego pozycjonowania: 3–6 miesięcy, w konkurencyjnych branżach 6."),
 "ru": dict(
  k1="СОСТАВ SEO-УСЛУГИ", t1="Шесть частей ежемесячного SEO-продвижения",
  s1="За что вы платите каждый месяц и что должна оставлять после себя каждая часть.",
  parts=[("Техническое SEO","Индексация, переадресации, скорость, микроразметка, карта сайта","→ список изменений"),
         ("Запросы и структура","Какой запрос относится к какой странице","→ карта страниц"),
         ("Страницы и тексты","Новые и улучшенные страницы, ответы на вопросы клиентов","→ список опубликованных страниц"),
         ("Локальное SEO и авторитет","Карточка в Google, отзывы, полученные упоминания и ссылки","→ список ссылок, ничего купленного"),
         ("Видимость в нейросетях (GEO, AEO)","Факты, которые ChatGPT, Perplexity и Gemini могут процитировать","→ датированная проверка ответов"),
         ("Измерение и отчёт","Заявки из поиска по страницам, затем трафик","→ отчёт в заявках")],
  src="По руководству Google «Нужен ли вам специалист по SEO?» и ежемесячным планам автора.",
  k2="ЕЖЕМЕСЯЧНЫЙ ЦИКЛ ПРОДВИЖЕНИЯ", t2="Каждый месяц начинается с результатов предыдущего",
  s2="Первый месяц-два — в основном шаги 1 и 2, дальше — в основном 3 и 4.",
  steps=[("Проверить","Состояние сайта, позиции, ответы нейросетей"),("Исправить","То, что мешает роботам и индексации"),
         ("Опубликовать","Новые или улучшенные страницы под запросы"),("Получить","Упоминания, отзывы, ссылки"),
         ("Измерить","Заявки по страницам, затем трафик")],
  loop="Отчёт задаёт приоритеты на следующий месяц.", src2="Минимальный срок ежемесячного продвижения: 3–6 месяцев, в конкурентных нишах 6."),
}

def build(lang):
    L = T[lang]
    cards = "".join(f'<div class="card{" hi" if i == 4 else ""}"><div class="n">0{i+1}</div><b>{t}</b><span>{d}</span><em>{o}</em></div>'
                    for i, (t, d, o) in enumerate(L["parts"]))
    f1 = f'<div class="fig" id="parts"><p class="kicker">{L["k1"]}</p><h2>{L["t1"]}</h2><p class="sub">{L["s1"]}</p><div class="grid">{cards}</div><p class="note">{L["src"]}</p></div>'
    steps = "".join(f'<div class="step"><div class="n">{i+1}</div><b>{t}</b><span>{d}</span></div>' for i, (t, d) in enumerate(L["steps"]))
    f2 = (f'<div class="fig" id="cycle"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p>'
          f'<div class="cyc">{steps}</div><div class="loop"><i>↺</i>{L["loop"]}</div><p class="note">{L["src2"]}</p></div>')
    html = f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}</body></html>'
    p = OUT / f"seo-included-figures-{lang}.html"; p.write_text(html, encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
/* Text-free cover. Left: a month calendar whose days are filled with small work blocks;
   each week ends with one orange block (the result that week left behind). Right: a
   report panel with a bar chart whose bars grow week by week; orange lines run from
   each week's orange block into the report panel. */
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 8% 110%, rgba(245,160,92,.15), transparent 60%),
            radial-gradient(1100px 640px at 92% -14%, rgba(57,135,229,.15), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}
svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div><svg viewBox="0 0 1672 941" id="g"></svg></div>
<script>
let rnd=(()=>{let x=23;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;
document.getElementById('s').innerHTML=h;
const s=[];const L=[],T=[];
const cols=5,rows=4,cw=104,ch=96,gx=12,gy=14;const W=cols*cw+(cols-1)*gx,H=rows*ch+(rows-1)*gy;
const x0=150,y0=(941-H)/2+20;
s.push(`<rect x="${x0-26}" y="${y0-78}" width="${W+52}" height="${H+104}" rx="26" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.14)" stroke-width="1.5"/>`);
for(let c=0;c<cols;c++)s.push(`<rect x="${x0+c*(cw+gx)+30}" y="${y0-44}" width="44" height="8" rx="4" fill="rgba(255,255,255,.18)"/>`);
const tones=['rgba(255,255,255,.10)','rgba(255,255,255,.14)','rgba(255,255,255,.07)'];
const px=1010,py=y0-78,pw=520,ph=H+104;               // report panel
const bx0=px+60,bw=70,bgap=46,base=py+ph-70,hs=[70,120,185,265];
const ends=[];
for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const x=x0+c*(cw+gx),y=y0+r*(ch+gy);
  s.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="rgba(255,255,255,.025)" stroke="rgba(255,255,255,.10)"/>`);
  if(c===cols-1){s.push(`<rect x="${x+14}" y="${y+ch/2-8}" width="${cw-28}" height="16" rx="8" fill="#f5a05c"/>`);ends.push([x+cw-14,y+ch/2]);continue;}
  const n=1+Math.floor(rnd()*3);for(let k=0;k<n;k++){const w=30+rnd()*50;
    s.push(`<rect x="${x+14}" y="${y+16+k*22}" width="${w}" height="12" rx="6" fill="${tones[Math.floor(rnd()*3)]}"/>`);}
}
// connectors: each week's orange block runs into one port on the report panel
const portY=py+ph/2+20;
ends.forEach(([x,y],i)=>{const ty=portY-24+i*16;
  L.push(`<path d="M ${x} ${y} C ${x+200} ${y}, ${px-200} ${ty}, ${px} ${ty}" fill="none" stroke="rgba(245,160,92,${0.35+i*0.18})" stroke-width="${i===3?4:2.5}" stroke-linecap="round"/>`);});
s.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.16)" stroke-width="1.5"/>`);
s.push(`<rect x="${px+40}" y="${py+40}" width="180" height="9" rx="4.5" fill="rgba(255,255,255,.22)"/>`);
s.push(`<rect x="${px+40}" y="${py+62}" width="120" height="7" rx="3.5" fill="rgba(255,255,255,.12)"/>`);
s.push(`<line x1="${px+40}" y1="${base}" x2="${px+pw-40}" y2="${base}" stroke="rgba(255,255,255,.18)" stroke-width="1.5"/>`);
hs.forEach((hh,i)=>{const x=bx0+i*(bw+bgap);
  s.push(`<rect x="${x}" y="${base-hh}" width="${bw}" height="${hh}" rx="10" fill="${i===hs.length-1?'#f5a05c':'rgba(245,160,92,'+(0.25+i*0.15)+')'}"/>`);
  s.push(`<rect x="${x+14}" y="${base+18}" width="${bw-28}" height="7" rx="3.5" fill="rgba(255,255,255,.16)"/>`);});
s.push(`<circle cx="${px}" cy="${portY}" r="9" fill="#0a0a0b" stroke="rgba(255,255,255,.4)" stroke-width="3"/>`);
document.getElementById('g').innerHTML=L.join('')+s.join('');
</script></body></html>"""

async def main():
    (OUT / "seo-included-cover.html").write_text(COVER, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1200})
        for lang in T:
            await pg.goto(build(lang).resolve().as_uri())
            await pg.wait_for_timeout(300)
            await pg.locator("#parts").screenshot(path=str(OUT / f"fig-seo-included-parts-{lang}.png"))
            await pg.locator("#cycle").screenshot(path=str(OUT / f"fig-seo-included-cycle-{lang}.png"))
        cp = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await cp.goto((OUT / "seo-included-cover.html").resolve().as_uri())
        await cp.wait_for_timeout(300)
        await cp.locator(".cover").screenshot(path=str(OUT / "cover-what-is-included-in-seo.png"))
        await b.close()

asyncio.run(main())
