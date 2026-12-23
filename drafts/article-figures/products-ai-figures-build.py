# Figures for the article «Products in ChatGPT Shopping and AI answers» (EN/PL/RU).
# Same style as real-estate-ai-figures-build.py: dark surface, orange accent, 720 px
# wide, rendered at 2x with Playwright. Two figures per language + one text-free cover.
#   fig-shop-ai-timeline-{lang}.png  — dated changes, each from a primary source
#   fig-shop-ai-paths-{lang}.png     — three routes from a store to AI answers
#   cover-products-in-ai-answers.png — product cards flowing into an AI answer panel
import pathlib, asyncio, sys
from playwright.async_api import async_playwright

OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
OUT.mkdir(parents=True, exist_ok=True)

CSS = """
:root{--surface:#111114;--ink:#fff;--ink-2:#c3c2b7;--muted:#898781;--acc:#f5a05c;--acc2:rgba(245,160,92,.38);--grey:rgba(255,255,255,.16);
--blue:#3987e5;--sans:"Inter",system-ui,"DejaVu Sans",sans-serif;--mono:"DejaVu Sans Mono",monospace;}
*{box-sizing:border-box}body{margin:0;background:#000;font-family:var(--sans)}
.fig{width:720px;background:var(--surface);padding:34px 36px 30px;margin:0 0 24px}
.kicker{font-family:var(--mono);font-size:12px;letter-spacing:.14em;color:var(--muted);margin:0 0 9px}
h2{font-size:24px;line-height:1.24;font-weight:600;color:var(--ink);margin:0 0 8px}
.sub{font-size:15px;line-height:1.45;color:var(--ink-2);margin:0 0 22px}
.note{font-size:13px;color:var(--muted);margin:20px 0 0;line-height:1.45}
/* timeline */
.tl{position:relative;padding-left:34px}
.tl:before{content:"";position:absolute;left:9px;top:6px;bottom:6px;width:2px;background:var(--grey)}
.ev{position:relative;margin:0 0 18px}
.ev:last-child{margin-bottom:0}
.ev:before{content:"";position:absolute;left:-31px;top:4px;width:14px;height:14px;border-radius:50%;background:var(--surface);border:3px solid var(--grey)}
.ev.hi:before{border-color:var(--acc);background:var(--acc)}
.ev .d{font-family:var(--mono);font-size:12.5px;color:var(--muted);letter-spacing:.04em}
.ev .t{font-size:16px;font-weight:600;color:var(--ink);margin:3px 0 3px;line-height:1.3}
.ev.hi .t{color:#ffc796}
.ev .x{font-size:14px;color:var(--ink-2);line-height:1.42}
/* paths */
.paths{display:grid;grid-template-columns:150px 1fr;gap:0 18px;align-items:stretch}
.shop{grid-row:1 / span 3;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;
 border:1.5px solid var(--acc);border-radius:14px;background:rgba(245,160,92,.08);padding:16px 10px;text-align:center}
.shop b{color:#fff;font-size:16px}
.shop span{font-size:12.5px;color:var(--ink-2);line-height:1.35}
.lane{display:grid;grid-template-columns:1fr 18px 1fr;align-items:center;gap:8px;margin:0 0 14px}
.lane:last-child{margin-bottom:0}
.box{border:1px solid var(--grey);border-radius:11px;padding:11px 13px;background:rgba(255,255,255,.03);min-height:76px}
.box b{display:block;color:#fff;font-size:14.5px;margin-bottom:4px}
.box span{display:block;font-size:12.5px;color:var(--ink-2);line-height:1.38}
.arrow{color:var(--muted);font-size:18px;text-align:center}
.tag{display:inline-block;margin-top:7px;font-family:var(--mono);font-size:11.5px;padding:3px 8px;border-radius:999px}
.ok{background:rgba(74,190,120,.16);color:#8fe0ae}
.lim{background:rgba(245,160,92,.16);color:#ffc796}
"""

