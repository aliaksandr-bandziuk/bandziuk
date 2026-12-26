// Texts of /tools/seo-roi-calculator around the calculator itself. Demand,
// December 2026: "seo roi calculator" 210/mo US, "how long does seo take to
// work" 480 US, "is seo worth it for small business" 70 US, "kalkulator
// pozycjonowania" 50 PL, "czy pozycjonowanie się opłaca" 50 PL. Russian has no
// measurable demand (research/dataforseo/seo-calculator-demand.json).
import type { RoiLang } from "./copy";

type RoiPageCopy = {
  meta: { title: string; description: string };
  crumb: string;
  title: string;
  lead: string;
  how: { title: string; paragraphs: string[] };
  faq: { title: string; items: Array<{ question: string; answer: string }> };
};

export const ROI_PAGE_COPY: Record<RoiLang, RoiPageCopy> = {
  en: {
    meta: {
      title: "SEO ROI Calculator: Is SEO Worth It for Your Business",
      description: "Answer a few questions about your business and see the month SEO, GEO and AEO pay off and what they bring after that. Rough figures are fine.",
    },
    crumb: "SEO ROI calculator",
    title: "SEO ROI calculator: the month SEO and GEO pay off in your business",
    lead: "I do SEO for Google and for answers in ChatGPT, Perplexity and Gemini (SEO, GEO, AEO). Answer 10 questions about your business, rough figures are fine, and see the month SEO pays off and what it brings after that.",
    how: {
      title: "How the SEO ROI calculator works",
      paragraphs: [
        "Profit per order is the payment minus direct costs. Taxes, rent and your own time are not included. ROI shows how much profit the money brings on top of what you spent, in percent. A range goes into the calculation as one number, usually its middle, so the result is approximate.",
        "The timing depends on competition. If small local firms rank highest in Google, the first customers in the calculation come in month 3 and the full number from month 6. If firms from all over the country rank highest, it is month 3 and month 8. If big brands do, it is month 4 and month 11. A new website needs one more month, and a site from page two of the results climbs a month faster. This is an assumption: the exact timing depends on the website, the industry and the amount of work. The scale of new customers in the result starts at the number with which SEO pays off.",
        "The calculation takes 12 months of SEO, GEO and AEO work at €800 a month. After that a small support fee remains, €150 a month, and the number of new customers stays level. If the work continues, customers usually become more, but that growth is not counted here.",
        "Enquiries from ChatGPT, Perplexity, Gemini and AI Overviews are counted together with search. The calculator does not promise a result and does not know how many people search for your services: we will discuss that on a free call.",
      ],
    },
    faq: {
      title: "SEO, GEO and AEO ROI: common questions",
      items: [
        { question: "How do you calculate ROI for SEO?", answer: "Take the profit from new customers, subtract the cost of SEO, divide by that cost and multiply by 100%. Use profit: on revenue any calculation looks better than it is." },
        { question: "Is SEO worth it for a small business?", answer: "Yes, if a customer brings a noticeable profit or comes back. The higher the profit per customer, the fewer new customers SEO needs to pay off. The calculator shows your number." },
        { question: "How long does SEO take to work and pay off?", answer: "New pages usually take two to four months to climb in search, so SEO starts in the red. The calculator names the month your money is back and the profit after it." },
        { question: "Do GEO and AEO pay off without SEO?", answer: "ChatGPT, Perplexity and Gemini rely largely on the same pages as search. That is why I run SEO, GEO and AEO as one service and calculate one ROI." },
      ],
    },
  },
  pl: {
    meta: {
      title: "Kalkulator ROI SEO: czy pozycjonowanie się opłaca",
      description: "Odpowiedz na pytania o swojej firmie i sprawdź, w którym miesiącu zwróci się pozycjonowanie (SEO, GEO, AEO) i ile daje potem. Wystarczą przybliżone liczby.",
    },
    crumb: "Kalkulator ROI SEO",
    title: "Kalkulator pozycjonowania strony (ROI): w którym miesiącu zwróci się SEO",
    lead: "Pozycjonuję strony w Google oraz w odpowiedziach ChatGPT, Perplexity i Gemini (SEO, GEO, AEO), z Warszawy, dla firm z całej Polski. Odpowiedz na 10 pytań o swojej firmie, wystarczą przybliżone liczby, i zobacz, w którym miesiącu zwróci się pozycjonowanie i ile daje potem.",
    how: {
      title: "Jak liczy kalkulator opłacalności pozycjonowania",
      paragraphs: [
        "Zysk ze zlecenia to zapłata minus koszty bezpośrednie. Podatki, czynsz i Twój czas nie są wliczone. ROI pokazuje, ile procent zysku przynosi wydana kwota ponad to, co wydajesz. Zamiast przedziału do obliczeń trafia jedna liczba, zwykle jego środek, dlatego wynik jest przybliżony.",
        "Termin zależy od konkurencji. Jeśli najwyżej w Google są małe lokalne firmy, pierwsi klienci w obliczeniach pojawiają się w 3. miesiącu, a pełna liczba od 6. Jeśli firmy z całego kraju, w 3. i od 8. Jeśli duże marki, w 4. i od 11. Nowa strona potrzebuje jeszcze miesiąca, a strona z drugiej strony wyników rośnie o miesiąc szybciej. To założenie: dokładny termin zależy od strony, branży i zakresu prac. Skala nowych klientów w wyniku zaczyna się od liczby, przy której SEO się zwraca.",
        "W obliczeniach praca nad SEO, GEO i AEO trwa 12 miesięcy po 3500 zł miesięcznie. Potem zostaje niewielka opieka za 600 zł miesięcznie, a liczba nowych klientów utrzymuje się na tym samym poziomie. Jeśli praca trwa dalej, klientów zwykle przybywa, ale tego wzrostu tu nie liczymy.",
        "Zapytania z ChatGPT, Perplexity, Gemini i AI Overviews liczymy razem z wyszukiwarką. Kalkulator nie obiecuje wyniku i nie wie, ile osób szuka Twoich usług: to omówimy podczas bezpłatnej rozmowy.",
      ],
    },
    faq: {
      title: "Opłacalność SEO, GEO i AEO: częste pytania",
      items: [
        { question: "Jak obliczyć ROI z SEO?", answer: "Od zysku z nowych klientów odejmij koszt SEO, podziel wynik przez ten koszt i pomnóż przez 100%. Bierz zysk: na przychodzie każde obliczenie wygląda lepiej niż w rzeczywistości." },
        { question: "Czy pozycjonowanie się opłaca małej firmie?", answer: "Tak, jeśli klient daje wyraźny zysk albo wraca. Im większy zysk z klienta, tym mniej nowych klientów potrzeba, żeby SEO się zwróciło. Kalkulator pokaże Twoją liczbę." },
        { question: "Po jakim czasie zwróci się pozycjonowanie?", answer: "Nowe podstrony zwykle rosną w wyszukiwarce przez dwa–cztery miesiące, dlatego na początku SEO jest na minusie. Kalkulator podaje miesiąc, od którego pieniądze wracają, i zysk po nim." },
        { question: "Czy GEO i AEO opłacają się bez SEO?", answer: "ChatGPT, Perplexity i Gemini w dużej mierze korzystają z tych samych podstron co wyszukiwarka. Dlatego SEO, GEO i AEO prowadzę jako jedną pracę i liczę wspólną opłacalność." },
      ],
    },
  },
  ru: {
    meta: {
      title: "Калькулятор окупаемости SEO-продвижения, GEO и AEO",
      description: "Ответьте на вопросы о своём бизнесе и узнайте, на какой месяц окупится SEO, GEO и AEO и сколько продвижение приносит потом. Хватит примерных цифр.",
    },
    crumb: "Калькулятор окупаемости SEO",
    title: "Калькулятор окупаемости SEO и GEO (ROI): на какой месяц вернутся вложения",
    lead: "Я продвигаю сайты в Google и в ответах ChatGPT, Perplexity и Gemini (SEO, GEO, AEO). Ответьте на 10 вопросов о своём бизнесе, хватит примерных цифр, и увидите, на какой месяц окупится продвижение и сколько оно приносит после этого.",
    how: {
      title: "Как считает калькулятор окупаемости SEO",
      paragraphs: [
        "Прибыль с заказа — это оплата минус прямые расходы. Налоги, аренда и ваше время в расчёт не входят. ROI показывает, сколько процентов прибыли приносят вложения сверх самих вложений. Вместо диапазона в расчёт идёт одно число, обычно его середина, поэтому результат примерный.",
        "Срок зависит от конкуренции. Если выше всех в Google небольшие местные компании, первые клиенты в расчёте приходят на 3-й месяц, а полное число с 6-го. Если компании со всей страны, на 3-й и с 8-го. Если крупные бренды, на 4-й и с 11-го. Новому сайту нужен ещё месяц, а сайт со второй страницы поиска поднимается на месяц быстрее. Это допущение: точный срок зависит от сайта, ниши и объёма работ. Шкала новых клиентов в результате начинается с числа, при котором SEO окупается.",
        "В расчёте работа по SEO, GEO и AEO длится 12 месяцев по 800 € в месяц. Потом остаётся небольшая поддержка, 150 € в месяц, и число новых клиентов держится на том же уровне. Если работу продолжать, клиентов обычно становится больше, но этот рост здесь не посчитан.",
        "Заявки из ChatGPT, Perplexity, Gemini и обзоров Google считаются вместе с поиском. Калькулятор не обещает результат и не знает, сколько людей ищут ваши услуги: это обсудим на бесплатном созвоне.",
      ],
    },
    faq: {
      title: "Окупаемость SEO, GEO и AEO: частые вопросы",
      items: [
        { question: "Как рассчитать окупаемость SEO (ROI)?", answer: "Из прибыли от новых клиентов вычтите расходы на SEO, разделите на эти расходы и умножьте на 100%. Берите прибыль: по выручке любой расчёт выглядит лучше, чем есть." },
        { question: "Окупается ли SEO в малом бизнесе?", answer: "Да, если клиент приносит заметную прибыль или возвращается. Чем больше прибыль с клиента, тем меньше новых клиентов нужно для окупаемости. Калькулятор покажет ваше число." },
        { question: "Через сколько окупится SEO?", answer: "Новые страницы обычно поднимаются в поиске за два–четыре месяца, поэтому сначала SEO работает в минус. Калькулятор называет месяц, с которого вложения возвращаются, и показывает прибыль после него." },
        { question: "Окупаются ли GEO и AEO отдельно от SEO?", answer: "ChatGPT, Perplexity и Gemini во многом опираются на те же страницы, что и поиск. Поэтому SEO, GEO и AEO я веду одной работой, и окупаемость считаю общую." },
      ],
    },
  },
};
