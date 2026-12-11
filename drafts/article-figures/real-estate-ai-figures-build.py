import pathlib, asyncio
from playwright.async_api import async_playwright

OUT = pathlib.Path("/home/claude/aiv")

BRANDS = [("dev-a",274,False),("brokerage",231,False),("agency",224,True),("agency-b",211,False),
          ("dev-c",208,False),("dev-d",157,False),("directory",155,False),("dev-e",143,False)]
TOPICS = [("commission",4,136,97,98),("new-build",8,358,66,110),("process",7,277,34,51),
          ("areas",7,238,11,20),("residency",3,126,6,8),("best",4,196,10,8)]
ASSIST = [("Gemini",263,65,61),("Perplexity",264,62,100),("Microsoft Copilot",264,45,45),
          ("Google AI Overviews",276,37,43),("ChatGPT",264,15,46)]
TOTAL = 1331

def ru_plural(n, one, few, many):
    if n % 10 == 1 and n % 100 != 11: return one
    if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14: return few
    return many

def pl_pyt(n):
    return "pytanie" if n == 1 else ("pytania" if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14 else "pytań")

T = {
 "en": dict(
  brand={"dev-a":"Large developer A","brokerage":"International luxury brokerage","agency":"The agency in this study",
         "agency-b":"Local agency B","dev-c":"Developer C","dev-d":"Developer D","directory":"Developer directory site","dev-e":"Developer E"},
  topic={"commission":"Zero buyer commission","new-build":"Where to buy a new build","process":"Developers, title deeds, process",
         "areas":"Areas and rental yields","residency":"Residency and relocation","best":"“Best agencies” lists"},
  k1="BRANDS NAMED IN AI ANSWERS", t1="The agency is named in 17% of AI answers, third of 1,321 brands",
  s1="Share of 1,331 answers from ChatGPT, Perplexity, Gemini, Google AI Overviews and Copilot that name each brand, top 8. Competitor names removed.",
  k2="QUESTION TYPES", t2="Commission questions name the agency in 71% of answers, “best agencies” lists in 5%",
  s2="Share of answers per question type in which the agency is named and in which one of its pages is cited.",
  k3="AI ASSISTANTS", t3="ChatGPT cites the agency in 17% of answers but names it in only 6%",
  s3="Share of answers per AI assistant, all 33 prompts.",
  named="agency named", cited="agency page cited",
  qmeta=lambda p,a: f"{p} prompts · {a} answers", ameta=lambda a: f"{a} answers",
  num=lambda n: f"{n:,}", src="Source: ChatFeatured, 1,331 answers collected on 9–10 December 2026."),
 "pl": dict(
  brand={"dev-a":"Duży deweloper A","brokerage":"Międzynarodowe biuro nieruchomości luksusowych","agency":"Agencja z tego badania",
         "agency-b":"Lokalna agencja B","dev-c":"Deweloper C","dev-d":"Deweloper D","directory":"Katalog deweloperów","dev-e":"Deweloper E"},
  topic={"commission":"Zakup bez prowizji dla kupującego","new-build":"Gdzie kupić nową nieruchomość","process":"Deweloperzy, akty własności, procedura",
         "areas":"Okolice i rentowność najmu","residency":"Rezydencja i przeprowadzka","best":"Rankingi „najlepszych agencji”"},
  k1="MARKI WYMIENIANE W ODPOWIEDZIACH AI", t1="Agencja pada w 17% odpowiedzi AI, trzecia spośród 1321 marek",
  s1="Odsetek z 1331 odpowiedzi ChatGPT, Perplexity, Gemini, Google AI Overviews i Copilot, w których pada dana marka, pierwsza ósemka. Nazwy konkurentów usunięte.",
  k2="RODZAJE PYTAŃ", t2="Pytania o prowizję: agencja w 71% odpowiedzi, rankingi „najlepszych agencji”: 5%",
  s2="Odsetek odpowiedzi według rodzaju pytania, w których agencja pada z nazwy i w których cytowana jest jej strona.",
  k3="ASYSTENCI AI", t3="ChatGPT cytuje agencję w 17% odpowiedzi, ale wymienia ją tylko w 6%",
  s3="Odsetek odpowiedzi według asystenta AI, wszystkie 33 pytania.",
  named="agencja wymieniona", cited="strona agencji cytowana",
  qmeta=lambda p,a: f"{p} {pl_pyt(p)} · {a} odpowiedzi", ameta=lambda a: f"{a} odpowiedzi",
  num=lambda n: str(n), src="Źródło: ChatFeatured, 1331 odpowiedzi zebranych 9–10 grudnia 2026."),
 "ru": dict(
  brand={"dev-a":"Крупный застройщик A","brokerage":"Международное агентство элитной недвижимости","agency":"Агентство из этого исследования",
         "agency-b":"Местное агентство B","dev-c":"Застройщик C","dev-d":"Застройщик D","directory":"Каталог застройщиков","dev-e":"Застройщик E"},
  topic={"commission":"Покупка без комиссии для покупателя","new-build":"Где купить новостройку","process":"Застройщики, документы, процедура",
         "areas":"Районы и доходность аренды","residency":"ВНЖ и переезд","best":"Подборки «лучших агентств»"},
  k1="МАРКИ В ОТВЕТАХ ИИ", t1="Агентство названо в 17% ответов ИИ — третье из 1321 марки",
  s1="Доля из 1331 ответа ChatGPT, Perplexity, Gemini, Google AI Overviews и Copilot, в которых названа марка, первая восьмёрка. Имена конкурентов убраны.",
  k2="ТИПЫ ВОПРОСОВ", t2="Вопросы о комиссии называют агентство в 71% ответов, подборки «лучших агентств» — в 5%",
  s2="Доля ответов по типу вопроса, в которых агентство названо и в которых процитирована его страница.",
  k3="ИИ-АССИСТЕНТЫ", t3="ChatGPT цитирует агентство в 17% ответов, а называет только в 6%",
  s3="Доля ответов по каждому ИИ-ассистенту, все 33 вопроса.",
  named="агентство названо", cited="страница агентства процитирована",
  qmeta=lambda p,a: f"{p} {ru_plural(p,'вопрос','вопроса','вопросов')} · {a} {ru_plural(a,'ответ','ответа','ответов')}",
  ameta=lambda a: f"{a} {ru_plural(a,'ответ','ответа','ответов')}",
  num=lambda n: str(n), src="Источник: ChatFeatured, 1331 ответ, собран 9–10 декабря 2026."),
}