T = {
 "en": dict(
  k1="AI SHOPPING · 2024–2026", t1="ChatGPT moved from checkout in the chat to product discovery",
  s1="Dated changes in how AI assistants show products, from the companies' own announcements.",
  ev=[("18 Nov 2024", False, "Perplexity launches shopping", "Product cards in answers, a free merchant program, US first."),
      ("29 Sep 2025", False, "ChatGPT Instant Checkout", "Buying from Etsy sellers in the chat, US. Product results stated as organic."),
      ("7 Oct 2025", False, "Google AI Mode in 200+ countries", "Including many European countries and new languages."),
      ("24 Mar 2026", True, "ChatGPT focuses on product discovery", "Instant Checkout dropped, purchase on the store's site. ACP now carries product feeds."),
      ("27 May 2026", False, "AI insights in Merchant Center", "Share of voice in AI Mode, AI Overviews and Gemini, attribute completeness.")],
  src="Sources: perplexity.ai, openai.com, blog.google, support.google.com.",
  k2="WHERE PRODUCT DATA COMES FROM", t2="Three routes from an online store to AI answers",
  s2="Which route works for a store outside the United States in December 2026.",
  shop=("Online store", "product pages, feed, Merchant Center"),
  lanes=[("Product pages", "OAI-SearchBot reads prices, stock and attributes in HTML", "ChatGPT search", "Answers with stores and products", "works everywhere", "ok"),
         ("Product feed via ACP", "Shopify Catalog, Etsy or an approved feed", "ChatGPT shopping cards", "Visual cards, comparisons, photo search", "US only, waitlist", "lim"),
         ("Google Merchant Center", "Product data and attributes", "AI Mode, AI Overviews, Gemini", "Products in Google's AI answers", "AI Mode works in Europe", "ok")],
  src2="Sources: chatgpt.com/merchants, developers.openai.com/api/docs/bots, support.google.com/merchants."),
 "pl": dict(
  k1="ZAKUPY Z AI · 2024–2026", t1="ChatGPT przeszedł od płatności w czacie do wyszukiwania produktów",
  s1="Zmiany w tym, jak asystenci AI pokazują produkty, według ogłoszeń samych firm.",
  ev=[("18.11.2024", False, "Perplexity uruchamia zakupy", "Karty produktów w odpowiedziach, bezpłatny program dla sprzedawców, najpierw USA."),
      ("29.09.2025", False, "Instant Checkout w ChatGPT", "Zakupy u sprzedawców z Etsy w czacie, USA. Wyniki produktowe organiczne."),
      ("07.10.2025", False, "Google AI Mode w ponad 200 krajach", "W tym w wielu krajach Europy i nowych językach."),
      ("24.03.2026", True, "ChatGPT skupia się na wyszukiwaniu produktów", "Koniec Instant Checkout, zakup na stronie sklepu. ACP przenosi pliki produktowe."),
      ("27.05.2026", False, "Raporty AI w Merchant Center", "Udział w AI Mode, AI Overviews i Gemini, kompletność atrybutów.")],
  src="Źródła: perplexity.ai, openai.com, blog.google, support.google.com.",
  k2="SKĄD AI BIERZE DANE O PRODUKTACH", t2="Trzy drogi produktu ze sklepu do odpowiedzi AI",
  s2="Która droga działa dla sklepu w Polsce w grudniu 2026 roku.",
  shop=("Sklep internetowy", "strony produktów, plik produktowy, Merchant Center"),
  lanes=[("Strony produktów", "OAI-SearchBot czyta ceny, dostępność i atrybuty w HTML", "Wyszukiwanie ChatGPT", "Odpowiedzi ze sklepami i produktami", "działa w Polsce", "ok"),
         ("Plik produktowy przez ACP", "Shopify Catalog, Etsy albo zatwierdzony plik", "Karty produktów w ChatGPT", "Karty graficzne, porównania, szukanie po zdjęciu", "tylko USA, lista oczekujących", "lim"),
         ("Google Merchant Center", "Dane i atrybuty produktów", "AI Mode, AI Overviews, Gemini", "Produkty w odpowiedziach AI Google", "AI Mode działa w Europie", "ok")],
  src2="Źródła: chatgpt.com/merchants, developers.openai.com/api/docs/bots, support.google.com/merchants."),
 "ru": dict(
  k1="ПОКУПКИ ЧЕРЕЗ ИИ · 2024–2026", t1="ChatGPT перешёл от оплаты в чате к поиску товаров",
  s1="Изменения в том, как ИИ-ассистенты показывают товары, по объявлениям самих компаний.",
  ev=[("18.11.2024", False, "Perplexity запускает покупки", "Карточки товаров в ответах, бесплатная программа для магазинов, сначала США."),
      ("29.09.2025", False, "Instant Checkout в ChatGPT", "Покупки у продавцов Etsy в чате, США. Товарная выдача органическая."),
      ("07.10.2025", False, "Google AI Mode в 200+ странах", "В том числе во многих странах Европы и на новых языках."),
      ("24.03.2026", True, "ChatGPT сосредоточился на поиске товаров", "Отказ от Instant Checkout, покупка на сайте магазина. ACP передаёт фиды."),
      ("27.05.2026", False, "ИИ-отчёты в Merchant Center", "Доля в AI Mode, обзорах от ИИ и Gemini, полнота атрибутов.")],
  src="Источники: perplexity.ai, openai.com, blog.google, support.google.com.",
  k2="ОТКУДА ИИ БЕРЁТ ДАННЫЕ О ТОВАРАХ", t2="Три пути товара из магазина в ответы ИИ",
  s2="Какой путь работает для магазина за пределами США в декабре 2026 года.",
  shop=("Интернет-магазин", "страницы товаров, фид, Merchant Center"),
  lanes=[("Страницы товаров", "OAI-SearchBot читает цену, наличие и атрибуты в HTML", "Поиск ChatGPT", "Ответы с магазинами и товарами", "работает везде", "ok"),
         ("Фид через ACP", "Shopify Catalog, Etsy или одобренный фид", "Карточки товаров в ChatGPT", "Карточки, сравнения, поиск по фото", "только США, лист ожидания", "lim"),
         ("Google Merchant Center", "Данные и атрибуты товаров", "AI Mode, обзоры от ИИ, Gemini", "Товары в ИИ-ответах Google", "AI Mode работает в Европе", "ok")],
  src2="Источники: chatgpt.com/merchants, developers.openai.com/api/docs/bots, support.google.com/merchants."),
}

