// Landing page fixture: pozycjonowanie strony agencji ślubnej i wedding
// plannera (PL), group «wedding-planner-seo». Stage 3 of the GSC marked-queries
// plan (06.12.2026), batch 7b: EN /seo-for-wedding-planners listed «create PL,
// RU»; no measured PL phrase — the page uses Polish words: «wedding planner
// [miasto]», «konsultantka ślubna», «agencja ślubna», «organizacja wesela»,
// «koordynator ślubu w dniu wesela», «ile kosztuje wedding planner», «ślub za
// granicą», «ślub w plenerze».
// Spine as on EN: the couple buys once and does not know what the service is
// (definitional pages and package tiers win enquiries); destination weddings
// are international SEO; pages are published for next season. Venues,
// directories and capacity kept short (they are spines elsewhere on the site).
// Neighbours: /pl/pozycjonowanie-strony-fotografa,
// /pl/pozycjonowanie-strony-kwiaciarni,
// /pl/pozycjonowanie-strony-firmy-cateringowej.
// Owner's rules: every SEO page covers AI search (GEO, AEO); no invented
// numbers; never say there are no clients from the trade; no directory names.
import { p, h2, h3, li, link, k } from "./pt";

export const weddingPlannerSeoPl = {
  lang: "pl",
  group: "wedding-planner-seo",
  slug: "pozycjonowanie-strony-agencji-slubnej",
  title: "Pozycjonowanie strony agencji ślubnej",
  heading: "Pozycjonowanie strony agencji ślubnej i wedding plannera: jak znajdzie Was para, która nigdy nie zatrudniała konsultantki",
  excerpt:
    "Zajmuję się pozycjonowaniem stron agencji ślubnych, wedding plannerów i konsultantek ślubnych: podstrony, które wyjaśniają, czym jest organizacja wesela i koordynacja w dniu ślubu, pakiety z cenami, ślub za granicą, sezon rezerwacji i widoczność w odpowiedziach AI — mierzone w zapytaniach par.",
  seo: {
    metaTitle: "Pozycjonowanie strony agencji ślubnej i wedding plannera",
    metaDescription:
      "SEO dla wedding plannera: usługi i pakiety, koordynacja w dniu ślubu, ślub za granicą, ślub w plenerze, sezon rezerwacji, AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Agencje ślubne i wedding plannerzy", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Wedding planner w moim mieście", "Ile kosztuje organizacja wesela", "Koordynator w dniu ślubu", "Ślub za granicą"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony agencji ślubnej lub wedding plannera", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony usług i pakietów, ceny, ślub za granicą, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony agencji ślubnej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony agencji ślubnej?",
      answer: "Pozycjonowanie strony agencji ślubnej obejmuje podstrony, które wyjaśniają, co to jest pełna organizacja wesela, częściowa organizacja i koordynacja w dniu ślubu, pakiety z cenami, podstrony ślubu za granicą w językach par, publikację treści przed sezonem rezerwacji, wizytówkę Google i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "file-text", title: "Czym jest wedding planner", text: "Para kupuje tę usługę pierwszy raz" },
        { _key: k("o"), iconName: "credit-card", title: "Pakiety z cenami", text: "Para zgaduje, i zgaduje za wysoko" },
        { _key: k("o"), iconName: "globe", title: "Ślub za granicą", text: "Pozycjonowanie międzynarodowe, nie lokalne" },
        { _key: k("o"), iconName: "calendar", title: "Treści na przyszły sezon", text: "Pary rezerwują z wyprzedzeniem" },
        { _key: k("o"), iconName: "map-pin", title: "Sale, regiony i wizytówka", text: "Tam, gdzie naprawdę pracujecie" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Usługi i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony agencji ślubnej", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie agencji ślubnej", value: "od 3500 zł / mies.", note: "podstrony, języki, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony wielojęzyczne i usługi premium, nad którymi pracowałem",
      subtitle:
        "Wielojęzyczne serwisy i strony usług, które sprzedają zaufanie klientom z różnych krajów — ta sama praca, której potrzebuje agencja ślubna: jasno opisana usługa, ceny i wersje językowe, które wyszukiwarka rozumie.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "full-multilingual-website-development-and-seo-for-student-services",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "seo-case-study-education-agency",
        "consultant-website-design-retail-analytics",
        "renovation-and-investment-website-with-premium-design",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony agencji ślubnej",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie — i za jaką stałą cenę.",
      contextLabel: "Nazwa agencji albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakie wesela organizujecie?", options: ["W Polsce", "Za granicą", "Dla par z zagranicy w Polsce", "Wszystkie"] },
        { _key: k("z"), question: "Czego chcecie więcej?", options: ["Pełnej organizacji", "Koordynacji w dniu ślubu", "Ślubów za granicą", "Wyższych budżetów"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron agencji ślubnych, wedding plannerów i konsultantek ślubnych: audyt, poprawki w kodzie i tekstach oraz comiesięczny raport z zapytań par."),

        h2("Pozycjonowanie strony agencji ślubnej: klientka kupuje tę usługę pierwszy raz"),
        p("Prawie każda inna firma sprzedaje komuś, kto już kiedyś kupował. Wedding planner nie. Para kupuje tę usługę raz, nie zna cen, nie zna słów, którymi opisuje się jej rodzaje, i nie potrafi porównać dwunastu pięknych wesel z jednego portfolio z dwunastoma z drugiego."),
        p("Wniosek jest nieoczywisty: zapytania przynoszą nie galerie, tylko podstrony, które wyjaśniają usługę. Pary często myślą, że opiekun sali zrobi to samo co konsultantka, że wedding planner jest tylko dla bardzo dużych budżetów albo że kosztuje procent, który same wymyśliły. Każde z tych przekonań to podstrona:"),
        li("co obejmuje pełna organizacja wesela, miesiąc po miesiącu, i od kiedy zaczynacie"),
        li("co znaczy częściowa organizacja, bo każda agencja definiuje ją inaczej"),
        li("czym jest koordynacja w dniu ślubu i czym nie jest"),
        li("co robi opiekun sali, a czego nie robi — bez umniejszania jego pracy"),
        li("ile wesel bierzecie w roku, co mówi parze, czy dostanie Was osobiście"),
        li("komu konsultantka ślubna nie jest potrzebna — ta podstrona buduje najwięcej zaufania"),

        h3("Ile kosztuje wedding planner: pakiety z cenami na stronie"),
        p("Najczęstsze pytanie w tej branży to cena, a większość agencji odpowiada na nie formularzem. Para zgaduje kwotę, zwykle za niską albo tak wysoką, że w ogóle nie pisze. Pakiety z realnymi cenami — od ilu zaczyna się koordynacja w dniu ślubu, ile kosztuje częściowa, a ile pełna organizacja dla wesela danej wielkości — odsiewają zapytania, których nie obsłużycie, i dają wyszukiwarce i asystentom kwotę do zacytowania."),

        h2("Ślub za granicą: to pozycjonowanie międzynarodowe, nie lokalne"),
        p("Jeśli organizujecie śluby we Włoszech, Grecji czy Portugalii albo wesela w Polsce dla par mieszkających za granicą, wyszukiwanie nie odbywa się tam, gdzie jest wesele. Para w jednym kraju szuka w swoim języku kogoś, kto zorganizuje ślub w innym. Podstrona, która do niej dociera, musi istnieć w tym języku, być skierowana do tego kraju i odpowiadać na pytania o ślub za granicą: dokumenty, terminy, ceremonia cywilna czy symboliczna."),
        p(
          "To inna praca techniczna niż wyszukiwanie lokalne: wersje językowe, ich oznaczenie dla wyszukiwarek i kraj, do którego kieruje każda z nich. Większość stron agencji kończy na przetłumaczeniu jednej podstrony. Opisuję to na stronie ",
          link("SEO międzynarodowe", "/pl/oferty/seo-miedzynarodowe"),
          ". To największa szansa w tej branży: ślub za granicą to największy projekt i najmniejsza konkurencja w wynikach.",
        ),

        h2("Treści agencji ślubnej publikuje się na przyszły sezon, a nie na obecny"),
        p("Pary rezerwują konsultantkę z dużym wyprzedzeniem, więc podstrona opublikowana wiosną nie konkuruje o to lato, tylko o następne. Dlatego harmonogram jest ważniejszy niż liczba tekstów: podstrony pisane w spokojnych miesiącach dojrzewają na sezon zapytań. Kto zaczyna w szczycie sezonu, powinien liczyć efekt rok później — i wolę to powiedzieć na początku."),

        h3("Sale, regiony, katalogi ślubne i wielkość kalendarza"),
        p("Jeśli pracujecie wielokrotnie w konkretnych salach albo regionie, podstrony o nich są konkretne i prawie bez konkurencji — pod warunkiem, że naprawdę znacie miejsce: logistykę, noclegi gości, pogodę we wrześniu. To samo dotyczy ślubu cywilnego w plenerze, o który pary często pytają."),
        p(
          "Katalogi ślubne przynoszą zapytania, ale pokazują Was obok konkurencji. Wyszukiwanie przyprowadza parę, która szuka właśnie Was. I to biznes z sufitem: jeśli sezon jest pełny, warto pracować nad wyższą ceną i ślubami za granicą, a nie nad większym ruchem. Wizytówkę Google i lokalne podstawy opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ", a podwykonawców, których polecacie parom, na stronach ",
          link("pozycjonowanie strony fotografa", "/pl/pozycjonowanie-strony-fotografa"),
          ", ",
          link("pozycjonowanie strony kwiaciarni", "/pl/pozycjonowanie-strony-kwiaciarni"),
          " i ",
          link("pozycjonowanie strony firmy cateringowej", "/pl/pozycjonowanie-strony-firmy-cateringowej"),
          ".",
        ),

        h2("Agencja ślubna w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Pytanie „ile kosztuje wedding planner na wesele na 100 osób pod Krakowem i kogo polecasz” coraz częściej trafia do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google. Dla agencji ślubnej optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("rodzaje usług i pakiety z cenami zapisane tekstem"),
        li("region, języki i śluby za granicą opisane wprost"),
        li("dane strukturalne agencji z usługami"),
        li("te same dane na stronie, w wizytówce Google i w katalogach"),
        p(
          "Sprawdzam, jak asystenci opisują agencję przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony agencji ślubnej"),
        li("Audyt SEO strony: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony usług i pakietów, ceny, podstrony ślubu za granicą, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie agencji ślubnej — nowe podstrony przed sezonem, wersje językowe, widoczność w AI i raporty z zapytań: od 3500 zł miesięcznie."),
        p(
          "Konsultantce pracującej samodzielnie często wystarczy audyt i kilka podstron, które wyjaśniają usługę i ceny. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony agencji ślubnej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony agencji ślubnej?", "Audyt strony kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Stałą cenę podaję po krótkim opisie agencji."],
          ["Czy pisać na stronie, ile kosztuje wedding planner?", "Tak, w pakietach z kwotą „od” i informacją, co ją zmienia. Para i tak zgaduje, a zgadywanie kończy się brakiem zapytania. Asystenci AI cytują ceny zapisane tekstem."],
          ["Czy galeria wesel nie wystarczy?", "Galeria pokazuje, że umiecie. Zapytania przynoszą podstrony, które wyjaśniają, co dokładnie robicie, ile to kosztuje i czym różni się od opiekuna sali, bo para kupuje tę usługę pierwszy raz."],
          ["Kiedy zacząć pozycjonowanie agencji ślubnej?", "Najlepiej poza sezonem. Pary rezerwują z wyprzedzeniem, więc podstrony pisane jesienią i zimą pracują na sezon zapytań."],
          ["Jak docierać do par, które biorą ślub za granicą?", "Przez wersje językowe skierowane do konkretnych krajów i podstrony o ślubie za granicą, a nie przez jedną przetłumaczoną stronę. To pozycjonowanie międzynarodowe."],
          ["Czy katalogi ślubne zastąpią własną stronę?", "Nie. Katalogi dają zapytania, ale pokazują Was obok konkurencji. Własna strona przyprowadza parę, która szuka właśnie Was albo konkretnej usługi."],
          ["Czy ChatGPT poleci moją agencję ślubną?", "Coraz częściej, jeśli ma co zacytować: usługi, pakiety, ceny, region i języki zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz z agencjami spoza Warszawy?", "Tak, z całej Polski i z agencjami organizującymi śluby za granicą. Pozycjonowanie robię zdalnie, po polsku, angielsku i rosyjsku."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony agencji ślubnej: co mi wysłać"),
        p(
          "Wyślijcie nazwę agencji, link do strony i wizytówki Google, region, rodzaje usług z cenami i kraje, w których organizujecie śluby. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