CSS = """
:root{--surface:#111114;--ink:#fff;--ink-2:#c3c2b7;--muted:#898781;--acc:#f5a05c;--acc2:rgba(245,160,92,.38);--grey:rgba(255,255,255,.16);
--sans:"Inter",system-ui,"DejaVu Sans",sans-serif;--mono:"DejaVu Sans Mono",monospace;}
*{box-sizing:border-box}body{margin:0;background:#000;font-family:var(--sans)}
.fig{width:720px;background:var(--surface);padding:34px 36px 30px;margin:0 0 24px}
.kicker{font-family:var(--mono);font-size:12px;letter-spacing:.14em;color:var(--muted);margin:0 0 9px}
h2{font-size:24px;line-height:1.24;font-weight:600;color:var(--ink);margin:0 0 8px}
.sub{font-size:15px;line-height:1.45;color:var(--ink-2);margin:0 0 20px}
.note{font-size:13px;color:var(--muted);margin:18px 0 0;line-height:1.45}
.legend{display:flex;gap:22px;font-size:13px;color:var(--ink-2);margin:0 0 14px}
.legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:7px;vertical-align:-1px}
.rows{display:flex;flex-direction:column;gap:12px}
.r{display:grid;grid-template-columns:230px 1fr;gap:14px;align-items:center}
.r .lab{font-size:14px;color:var(--ink-2);text-align:right;line-height:1.25}
.r .lab small{display:block;font-size:11.5px;color:var(--muted);margin-top:3px}
.r.us .lab{color:#fff;font-weight:600}
.track{display:flex;flex-direction:column;gap:4px}
.b{display:flex;align-items:center;gap:8px}
.b span{height:20px;border-radius:5px;display:block}
.b em{font-style:normal;font-family:var(--mono);font-size:13px;color:var(--ink-2);white-space:nowrap}
.r.us .b em{color:#ffc796;font-weight:600}
.pair .b span{height:15px}
"""

def bar(share, scale, color, label, maxw=360):
    w = max(3, share / scale * maxw)
    return f'<div class="b"><span style="width:{w:.1f}px;background:{color}"></span><em>{label}</em></div>'