def build(lang):
    L = T[lang]
    evs = "".join(f'<div class="ev{" hi" if hi else ""}"><div class="d">{d}</div><div class="t">{t}</div><div class="x">{x}</div></div>' for d, hi, t, x in L["ev"])
    f1 = f'<div class="fig" id="timeline"><p class="kicker">{L["k1"]}</p><h2>{L["t1"]}</h2><p class="sub">{L["s1"]}</p><div class="tl">{evs}</div><p class="note">{L["src"]}</p></div>'
    lanes = "".join(
        f'<div class="lane"><div class="box"><b>{a}</b><span>{b}</span></div><div class="arrow">→</div>'
        f'<div class="box"><b>{c}</b><span>{d}</span><span class="tag {cls}">{tag}</span></div></div>'
        for a, b, c, d, tag, cls in L["lanes"])
    f2 = (f'<div class="fig" id="paths"><p class="kicker">{L["k2"]}</p><h2>{L["t2"]}</h2><p class="sub">{L["s2"]}</p>'
          f'<div class="paths"><div class="shop"><b>{L["shop"][0]}</b><span>{L["shop"][1]}</span></div><div>{lanes}</div></div>'
          f'<p class="note">{L["src2"]}</p></div>')
    html = f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{f1}{f2}</body></html>'
    p = OUT / f"products-ai-figures-{lang}.html"; p.write_text(html, encoding="utf-8"); return p

