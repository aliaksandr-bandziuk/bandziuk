// Landing page fixture: pozycjonowanie strony elektryka (PL), group
// «seo-for-electricians». Stage 3 of the GSC marked-queries plan (06.12.2026):
// EN /seo-for-electricians had no PL version; marked PL phrases
// «pozycjonowanie strony elektryka» and «strona internetowa dla elektryka»
// (demand 0 — owner's rule «make the translation and watch»). The second
// phrase goes into text here; a PL design page is a later batch.
//
// Market version for Polish electricians: searches split into awaria
// («pogotowie elektryczne», «elektryk 24h»), remont («wymiana instalacji
// elektrycznej w bloku cena», «cena za punkt elektryczny», «podłączenie płyty
// indukcyjnej») and obowiązki / inwestycje («pomiary elektryczne», przegląd
// co 5 lat — Prawo budowlane art. 62, wallbox, PV). Trust: świadectwo
// kwalifikacyjne grupy 1 (potocznie «uprawnienia SEP»), E/D, OC. Lead portals
// are not named.
//
// Cannibalisation: PV companies → /pl/pozycjonowanie-strony-firmy-
// fotowoltaicznej; general construction → /pl/pozycjonowanie-strony-firmy-
// budowlanej.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const seoForElectriciansPl = {
  lang: "pl",
  group: "seo-for-electricians",
  slug: "pozycjonowanie-strony-elektryka",
  title: "Pozycjonowanie strony elektryka",
  heading: "Pozycjonowanie strony elektryka i firmy elektroinstalacyjnej",
  excerpt:
    "Zajmuję się pozycjonowaniem stron elektryków i firm elektroinstalacyjnych: podstrony usług — od pogotowia elektrycznego po pomiary i wymianę instalacji — wizytówka Google, uprawnienia zapisane tekstem i widoczność w odpowiedziach AI, mierzone w telefonach i zleceniach.",
  seo: {
    metaTitle: "Pozycjonowanie strony elektryka — Google, mapa i AI",
    metaDescription:
      "SEO dla elektryków: elektryk [miasto], pogotowie elektryczne, pomiary, wymiana instalacji, wallbox, wizytówka Google i odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Elektrycy i firmy elektroinstalacyjne", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Elektryk w pobliżu", "Pogotowie elektryczne", "Pomiary elektryczne", "Montaż wallboxa"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony elektryka i wizytówki Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony usług elektrycznych, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony elektryka lub firmy elektroinstalacyjnej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony elektryka?",
      answer: "Pozycjonowanie strony elektryka obejmuje frazy, którymi klienci szukają elektryka w Waszym mieście, podstronę każdej usługi — pogotowia, wymiany instalacji, pomiarów, wallboxów — wizytówkę Google z obszarem działania, uprawnienia i ubezpieczenie zapisane tekstem oraz fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "search", title: "Frazy, którymi szukają klienci w Waszym mieście", text: "Pogotowie, pomiary, wymiana instalacji" },
        { _key: k("o"), iconName: "layers", title: "Podstrona każdej usługi elektrycznej", text: "Instalacje, pomiary, wallbox, rozdzielnice" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google i obszar działania", text: "„Elektryk w pobliżu” i dzielnice" },
        { _key: k("o"), iconName: "shield-check", title: "Uprawnienia i ubezpieczenie tekstem", text: "Świadectwo kwalifikacyjne, OC, gwarancja" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Usługi i ceny do zacytowania" },
        { _key: k("o"), iconName: "trending-up", title: "Raport w telefonach i zleceniach", text: "Awarie i wyceny liczone osobno" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony elektryka", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie strony elektryka", value: "od 3500 zł / mies.", note: "podstrony, mapa, opinie, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: lokalne firmy usługowe, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm usługowych, które zdobywają klientów z wyszukiwarki, map i opinii — ta sama praca, której potrzebuje elektryk: podstrony usług, mocna wizytówka Google i raporty w telefonach i zleceniach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "tyre-storage-landing-page-with-editable-seo",
        "architecture-website-rebuild-and-seo-scan",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony elektryka",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Skąd dziś przychodzą zlecenia?", options: ["Z poleceń i od firm budowlanych", "Z Google", "Z portali ze zleceniami", "Trudno powiedzieć"] },
        { _key: k("z"), question: "Których prac chcecie więcej?", options: ["Instalacje w domach i mieszkaniach", "Prace dla firm i wspólnot", "Pomiary i przeglądy", "Wallboxy i fotowoltaika"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron elektryków, firm elektroinstalacyjnych i elektryków pracujących na własny rachunek: strona, wizytówka Google i dane o wyszukiwaniach w Waszym mieście. Wynik liczę w telefonach i zleceniach: awaria w niedzielę wieczorem, wymiana instalacji w mieszkaniu z lat siedemdziesiątych, pomiary przed odbiorem, wallbox w garażu."),

        h2("Pozycjonowanie strony elektryka: awaria, remont i nowa instalacja to trzy różne wyszukiwania"),
        p("Klienci elektryka szukają w trzech sytuacjach i każda potrzebuje innej podstrony:"),
        li("awaria — „pogotowie elektryczne”, „elektryk 24h [miasto]”, „wybija bezpiecznik co robić”"),
        li("remont — „wymiana instalacji elektrycznej w bloku cena”, „cena za punkt elektryczny”, „podłączenie płyty indukcyjnej”"),
        li("obowiązki i inwestycje — „pomiary elektryczne”, „przegląd instalacji elektrycznej co 5 lat”, „montaż wallboxa”, „instalacja elektryczna w nowym domu”"),
        p("Jedna podstrona „Usługi elektryczne” nie wygrywa żadnego z tych wyszukiwań. Sprawdzam frazy w danych wyszukiwania dla Waszego miasta i wybieram te, które strona realnie może wygrać."),

        h2("Elektryk w pobliżu: wizytówka Google i lokalne pozycjonowanie elektryka"),
        p("Przy „elektryk [dzielnica]” i „elektryk w pobliżu” o większości telefonów decyduje mapa. Wizytówka potrzebuje właściwej kategorii głównej, obszaru działania zamiast domowego adresu, jeśli nie przyjmujecie klientów na miejscu, listy usług, godzin z informacją o pogotowiu i zdjęć z realizacji podpisanych rodzajem pracy."),
        p(
          "Mechanika map i opinii dla firm usługowych jest szerzej opisana na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Podstrony usług elektrycznych: instalacje, pomiary, wallbox i rozdzielnice"),
        p("Każda usługa, której chcecie więcej, dostaje własną podstronę: zakres prac, czas, od czego zależy cena i przykład realizacji z Waszego miasta."),
        h3("Wymiana instalacji elektrycznej w mieszkaniu i w domu"),
        p("To najdroższe i najczęściej porównywane zlecenie. Klienci szukają ceny za punkt elektryczny i za całe mieszkanie, więc widełki zapisane tekstem — z informacją, co obejmują: bruzdowanie, tynkowanie, rozdzielnicę, pomiary — przyciągają tych, którzy u konkurencji ceny nie znaleźli."),
        h3("Pomiary elektryczne i okresowe przeglądy instalacji"),
        p("Prawo budowlane wymaga kontroli instalacji elektrycznej co najmniej raz na pięć lat, więc zarządcy budynków, wspólnoty i firmy szukają wykonawcy regularnie. Podstrona mówi, jakie pomiary wykonujecie, kto podpisuje protokół, ile to trwa i ile kosztuje."),
        h3("Wallbox, fotowoltaika i pompy ciepła: podłączenia, których szuka się coraz częściej"),
        p(
          "Montaż ładowarki do samochodu elektrycznego, podłączenie instalacji fotowoltaicznej czy pompy ciepła to osobne wyszukiwania z klientem gotowym do zlecenia. Firmy, które same sprzedają i montują fotowoltaikę, mają osobną stronę: ",
          link("pozycjonowanie strony firmy fotowoltaicznej", "/pl/pozycjonowanie-strony-firmy-fotowoltaicznej"),
          ".",
        ),

        h2("Uprawnienia elektryczne, ubezpieczenie i opinie: sygnały zaufania w SEO elektryka"),
        p("Klient wpuszcza elektryka do domu i do rozdzielnicy, więc sprawdza, komu. Świadectwo kwalifikacyjne grupy 1 (potocznie „uprawnienia SEP”) z zakresem E i D, OC działalności i gwarancja na prace zapisane tekstem na stronie i w wizytówce odpowiadają na pytanie, zanim padnie, i są faktami, które asystent AI może powtórzyć."),
        p("Opinie przesuwają firmę w górę mapy. Najlepiej działa krótka wiadomość z linkiem po każdym zleceniu, wysyłana do wszystkich klientów. Opinie, które wymieniają usługę — „wymiana instalacji w bloku na Mokotowie” — pomagają pojawiać się właśnie na tę usługę. Kupowanie opinii łamie zasady Google."),

        h2("Elektryk dla firm, wspólnot i deweloperów: osobne podstrony prac komercyjnych"),
        p("Zlecenia od firm, wspólnot mieszkaniowych, zarządców nieruchomości i deweloperów to inne wyszukiwania i inna decyzja: referencje, terminy, dokumentacja powykonawcza, faktura VAT i umowa. Podstrona prac komercyjnych pokazuje realizacje tej skali i to, jak wygląda współpraca, a nie cenę za punkt."),

        h2("Strona internetowa dla elektryka a pozycjonowanie: od czego zacząć"),
        p("Wielu elektryków zaczyna od pytania o stronę internetową dla elektryka. Strona z podstronami usług, szybka na telefonie i z numerem zawsze na wierzchu to podstawa, bez której pozycjonowanie się nie zaczyna. Strony też buduję; jeśli obecna nie nadaje się do pracy, napiszę to w audycie."),
        p(
          "Portale ze zleceniami dają szybkie telefony, ale za zlecenia płacicie albo konkurujecie ceną z innymi wykonawcami. Własna strona i wizytówka zostają Wasze. Elektrycy pracujący przy większych budowach mogą zajrzeć też na stronę ",
          link("pozycjonowanie strony firmy budowlanej", "/pl/pozycjonowanie-strony-firmy-budowlanej"),
          ".",
        ),

        h2("Elektryk w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Coraz więcej osób pyta ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „ile kosztuje wymiana instalacji elektrycznej w mieszkaniu 50 m²” albo „elektryk w Poznaniu, który zamontuje wallbox”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić. Dla elektryka optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("usługi, obszar działania, godziny pogotowia i ceny zapisane tekstem"),
        li("uprawnienia, ubezpieczenie i gwarancję na stronie, nie tylko w rozmowie"),
        li("dane strukturalne firmy elektroinstalacyjnej z usługami"),
        li("te same dane na stronie, w wizytówce Google i w katalogach firm"),
        p(
          "Sprawdzam, jak asystenci opisują firmę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony elektryka"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony usług, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie elektryka albo firmy elektroinstalacyjnej — nowe podstrony, mapa i opinie, widoczność w AI i raporty z telefonów: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Elektryk pracujący sam w średnim mieście często dostaje większość efektu z audytu, wizytówki i kilku mocnych podstron. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony elektryka: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony elektryka?", "Audyt strony i wizytówki Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie firmy."],
          ["Ile trwa pozycjonowanie elektryka?", "Poprawki w wizytówce i na istniejących podstronach bywają widoczne po kilku tygodniach. Nowe podstrony usług zwykle potrzebują dwóch do czterech miesięcy, w dużych miastach dłużej."],
          ["Czy podawać ceny usług elektrycznych na stronie?", "Tak, choćby jako widełki z informacją, co obejmują. Klienci szukają usług razem z ceną, a asystenci AI chętnie cytują ceny zapisane tekstem."],
          ["Jak pojawić się na „elektryk w pobliżu”?", "Przez wizytówkę Google: właściwa kategoria, obszar działania, usługi, prawdziwe godziny, zdjęcia z realizacji i regularne opinie. Strona z podstronami usług i dzielnic wzmacnia wizytówkę."],
          ["Czy elektryk bez lokalu może mieć wizytówkę Google?", "Tak, jako firma z obszarem działania. Adres domowy można ukryć, jeśli nie przyjmujecie klientów na miejscu; wizytówka pokazuje wtedy obszar, w którym pracujecie."],
          ["Czy potrzebuję strony, skoro mam profil na portalach ze zleceniami?", "Portale dają telefony od razu, ale nie budują niczego, co zostaje Wasze. Własna strona i wizytówka przynoszą zlecenia bez prowizji i bez konkurowania ceną w tej samej liście."],
          ["Czy klienci znajdą elektryka przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: usługi, obszar działania, uprawnienia i ceny zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać, więc cennik na obrazku wyłącza firmę z odpowiedzi."],
          ["Czy pracujesz z elektrykami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym mieście."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony elektryka: co mi wysłać"),
        p(
          "Wyślijcie nazwę firmy, link do strony i wizytówki Google, miasto i obszar działania oraz usługi, których chcecie więcej. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
