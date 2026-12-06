// Landing page fixture: pozycjonowanie strony hydraulika (PL), group
// «seo-for-plumbers». Stage 3 of the GSC marked-queries plan (06.12.2026):
// EN /seo-for-plumbers listed «create PL, RU» in the export; no PL phrase in
// it — the page uses how Poles search for the trade.
//
// Market version: awaria («pogotowie hydrauliczne», «hydraulik 24h»,
// «zalane mieszkanie»), usługi («udrażnianie kanalizacji», «wymiana pionów»,
// «biały montaż», «wymiana podgrzewacza»), prices per job; gas work only with
// uprawnienia (named generally, as on the electrician page); wspólnoty and
// spółdzielnie (piony), restauracje; insurance assistance jobs mentioned
// without naming insurers. Lead portals not named.
// Neighbours: /pl/pozycjonowanie-strony-firmy-osuszania-po-zalaniu,
// /pl/pozycjonowanie-strony-firmy-klimatyzacyjnej (heating, heat pumps),
// /pl/pozycjonowanie-strony-zlotej-raczki.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const seoForPlumbersPl = {
  lang: "pl",
  group: "seo-for-plumbers",
  slug: "pozycjonowanie-strony-hydraulika",
  title: "Pozycjonowanie strony hydraulika",
  heading: "Pozycjonowanie strony hydraulika i firmy hydraulicznej",
  excerpt:
    "Zajmuję się pozycjonowaniem stron hydraulików i firm hydraulicznych: podstrony awarii i usług — od pogotowia hydraulicznego po udrażnianie kanalizacji i wymianę pionów — ceny na stronie, wizytówka Google i widoczność w odpowiedziach AI, mierzone w telefonach i zleceniach.",
  seo: {
    metaTitle: "Pozycjonowanie strony hydraulika — Google, mapa i AI",
    metaDescription:
      "SEO dla hydraulików: pogotowie hydrauliczne, udrażnianie kanalizacji, wymiana pionów, biały montaż, ceny na stronie, wizytówka Google, AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Hydraulicy i firmy hydrauliczne", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Hydraulik w pobliżu", "Pogotowie hydrauliczne 24h", "Udrażnianie kanalizacji", "Wymiana pionów"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony hydraulika i wizytówki Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony awarii i usług, ceny, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony hydraulika lub firmy hydraulicznej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony hydraulika?",
      answer: "Pozycjonowanie strony hydraulika obejmuje podstronę pogotowia hydraulicznego z telefonem na górze, podstrony usług — udrażniania kanalizacji, wymiany pionów, białego montażu, podgrzewaczy — z cenami, osobną część dla wspólnot i firm, wizytówkę Google z obszarem działania i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "phone", title: "Pogotowie hydrauliczne", text: "Telefon na górze, czas dojazdu, godziny" },
        { _key: k("o"), iconName: "layers", title: "Podstrona każdej usługi", text: "Kanalizacja, piony, biały montaż, podgrzewacze" },
        { _key: k("o"), iconName: "credit-card", title: "Ceny usług na stronie", text: "Widełki z informacją, co obejmują" },
        { _key: k("o"), iconName: "users", title: "Wspólnoty, spółdzielnie i firmy", text: "Zlecenia, które wracają" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google i obszar działania", text: "„Hydraulik w pobliżu” i dzielnice" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Usługi i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony hydraulika", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie hydraulika", value: "od 3500 zł / mies.", note: "podstrony, mapa, opinie, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: lokalne firmy usługowe, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm usługowych, które zdobywają klientów z wyszukiwarki, map i opinii — ta sama praca, której potrzebuje hydraulik: podstrony usług, mocna wizytówka Google i raporty w telefonach i zleceniach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "tyre-storage-landing-page-with-editable-seo",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony hydraulika",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Skąd dziś przychodzą zlecenia?", options: ["Z poleceń", "Z Google", "Z portali ze zleceniami", "Od zarządców i wspólnot"] },
        { _key: k("z"), question: "Których prac chcecie więcej?", options: ["Pogotowie i awarie", "Kanalizacja i udrażnianie", "Instalacje i remonty łazienek", "Zlecenia dla wspólnot i firm"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron hydraulików i firm hydraulicznych: strona, wizytówka Google i dane o wyszukiwaniach w Waszym mieście. Wynik liczę w telefonach i zleceniach: pęknięta rura w sobotę w nocy, zatkana kanalizacja w restauracji, wymiana pionów w bloku, nowa łazienka do podłączenia."),

        h2("Pozycjonowanie strony hydraulika: awaria, usługa i remont to trzy różne wyszukiwania"),
        p("Klienci hydraulika szukają w trzech sytuacjach i każda potrzebuje innej podstrony:"),
        li("awaria — „pogotowie hydrauliczne”, „hydraulik 24h [miasto]”, „pękła rura co robić”, „zalane mieszkanie”"),
        li("usługa — „udrażnianie kanalizacji”, „przepychanie rur cena”, „wymiana podgrzewacza wody”, „naprawa spłuczki”"),
        li("remont — „biały montaż cena”, „instalacja wodno-kanalizacyjna w łazience”, „wymiana pionów w bloku”"),
        p("Jedna podstrona „Usługi hydrauliczne” nie wygrywa żadnego z nich. Sprawdzam frazy w danych wyszukiwania dla Waszego miasta i wybieram te, które strona realnie może wygrać."),

        h2("Pogotowie hydrauliczne: podstrona na wyszukiwania w nocy i w weekend"),
        p("Wyszukiwania awaryjne są krótkie, robione na telefonie i często w nocy. Rozstrzyga je mapa i to, czy podstrona od razu odpowiada na trzy pytania: czy przyjedziecie teraz, jak szybko i ile to kosztuje."),
        li("numer telefonu jako pierwszy element, przypięty na każdej podstronie"),
        li("godziny pogotowia i realny czas dojazdu w Waszym obszarze"),
        li("dopłata za noc i święta zapisana tekstem"),
        li("co zrobić przed przyjazdem: gdzie zakręcić wodę, jak zabezpieczyć mieszkanie"),
        p(
          "Po zalaniu klient często potrzebuje jeszcze osuszania. Firmy, które się tym zajmują, mają osobną stronę: ",
          link("pozycjonowanie strony firmy osuszania po zalaniu", "/pl/pozycjonowanie-strony-firmy-osuszania-po-zalaniu"),
          ".",
        ),

        h2("Podstrony usług hydraulicznych: kanalizacja, piony, biały montaż i podgrzewacze"),
        p("Każda usługa, której chcecie więcej, dostaje własną podstronę: na czym polega, ile trwa, od czego zależy cena i przykład realizacji z Waszego miasta."),
        h3("Udrażnianie kanalizacji i czyszczenie rur"),
        p("Jedno z najczęstszych zleceń. Podstrona mówi, jakim sprzętem pracujecie, czy robicie inspekcję kamerą, ile kosztuje przepchanie odpływu, a ile czyszczenie całego pionu."),
        h3("Wymiana pionów i instalacji w blokach"),
        p("Wymiany pionów zlecają zwykle wspólnoty i spółdzielnie, a mieszkańcy szukają informacji, jak to wygląda i ile potrwa. Podstrona z realizacjami w blokach trafia do zarządcy, który porównuje wykonawców."),
        h3("Biały montaż i instalacje w łazience"),
        p("Montaż umywalki, wanny, kabiny, WC podwieszanego czy baterii to zlecenia, które klienci porównują ceną. Widełki zapisane tekstem przyciągają tych, którzy u konkurencji ceny nie znaleźli."),

        h2("Prace gazowe, uprawnienia i granica usług hydraulika"),
        p(
          "Prace przy instalacjach gazowych wymagają uprawnień. Jeśli je macie, napiszcie to na stronie i w wizytówce; jeśli nie, napiszcie, czego nie wykonujecie — to odsiewa zbędne telefony i buduje zaufanie. Montaż kotłów, pomp ciepła i klimatyzacji to osobny rynek, opisany na stronie ",
          link("pozycjonowanie strony firmy klimatyzacyjnej i grzewczej", "/pl/pozycjonowanie-strony-firmy-klimatyzacyjnej"),
          ".",
        ),

        h2("Hydraulik dla wspólnot, spółdzielni, restauracji i firm"),
        p("Zlecenia od wspólnot mieszkaniowych, spółdzielni, zarządców, restauracji i biur to inne wyszukiwania i inna decyzja: umowa serwisowa, czas reakcji, faktura, dokumentacja i referencje. Podstrona prac dla firm pokazuje realizacje tej skali i to, jak wygląda współpraca, a nie cenę przepchania odpływu."),
        p("Część zleceń przychodzi też przez firmy assistance ubezpieczycieli. Jeśli z nimi współpracujecie, warto to napisać — klient po zalaniu często pyta, czy wykonawca rozliczy się z ubezpieczycielem."),

        h2("Hydraulik w pobliżu: wizytówka Google i lokalne pozycjonowanie hydraulika"),
        p(
          "Przy „hydraulik [dzielnica]” i „hydraulik w pobliżu” o większości telefonów decyduje mapa. Wizytówka potrzebuje właściwej kategorii, obszaru działania zamiast domowego adresu, listy usług, godzin z informacją o pogotowiu i zdjęć z realizacji podpisanych rodzajem pracy. Opinie, które wymieniają usługę — „udrażnianie kanalizacji, Wola” — pomagają pojawiać się właśnie na nią. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Strona internetowa dla hydraulika i pozycjonowanie: od czego zacząć"),
        p(
          "Strona z podstronami usług, szybka na telefonie i z numerem zawsze na wierzchu to podstawa, bez której pozycjonowanie się nie zaczyna. Strony też buduję; jeśli obecna nie nadaje się do pracy, napiszę to w audycie. Portale ze zleceniami dają szybkie telefony, ale za zlecenia płacicie albo konkurujecie ceną; własna strona i wizytówka zostają Wasze. Złote rączki, które robią drobne naprawy w mieszkaniach, mają osobną stronę: ",
          link("pozycjonowanie strony złotej rączki", "/pl/pozycjonowanie-strony-zlotej-raczki"),
          ".",
        ),

        h2("Hydraulik w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Coraz więcej osób pyta ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „ile kosztuje udrożnienie kanalizacji w bloku” albo „hydraulik na Mokotowie, który przyjedzie w niedzielę”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić. Dla hydraulika optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("usługi, obszar działania, godziny pogotowia i ceny zapisane tekstem"),
        li("uprawnienia, ubezpieczenie i gwarancję na stronie, nie tylko w rozmowie"),
        li("dane strukturalne firmy hydraulicznej z usługami"),
        li("te same dane na stronie, w wizytówce Google i w katalogach firm"),
        p(
          "Sprawdzam, jak asystenci opisują firmę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony hydraulika"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony pogotowia i usług, ceny, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie hydraulika albo firmy hydraulicznej — nowe podstrony, mapa i opinie, widoczność w AI i raporty z telefonów: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Hydraulik pracujący sam w średnim mieście często dostaje większość efektu z audytu, wizytówki i kilku mocnych podstron. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony hydraulika: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony hydraulika?", "Audyt strony i wizytówki Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie firmy."],
          ["Ile trwa pozycjonowanie hydraulika?", "Poprawki w wizytówce i na istniejących podstronach bywają widoczne po kilku tygodniach. Nowe podstrony usług zwykle potrzebują dwóch do czterech miesięcy, w dużych miastach dłużej."],
          ["Czy podawać ceny usług hydraulicznych na stronie?", "Tak, choćby jako widełki z informacją, co obejmują, i z dopłatą za noc i święta. Klienci szukają usług razem z ceną, a asystenci AI chętnie cytują ceny zapisane tekstem."],
          ["Jak pojawić się na „pogotowie hydrauliczne”?", "Tylko jeśli naprawdę przyjeżdżacie w nocy i w weekend: godziny w wizytówce, osobna podstrona pogotowia z telefonem na górze i realnym czasem dojazdu. Obietnica dostępności bez pokrycia kończy się opiniami, które zostają na lata."],
          ["Czy hydraulik bez lokalu może mieć wizytówkę Google?", "Tak, jako firma z obszarem działania. Adres domowy można ukryć, jeśli nie przyjmujecie klientów na miejscu."],
          ["Czy warto mieć osobną podstronę dla wspólnot i spółdzielni?", "Tak, jeśli chcecie zleceń, które wracają. Zarządca pyta o umowę serwisową, czas reakcji, fakturę i referencje, a strona dla właścicieli mieszkań na to nie odpowiada."],
          ["Czy klienci znajdą hydraulika przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: usługi, obszar działania, godziny pogotowia i ceny zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz z hydraulikami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym mieście."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony hydraulika: co mi wysłać"),
        p(
          "Wyślijcie nazwę firmy, link do strony i wizytówki Google, miasto i obszar działania, godziny pogotowia i usługi, których chcecie więcej. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
