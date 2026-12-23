# Figures for the article «Can ChatGPT do SEO?» (EN/PL/RU), fifth of the
# «what is included in SEO» series. Same style as seo-worth-figures-build.py.
#   fig-ai-seo-data-{lang}.png      — ChatGPT/Claude alone vs with SEO plugins and connectors,
#                                     plus what stays with a person
#   fig-ai-seo-workflow-{lang}.png  — six steps of SEO work with AI agents, who does each
#                                     (no tool names: owner's request 23.12.2026)
#   cover-can-chatgpt-do-seo.png    — text-free: data card → AI chat → specialist's approval → search results, first result orange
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
.sub{font-size:15px;line-height:1.45;color:var(--ink-2);margin:0 0 20px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.col{border:1.5px solid rgba(255,255,255,.18);border-radius:14px;padding:16px 16px 8px;background:rgba(255,255,255,.03)}
.col.on{border-color:var(--acc);background:rgba(245,160,92,.06)}
.col h3{margin:0 0 12px;font-size:15px;color:#fff;font-weight:600}
.it{display:flex;gap:9px;align-items:flex-start;margin:0 0 10px;font-size:14px;line-height:1.35;color:var(--ink-2)}
.it i{flex:none;width:18px;height:18px;border-radius:50%;margin-top:1px;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:11px;font-weight:700}
.it i.y{background:rgba(255,255,255,.85);color:#111}
.it i.n{background:transparent;border:1.5px solid rgba(255,255,255,.4);color:rgba(255,255,255,.6)}
.col.on .it i.y{background:var(--acc)}
.person{margin:14px 0 0;border-radius:14px;background:var(--acc);color:#111;padding:14px 16px}
.person b{display:block;font-size:14px;margin:0 0 8px}
.person ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:5px 14px;font-size:13.5px;line-height:1.3}
.person li::before{content:"✓ ";font-weight:700}
.step{display:grid;grid-template-columns:34px 1fr 150px;gap:14px;align-items:center;padding:12px 0;border-top:1px solid rgba(255,255,255,.1)}
.step:first-of-type{border-top:0}
.num{width:34px;height:34px;border-radius:50%;border:1.5px solid rgba(255,255,255,.35);color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:14px}
.step.me .num{border-color:var(--acc);color:var(--acc)}
.step h4{margin:0 0 3px;font-size:15px;color:#fff;font-weight:600}
.step p{margin:0;font-size:13.5px;color:var(--ink-2);line-height:1.35}
.role{justify-self:end;font-size:12.5px;border-radius:999px;padding:6px 11px;text-align:center;white-space:nowrap;background:rgba(255,255,255,.1);color:var(--ink-2)}
.step.me .role{background:var(--acc);color:#111;font-weight:600}
.note{font-size:13px;color:var(--muted);margin:18px 0 0;line-height:1.45}
"""

T = {
 "en": dict(
  k1="AI FOR SEO: DATA MAKES THE DIFFERENCE", t1="ChatGPT and Claude for SEO: what changes when SEO data is connected",
  s1="The same model, with and without plugins and connectors to SEO tools.",
  c1="ChatGPT or Claude on their own",
  a=[("y","Keyword ideas grouped by intent"),("y","Page drafts, titles and descriptions"),("y","Structured data and checks of a pasted page"),("n","Search volumes: guessed from the web"),("n","Your positions, clicks and Search Console: not visible")],
  c2="With SEO plugins and connectors",
  b=[("y","Real search volumes and keyword difficulty"),("y","Positions, clicks and Search Console data"),("y","Backlinks and competitors' pages"),("y","Edits on the site through a coding agent"),("y","Reports built on numbers, not estimates")],
  p="Stays with a person",
  pl=["Which searches bring customers","Checking facts and prices","Redirects, migrations, deletions","Approval before publishing"],
  src="Sources: Anthropic marketing plugin, /seo-audit; OpenAI plugin pages for Ahrefs and Semrush; Google Search Central, generative AI content guidance.",
  k2="SEO WITH AI AGENTS", t2="SEO work with AI agents under a specialist's control",
  s2="Six steps of each task on bandziuk.com and client projects.",
  st=[("Research","Keywords studied with specialised tools, visibility measured in search engines and AI systems","me","Specialist"),
      ("Plan","Outline, headings with the searches in them, sources; approved, changed or rejected","me","Specialist approves"),
      ("Drafts","Texts in three languages and infographics","ai","AI agent"),
      ("Rules check","Length, banned words, headings that make sense on their own","ai","AI agent"),
      ("Approval","Exactly what will change on the site, before it goes live","me","Specialist"),
      ("Live check","Pages, language versions, links from related pages","ai","AI agent")],
  src2="The agent proposes; decisions with consequences stay with the specialist."),
 "pl": dict(
  k1="AI W SEO: RÓŻNICĘ ROBIĄ DANE", t1="ChatGPT i Claude w SEO: zmiana po podłączeniu danych SEO",
  s1="Ten sam model z wtyczkami i konektorami do narzędzi SEO oraz bez nich.",
  c1="Sam ChatGPT lub Claude",
  a=[("y","Pomysły na frazy pogrupowane według intencji"),("y","Szkice podstron, tytuły i opisy"),("y","Dane strukturalne i ocena wklejonej podstrony"),("n","Liczba wyszukiwań: zgadywana z internetu"),("n","Twoje pozycje, kliknięcia i Search Console: niewidoczne")],
  c2="Z wtyczkami i konektorami SEO",
  b=[("y","Prawdziwa liczba wyszukiwań i trudność fraz"),("y","Pozycje, kliknięcia i dane z Search Console"),("y","Linki zwrotne i podstrony konkurencji"),("y","Zmiany na stronie przez agenta programistycznego"),("y","Raporty na liczbach, a nie szacunkach")],
  p="Zostaje przy człowieku",
  pl=["Wybór fraz, które dają klientów","Sprawdzanie faktów i cen","Przekierowania, migracje, usuwanie","Zgoda przed publikacją"],
  src="Źródła: wtyczka marketingowa Anthropic, /seo-audit; strony wtyczek Ahrefs i Semrush w OpenAI; Google Search Central, wskazówki o treściach z generatywnej AI.",
  k2="SEO Z AGENTAMI AI", t2="Praca nad SEO z agentami AI pod kontrolą specjalisty",
  s2="Sześć kroków każdego zadania na bandziuk.com i w projektach klientów.",
  st=[("Badanie","Frazy badane specjalistycznymi narzędziami, widoczność mierzona w wyszukiwarkach i systemach AI","me","Specjalista"),
      ("Plan","Struktura, nagłówki z frazami, źródła; zatwierdzone, zmienione albo odrzucone","me","Specjalista zatwierdza"),
      ("Szkice","Teksty w trzech językach i infografiki","ai","Agent AI"),
      ("Kontrola zasad","Długość, zakazane słowa, nagłówki zrozumiałe bez kontekstu","ai","Agent AI"),
      ("Zgoda","Dokładnie to, co zmieni się na stronie, zanim trafi na nią","me","Specjalista"),
      ("Kontrola na żywo","Podstrony, wersje językowe, linki z powiązanych podstron","ai","Agent AI")],
  src2="Agent proponuje; decyzje, które mają skutki, zostają przy specjaliście."),
 "ru": dict(
  k1="НЕЙРОСЕТИ ДЛЯ SEO: РЕШАЮТ ДАННЫЕ", t1="ChatGPT и Claude для SEO: разница с подключёнными SEO-данными",
  s1="Одна и та же модель с плагинами и коннекторами к SEO-сервисам и без них.",
  c1="ChatGPT или Claude сами по себе",
  a=[("y","Идеи запросов, сгруппированные по намерению"),("y","Черновики страниц, заголовки и описания"),("y","Микроразметка и разбор вставленной страницы"),("n","Частотность: на глаз, по данным из интернета"),("n","Ваши позиции, клики и Search Console: не видны")],
  c2="С SEO-плагинами и коннекторами",
  b=[("y","Реальная частотность и сложность запросов"),("y","Позиции, клики и данные Search Console"),("y","Обратные ссылки и страницы конкурентов"),("y","Правки на сайте через агента-программиста"),("y","Отчёты на цифрах, а не на оценках")],
  p="Остаётся за человеком",
  pl=["Выбор запросов, которые приводят клиентов","Проверка фактов и цен","Переадресации, переезды, удаления","Согласование перед публикацией"],
  src="Источники: маркетинговый плагин Anthropic, /seo-audit; страницы плагинов Ahrefs и Semrush у OpenAI; Google Search Central, руководство по контенту от генеративного ИИ.",
  k2="SEO С ИИ-АГЕНТАМИ", t2="SEO-продвижение с ИИ-агентами под контролем специалиста",
  s2="Шесть шагов каждой задачи на bandziuk.com и в проектах клиентов.",
  st=[("Исследование","Ключевые слова изучаются специальными инструментами, видимость замеряется в поисковых и ИИ-системах","me","Специалист"),
      ("План","Структура, заголовки с запросами, источники; утверждаются, меняются или отклоняются","me","Специалист утверждает"),
      ("Черновики","Тексты на трёх языках и инфографика","ai","ИИ-агент"),
      ("Проверка правил","Длина, запрещённые слова, заголовки, понятные без контекста","ai","ИИ-агент"),
      ("Согласование","Что именно изменится на сайте, до публикации","me","Специалист"),
      ("Проверка на сайте","Страницы, языковые версии, ссылки с соседних страниц","ai","ИИ-агент")],
  src2="Агент предлагает; решения с последствиями остаются за специалистом."),
}

def items(lst):
    return "".join(f'<div class="it"><i class="{k}">{"✓" if k=="y" else "–"}</i><span>{t}</span></div>' for k, t in lst)

def build(lang):
    L = T[lang]
    f1 = (f'<div class="fig" id="data"><p class="kicker">{L["k1"]}</p><h2>{L["t1"]}</h2><p class="sub">{L["s1"]}</p>'
          f'<div class="cols"><div class="col"><h3>{L["c1"]}</h3>{items(L["a"])}</div><div class="col on"><h3>{L["c2"]}</h3>{items(L["b"])}</div></div>'
          f'<div class="person"><b>{L["p"]}</b><ul>{"".join(f"<li>{x}</li>" for x in L["pl"])}</ul></div><p class="note">{L["src"]}</p></div>')
    steps = "".join(f'<div class="step{" me" if r=="me" else ""}"><div class="num">{i+1}</div><div><h4>{h}</h4><p>{d}</p></div><div class="role">{lab}</div></div>'
                    for i, (h, d, r, lab) in enumerate(L["st"]))
    f2 = f'<div class="fig" id="flow"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p>{steps}<p class="note">{L["src2"]}</p></div>'
    html = f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}</body></html>'
    p = OUT / f"ai-seo-figures-{lang}.html"; p.write_text(html, encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
/* Text-free cover, left to right: an SEO data card (bars) feeds an AI chat window (sparkle
   icon); an arrow from the chat passes through a specialist's approval gate (person with a
   check badge) into a search results page (magnifier), where the first result is orange. */
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 6% 108%, rgba(245,160,92,.15), transparent 60%),
            radial-gradient(1100px 640px at 94% -12%, rgba(57,135,229,.15), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}
svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div><svg viewBox="0 0 1672 941" id="g"></svg></div>
<script>
let rnd=(()=>{let x=71;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;
document.getElementById('s').innerHTML=h;
const s=[];const O='#f5a05c',B='rgba(57,135,229,.75)';
const panel=(x,y,w,hh)=>s.push(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="26" fill="rgba(255,255,255,.045)" stroke="rgba(255,255,255,.2)" stroke-width="2"/>`);
const arrow=(x1,x2,y)=>{s.push(`<line x1="${x1}" y1="${y}" x2="${x2-14}" y2="${y}" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`);s.push(`<path d="M ${x2-22} ${y-13} L ${x2} ${y} L ${x2-22} ${y+13} Z" fill="${O}"/>`);};
const Y=400;
// 1. data card with bars
panel(80,250,340,300);
[70,120,95,160,135,200].forEach((v,i)=>s.push(`<rect x="${120+i*46}" y="${505-v}" width="30" height="${v}" rx="6" fill="${i==5?O:B}"/>`));
s.push(`<line x1="110" y1="505" x2="390" y2="505" stroke="rgba(255,255,255,.2)"/>`);
arrow(420,540,Y);
// 2. AI chat window with sparkle in the header
panel(540,170,420,560);
s.push(`<line x1="540" y1="250" x2="960" y2="250" stroke="rgba(255,255,255,.14)"/>`);
const sp=(cx,cy,r)=>`M ${cx} ${cy-r} Q ${cx+r*0.18} ${cy-r*0.18} ${cx+r} ${cy} Q ${cx+r*0.18} ${cy+r*0.18} ${cx} ${cy+r} Q ${cx-r*0.18} ${cy+r*0.18} ${cx-r} ${cy} Q ${cx-r*0.18} ${cy-r*0.18} ${cx} ${cy-r} Z`;
s.push(`<path d="${sp(590,210,22)}" fill="${O}"/>`);s.push(`<path d="${sp(622,192,9)}" fill="${O}" opacity=".7"/>`);
s.push(`<rect x="645" y="203" width="150" height="12" rx="6" fill="rgba(255,255,255,.25)"/>`);
const bub=(x,y,w,n,me)=>{const hh=26+n*24;s.push(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="18" fill="${me?'rgba(245,160,92,.10)':'rgba(255,255,255,.06)'}" stroke="${me?O:'rgba(255,255,255,.14)'}" stroke-width="${me?2:1}"/>`);
  for(let i=0;i<n;i++)s.push(`<rect x="${x+20}" y="${y+20+i*24}" width="${(w-40)*(i==n-1?0.6:0.92)}" height="9" rx="4.5" fill="rgba(255,255,255,${me?.3:.18})"/>`);};
bub(580,285,260,2,false);bub(660,385,270,4,true);bub(580,525,240,2,false);bub(680,615,250,3,true);
// 3. approval gate on the arrow: specialist with a check badge
arrow(960,1200,Y);
s.push(`<circle cx="1080" cy="${Y}" r="58" fill="#15110d" stroke="${O}" stroke-width="3"/>`);
s.push(`<circle cx="1080" cy="${Y-16}" r="17" fill="rgba(255,255,255,.85)"/>`);
s.push(`<path d="M 1048 ${Y+34} Q 1050 ${Y+6} 1080 ${Y+6} Q 1110 ${Y+6} 1112 ${Y+34} Z" fill="rgba(255,255,255,.85)"/>`);
s.push(`<circle cx="1120" cy="${Y+40}" r="21" fill="${O}"/>`);
s.push(`<path d="M 1110 ${Y+40} L 1117 ${Y+48} L 1131 ${Y+32}" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
// 4. search results page with magnifier; first result orange
panel(1200,170,400,560);
s.push(`<rect x="1230" y="200" width="340" height="56" rx="28" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.22)"/>`);
s.push(`<circle cx="1262" cy="226" r="11" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="3.5"/><line x1="1270" y1="234" x2="1280" y2="244" stroke="rgba(255,255,255,.75)" stroke-width="3.5" stroke-linecap="round"/>`);
s.push(`<rect x="1294" y="222" width="170" height="9" rx="4.5" fill="rgba(255,255,255,.25)"/>`);
[0,1,2,3].forEach(i=>{const y=Y-40+i*95;const top=i==0;
  if(top)s.push(`<rect x="1222" y="${y-14}" width="356" height="84" rx="16" fill="rgba(245,160,92,.10)" stroke="${O}" stroke-width="2"/>`);
  s.push(`<rect x="1242" y="${y}" width="${top?230:200-i*12}" height="12" rx="6" fill="${top?O:B}"/>`);
  s.push(`<rect x="1242" y="${y+24}" width="${top?300:260-i*20}" height="8" rx="4" fill="rgba(255,255,255,.2)"/>`);
  s.push(`<rect x="1242" y="${y+42}" width="${top?250:220-i*20}" height="8" rx="4" fill="rgba(255,255,255,.14)"/>`);});
document.getElementById('g').innerHTML=s.join('');
</script></body></html>"""

async def main():
    (OUT / "ai-seo-cover.html").write_text(COVER, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1200})
        for lang in T:
            await pg.goto(build(lang).resolve().as_uri())
            await pg.wait_for_timeout(300)
            await pg.locator("#data").screenshot(path=str(OUT / f"fig-ai-seo-data-{lang}.png"))
            await pg.locator("#flow").screenshot(path=str(OUT / f"fig-ai-seo-workflow-{lang}.png"))
        cp = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await cp.goto((OUT / "ai-seo-cover.html").resolve().as_uri())
        await cp.wait_for_timeout(300)
        await cp.locator(".cover").screenshot(path=str(OUT / "cover-can-chatgpt-do-seo.png"))
        await b.close()

asyncio.run(main())
