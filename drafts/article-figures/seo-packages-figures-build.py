# Figures for the article «SEO packages for small business» (EN/PL/RU), second of the
# «what is included in SEO» series. Same style as seo-included-figures-build.py.
#   fig-seo-packages-lines-{lang}.png   — package lines that count effort vs lines that name results
#   fig-seo-packages-choice-{lang}.png  — which package fits: three situations, three packages
#   cover-seo-packages.png              — text-free: three package cards; two are long lists of
#                                         identical units, the orange one is short with clear rows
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
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.col{border:1px solid var(--grey);border-radius:12px;padding:15px 16px;background:rgba(255,255,255,.03)}
.col.good{border-color:var(--acc);background:rgba(245,160,92,.07)}
.col h3{margin:0 0 12px;font-size:15px;color:#fff;font-weight:600}
.col.good h3{color:#ffc796}
.row{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid rgba(255,255,255,.08);font-size:13.5px;color:var(--ink-2);line-height:1.38}
.row:first-of-type{border-top:0}
.row i{font-style:normal;font-family:var(--mono);font-size:12px;min-width:18px;color:var(--muted)}
.col.good .row i{color:var(--acc)}
.flow{display:flex;flex-direction:column;gap:12px}
.fl{display:grid;grid-template-columns:1fr 26px 1fr;align-items:center;gap:8px}
.q{border:1px solid var(--grey);border-radius:11px;padding:12px 14px;background:rgba(255,255,255,.03);font-size:13.5px;color:var(--ink-2);line-height:1.4;min-height:72px;display:flex;align-items:center}
.a{border:1px solid var(--grey);border-radius:11px;padding:12px 14px;background:rgba(255,255,255,.03);min-height:72px}
.a b{display:block;color:#fff;font-size:14.5px;margin-bottom:4px}
.a span{font-family:var(--mono);font-size:12px;color:#ffc796}
.fl.hi .a{border-color:var(--acc);background:rgba(245,160,92,.07)}
.arr{color:var(--muted);text-align:center;font-size:18px}
"""

T = {
 "en": dict(
  k1="READING AN SEO PACKAGE", t1="Package lines that count effort vs lines that name results",
  s1="The left column is easy to sell and hard to check. The right column is what a small business pays for.",
  bad_h="Counts effort", good_h="Names a result you can check",
  bad=["25 keywords tracked","10 backlinks a month","4 blog posts a month","10 hours a month","Monthly ranking report"],
  good=["A page for each service and place, mapped to a search","Mentions and links earned, with a list you can open","Each post answers a customer question and supports a service page","A change log: what changed on the site and why","Enquiries from search, by page"],
  src="Buying links for ranking purposes is link spam under Google's spam policies.",
  k2="WHICH PACKAGE FITS", t2="Three situations, three kinds of SEO package",
  s2="Most small businesses start with an audit. Prices are the author's starting prices.",
  flow=[("One city, a working site, moderate competition","One-off package","250–700 €",True),
        ("Several services or places, or a weak site","Monthly SEO","from 800 € / month · 3–6 months",False),
        ("Crowded niche or several countries","Monthly SEO, competitive markets","from 1,300 € / month · 6 months",False)],
  src2="Not sure which one? An SEO audit from 250 € answers it in writing."),
 "pl": dict(
  k1="JAK CZYTAĆ PAKIET SEO", t1="Pozycje liczące wysiłek i pozycje nazywające wynik",
  s1="Lewą kolumnę łatwo sprzedać i trudno sprawdzić. Za prawą płaci mała firma.",
  bad_h="Liczy wysiłek", good_h="Nazywa wynik, który sprawdzisz",
  bad=["25 fraz w raporcie","10 linków miesięcznie z zaplecza","4 artykuły miesięcznie","10 godzin miesięcznie","Raport pozycji co miesiąc"],
  good=["Podstrona dla każdej usługi i miejscowości, przypisana do zapytania","Zdobyte wzmianki i linki, z listą do otwarcia","Każdy artykuł odpowiada na pytanie klienta i wspiera usługę","Lista zmian: co zmieniono na stronie i dlaczego","Zapytania z wyszukiwarki według podstron"],
  src="Kupowanie linków w celu poprawy pozycji to spam linkowy według zasad Google.",
  k2="KTÓRY PAKIET PASUJE", t2="Trzy sytuacje, trzy rodzaje pakietu SEO",
  s2="Większość małych firm zaczyna od audytu. Ceny to ceny startowe autora.",
  flow=[("Jedno miasto, działająca strona, umiarkowana konkurencja","Pakiet jednorazowy","1000–3000 zł",True),
        ("Kilka usług lub miejscowości albo słaba strona","Stałe pozycjonowanie","od 3500 zł / mies. · 3–6 mies.",False),
        ("Konkurencyjna branża lub kilka krajów","Pozycjonowanie w branży konkurencyjnej","od 5500 zł / mies. · 6 mies.",False)],
  src2="Nie wiesz, który wybrać? Audyt SEO od 1000 zł odpowiada na to na piśmie."),
 "ru": dict(
  k1="КАК ЧИТАТЬ SEO-ПАКЕТ", t1="Пункты, которые считают усилия, и пункты с результатом",
  s1="Левую колонку легко продать и трудно проверить. За правую платит малый бизнес.",
  bad_h="Считает усилия", good_h="Называет результат, который можно проверить",
  bad=["25 запросов в отчёте","10 ссылок в месяц","4 статьи в месяц","10 часов в месяц","Ежемесячный отчёт по позициям"],
  good=["Страница под каждую услугу и город, привязанная к запросу","Полученные упоминания и ссылки, со списком","Каждая статья отвечает на вопрос клиента и поддерживает услугу","Список изменений: что изменили на сайте и зачем","Заявки из поиска по страницам"],
  src="Покупка ссылок для влияния на позиции — ссылочный спам по правилам Google.",
  k2="КАКОЙ ПАКЕТ ПОДХОДИТ", t2="Три ситуации, три вида SEO-пакета",
  s2="Большинство небольших компаний начинают с аудита. Цены — стартовые цены автора.",
  flow=[("Один город, работающий сайт, умеренная конкуренция","Разовый пакет","250–700 €",True),
        ("Несколько услуг или городов либо слабый сайт","Ежемесячное продвижение","от 800 € / мес. · 3–6 мес.",False),
        ("Высокая конкуренция или несколько стран","Продвижение в конкурентной нише","от 1300 € / мес. · 6 мес.",False)],
  src2="Не знаете, какой выбрать? SEO-аудит от 250 € ответит на это письменно."),
}

def build(lang):
    L = T[lang]
    bad = "".join(f'<div class="row"><i>✕</i>{x}</div>' for x in L["bad"])
    good = "".join(f'<div class="row"><i>✓</i>{x}</div>' for x in L["good"])
    f1 = (f'<div class="fig" id="lines"><p class="kicker">{L["k1"]}</p><h2>{L["t1"]}</h2><p class="sub">{L["s1"]}</p>'
          f'<div class="two"><div class="col"><h3>{L["bad_h"]}</h3>{bad}</div><div class="col good"><h3>{L["good_h"]}</h3>{good}</div></div>'
          f'<p class="note">{L["src"]}</p></div>')
    fl = "".join(f'<div class="fl{" hi" if hi else ""}"><div class="q">{q}</div><div class="arr">→</div><div class="a"><b>{a}</b><span>{p}</span></div></div>' for q, a, p, hi in L["flow"])
    f2 = f'<div class="fig" id="choice"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p><div class="flow">{fl}</div><p class="note">{L["src2"]}</p></div>'
    html = f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}</body></html>'
    p = OUT / f"seo-packages-figures-{lang}.html"; p.write_text(html, encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
/* Text-free cover: three price-table cards side by side. The two grey ones are long
   columns of identical small units (counts); the orange one in the middle is shorter,
   with a few clear rows, each ending in a check mark. */
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 8% 110%, rgba(245,160,92,.15), transparent 60%),
            radial-gradient(1100px 640px at 92% -14%, rgba(57,135,229,.15), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}
svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div><svg viewBox="0 0 1672 941" id="g"></svg></div>
<script>
let rnd=(()=>{let x=37;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;
document.getElementById('s').innerHTML=h;
const s=[];const cw=380,gap=60,x0=(1672-3*cw-2*gap)/2,ty0=150,hgt=640;
[0,1,2].forEach(i=>{const x=x0+i*(cw+gap);const on=i===1;
  const y=on?ty0-20:ty0, hh=on?hgt+40:hgt;
  s.push(`<rect x="${x}" y="${y}" width="${cw}" height="${hh}" rx="26" fill="${on?'rgba(245,160,92,.08)':'rgba(255,255,255,.03)'}" stroke="${on?'#f5a05c':'rgba(255,255,255,.14)'}" stroke-width="${on?2.5:1.5}"/>`);
  s.push(`<rect x="${x+40}" y="${y+44}" width="${on?150:120}" height="12" rx="6" fill="${on?'#f5a05c':'rgba(255,255,255,.22)'}"/>`);
  s.push(`<rect x="${x+40}" y="${y+80}" width="${on?200:170}" height="30" rx="8" fill="${on?'rgba(245,160,92,.35)':'rgba(255,255,255,.10)'}"/>`);
  if(!on){ // long column of identical units
    for(let r=0;r<11;r++){const yy=y+150+r*40;
      for(let c=0;c<8;c++)s.push(`<rect x="${x+40+c*38}" y="${yy}" width="26" height="14" rx="4" fill="rgba(255,255,255,${(0.07+rnd()*0.06).toFixed(2)})"/>`);}
  } else {   // a few clear rows with checks
    for(let r=0;r<6;r++){const yy=y+160+r*78;
      s.push(`<circle cx="${x+56}" cy="${yy+10}" r="14" fill="rgba(245,160,92,.2)" stroke="#f5a05c" stroke-width="2"/>`);
      s.push(`<path d="M ${x+49} ${yy+10} l 5 6 l 10 -12" fill="none" stroke="#f5a05c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
      s.push(`<rect x="${x+86}" y="${yy+2}" width="${170+rnd()*80}" height="10" rx="5" fill="rgba(255,255,255,.32)"/>`);
      s.push(`<rect x="${x+86}" y="${yy+22}" width="${110+rnd()*70}" height="8" rx="4" fill="rgba(255,255,255,.14)"/>`);}
  }
});
document.getElementById('g').innerHTML=s.join('');
</script></body></html>"""

async def main():
    (OUT / "seo-packages-cover.html").write_text(COVER, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1200})
        for lang in T:
            await pg.goto(build(lang).resolve().as_uri())
            await pg.wait_for_timeout(300)
            await pg.locator("#lines").screenshot(path=str(OUT / f"fig-seo-packages-lines-{lang}.png"))
            await pg.locator("#choice").screenshot(path=str(OUT / f"fig-seo-packages-choice-{lang}.png"))
        cp = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await cp.goto((OUT / "seo-packages-cover.html").resolve().as_uri())
        await cp.wait_for_timeout(300)
        await cp.locator(".cover").screenshot(path=str(OUT / "cover-seo-packages.png"))
        await b.close()

asyncio.run(main())