def build(lang):
    L = T[lang]; pct = lambda v, n: f"{round(v / n * 100)}%"
    # fig 1
    peak = max(b[1] for b in BRANDS)
    rows = "".join(
        f'<div class="r{" us" if us else ""}"><div class="lab">{L["brand"][s]}</div><div class="track">'
        + bar(n, peak, "var(--acc)" if us else "var(--grey)", f'{pct(n, TOTAL)} · {L["num"](n)}', maxw=300) + '</div></div>'
        for s, n, us in BRANDS)
    f1 = f'<div class="fig" id="f1"><p class="kicker">{L["k1"]}</p><h2>{L["t1"]}</h2><p class="sub">{L["s1"]}</p><div class="rows">{rows}</div><p class="note">{L["src"]}</p></div>'
    leg = f'<div class="legend"><span><i style="background:var(--acc)"></i>{L["named"]}</span><span><i style="background:var(--acc2)"></i>{L["cited"]}</span></div>'
    # fig 2
    rows = "".join(
        f'<div class="r pair"><div class="lab">{L["topic"][s]}<small>{L["qmeta"](p, a)}</small></div><div class="track">'
        + bar(nm / a, 0.75, "var(--acc)", pct(nm, a)) + bar(ct / a, 0.75, "var(--acc2)", pct(ct, a)) + '</div></div>'
        for s, p, a, nm, ct in TOPICS)
    f2 = f'<div class="fig" id="f2"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p>{leg}<div class="rows">{rows}</div><p class="note">{L["src"]}</p></div>'
    # fig 3
    rows = "".join(
        f'<div class="r pair"><div class="lab">{m}<small>{L["ameta"](a)}</small></div><div class="track">'
        + bar(nm / a, 0.40, "var(--acc)", pct(nm, a)) + bar(ct / a, 0.40, "var(--acc2)", pct(ct, a)) + '</div></div>'
        for m, a, nm, ct in ASSIST)
    f3 = f'<div class="fig" id="f3"><p class="kicker">{L["k3"]}</p><h2>{L["t3"]}</h2><p class="sub">{L["s3"]}</p>{leg}<div class="rows">{rows}</div><p class="note">{L["src"]}</p></div>'
    html = f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}{f3}</body></html>'
    p = OUT / f"real-estate-ai-figures-{lang}.html"; p.write_text(html, encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
/* Обложка без текста. Сюжет: слева столбец страниц-источников, линии сходятся в панель ответа ИИ.
   Самая яркая линия идёт от оранжевого источника (сайт агентства), но подсвеченная строка
   в ответе синяя: страницу использовали, а назвали другого. */
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 10% 110%, rgba(245,160,92,.15), transparent 60%),
            radial-gradient(1100px 640px at 92% -14%, rgba(57,135,229,.16), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}
svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div>
<svg viewBox="0 0 1672 941" id="g"></svg></div>
<script>
let rnd=(()=>{let x=7;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;
document.getElementById('s').innerHTML=h;
const svg=[];const N=11, sx=230, y00=150, gap=62, us=4;
const px=1010, py=250, pw=470, ph=440, ty=py+ph/2;
for(let i=0;i<N;i++){
  const y=y00+i*gap, isUs=i===us;
  const op=isUs?0.95:0.10+rnd()*0.16;
  const col=isUs?`rgba(245,160,92,${op})`:`rgba(255,255,255,${op.toFixed(2)})`;
  const tyi=ty-90+i*18;
  svg.push(`<path d="M ${sx+120} ${y+14} C ${sx+420} ${y+14}, ${px-260} ${tyi}, ${px} ${tyi}" fill="none" stroke="${col}" stroke-width="${isUs?4:2}" stroke-linecap="round"/>`);
  svg.push(`<rect x="${sx}" y="${y}" width="120" height="28" rx="7" fill="${isUs?'rgba(245,160,92,.18)':'rgba(255,255,255,.05)'}" stroke="${isUs?'#f5a05c':'rgba(255,255,255,.14)'}" stroke-width="${isUs?2.5:1.2}"/>`);
  svg.push(`<rect x="${sx+14}" y="${y+11}" width="${isUs?70:40+rnd()*50}" height="6" rx="3" fill="${isUs?'#f5a05c':'rgba(255,255,255,.18)'}"/>`);
}
svg.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.16)" stroke-width="1.5"/>`);
const lines=[0.82,0.94,0.7,0,0.88,0.76,0.9,0.6];
lines.forEach((w,i)=>{const y=py+60+i*44;
  if(w===0){svg.push(`<rect x="${px+40}" y="${y-8}" width="${pw-80}" height="24" rx="12" fill="rgba(57,135,229,.22)"/>`);
            svg.push(`<rect x="${px+56}" y="${y+1}" width="${(pw-112)*0.62}" height="7" rx="3.5" fill="#3987e5"/>`);}
  else svg.push(`<rect x="${px+56}" y="${y+1}" width="${(pw-112)*w}" height="7" rx="3.5" fill="rgba(255,255,255,.16)"/>`);});
svg.push(`<circle cx="${px}" cy="${ty}" r="9" fill="#0a0a0b" stroke="rgba(255,255,255,.4)" stroke-width="3"/>`);
document.getElementById('g').innerHTML=svg.join('');
</script></body></html>"""

async def main():
    (OUT / "real-estate-ai-cover.html").write_text(COVER, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1000})
        names = {"f1": "brands", "f2": "questions", "f3": "assistants"}
        for lang in ("en", "pl", "ru"):
            f = build(lang)
            await pg.goto(f.as_uri()); await pg.wait_for_timeout(300)
            for fid, nm in names.items():
                await pg.locator(f"#{fid}").screenshot(path=str(OUT / f"fig-aiv-{nm}-{lang}.png"))
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await pg.goto((OUT / "real-estate-ai-cover.html").as_uri()); await pg.wait_for_timeout(300)
        await pg.locator(".cover").screenshot(path=str(OUT / "cover-real-estate-ai-visibility.png"))
        await b.close()

asyncio.run(main())