COVER = """<!doctype html><html><head><meta charset="utf-8"><style>
/* Text-free cover. Left: a grid of product cards (a store's catalog). Lines run from some
   of them into an AI answer panel on the right that shows three product cards side by side;
   one orange card from the store makes it into the answer. */
*{box-sizing:border-box}body{margin:0;background:#000}
.cover{position:relative;width:1672px;height:941px;overflow:hidden;
 background:radial-gradient(1000px 600px at 8% 110%, rgba(245,160,92,.15), transparent 60%),
            radial-gradient(1100px 640px at 92% -14%, rgba(57,135,229,.15), transparent 62%), #0a0a0b;}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}
svg{position:absolute;inset:0}
</style></head><body><div class="cover"><div class="stars" id="s"></div><svg viewBox="0 0 1672 941" id="g"></svg></div>
<script>
let rnd=(()=>{let x=11;return()=>{x=(x*16807)%2147483647;return x/2147483647}})();
let h='';for(let i=0;i<90;i++)h+=`<i style="left:${rnd()*1672}px;top:${rnd()*941}px;opacity:${(0.05+rnd()*0.18).toFixed(2)}"></i>`;
document.getElementById('s').innerHTML=h;
const s=[];const cw=92,ch=118,gx=22,gy=24,x0=150,y0=170;const pick=[[0,3],[2,3],[3,3]];const hi=[1,3];
const px=1000,py=245,pw=520,ph=450;
function card(x,y,w,hgt,on,dim){
  s.push(`<rect x="${x}" y="${y}" width="${w}" height="${hgt}" rx="12" fill="${on?'rgba(245,160,92,.16)':'rgba(255,255,255,.045)'}" stroke="${on?'#f5a05c':'rgba(255,255,255,.14)'}" stroke-width="${on?2.5:1.2}"/>`);
  s.push(`<rect x="${x+12}" y="${y+12}" width="${w-24}" height="${hgt*0.48}" rx="8" fill="${on?'rgba(245,160,92,.35)':'rgba(255,255,255,'+(dim?0.06:0.09)+')'}"/>`);
  s.push(`<rect x="${x+12}" y="${y+hgt*0.48+22}" width="${(w-24)*0.8}" height="7" rx="3.5" fill="${on?'#f5a05c':'rgba(255,255,255,.2)'}"/>`);
  s.push(`<rect x="${x+12}" y="${y+hgt*0.48+36}" width="${(w-24)*0.45}" height="7" rx="3.5" fill="${on?'#ffc796':'rgba(255,255,255,.12)'}"/>`);
}
const ty=py+ph*0.55;
const cells=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++){
  const x=x0+c*(cw+gx),y=y0+r*(ch+gy);const on=(r===hi[0]&&c===hi[1]);
  const isPick=pick.some(p=>p[0]===r&&p[1]===c)||on;cells.push([x,y,on,isPick,r]);}
cells.filter(c=>c[3]&&!c[2]).concat(cells.filter(c=>c[2])).forEach(([x,y,on,,r])=>{const tyi=ty-45+r*30;
  s.push(`<path d="M ${x+cw} ${y+ch/2} C ${x+cw+330} ${y+ch/2}, ${px-260} ${tyi}, ${px} ${tyi}" fill="none" stroke="${on?'rgba(245,160,92,.95)':'rgba(255,255,255,.18)'}" stroke-width="${on?4:2}" stroke-linecap="round"/>`);});
cells.forEach(([x,y,on,isPick])=>card(x,y,cw,ch,on,!isPick));
s.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.16)" stroke-width="1.5"/>`);
[0.86,0.7].forEach((w,i)=>s.push(`<rect x="${px+40}" y="${py+46+i*26}" width="${(pw-80)*w}" height="8" rx="4" fill="rgba(255,255,255,.18)"/>`));
const kw=132,kh=170,kx=px+40,ky=py+120;
[0,1,2].forEach(i=>card(kx+i*(kw+22),ky,kw,kh,i===1,false));
[0.8,0.55].forEach((w,i)=>s.push(`<rect x="${px+40}" y="${ky+kh+34+i*24}" width="${(pw-80)*w}" height="8" rx="4" fill="rgba(255,255,255,.14)"/>`));
s.push(`<circle cx="${px}" cy="${ty}" r="9" fill="#0a0a0b" stroke="rgba(255,255,255,.4)" stroke-width="3"/>`);
document.getElementById('g').innerHTML=s.join('');
</script></body></html>"""

async def main():
    (OUT / "products-ai-cover.html").write_text(COVER, encoding="utf-8")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(device_scale_factor=2, viewport={"width": 800, "height": 1200})
        for lang in T:
            await pg.goto(build(lang).resolve().as_uri())
            await pg.wait_for_timeout(300)
            await pg.locator("#timeline").screenshot(path=str(OUT / f"fig-shop-ai-timeline-{lang}.png"))
            await pg.locator("#paths").screenshot(path=str(OUT / f"fig-shop-ai-paths-{lang}.png"))
        cp = await b.new_page(device_scale_factor=2, viewport={"width": 1672, "height": 941})
        await cp.goto((OUT / "products-ai-cover.html").resolve().as_uri())
        await cp.wait_for_timeout(300)
        await cp.locator(".cover").screenshot(path=str(OUT / "cover-products-in-ai-answers.png"))
        await b.close()

asyncio.run(main())
