// Landing page fixture: Strona dla firmy produkcyjnej (PL), group
// «manufacturing-company». Rewrite of the existing old-template page on the
// landing template, same address. Same structure and facts as the EN fixture;
// old links kept: /pl/pozycjonowanie-strony-firmy-produkcyjnej,
// /pl/strona-katalogowa-z-filtrami.
import { p, h2, li, link, k } from "./pt";

export const manufacturingCompanyWebsitePl = {
  lang: "pl",
  group: "manufacturing-company",
  slug: "strona-dla-firmy-produkcyjnej",
  title: "Tworzenie strony dla firmy produkcyjnej",
  heading: "Tworzenie strony internetowej dla firmy produkcyjnej",
  excerpt:
    "Tworzę strony dla firm produkcyjnych: produkty opisane specyfikacją, karty techniczne do pobrania bez formularza, podstrona każdej technologii, certyfikaty tam, gdzie kwalifikują, zapytanie ofertowe z rysunkiem, które przychodzi kompletne, i wersje językowe dla rynków eksportowych.",
  seo: {
    metaTitle: "Strona dla firmy produkcyjnej ze specyfikacjami | Bandziuk",
    metaDescription:
      "Strona firmy produkcyjnej: specyfikacje, karty techniczne, technologie, certyfikaty, zapytanie ofertowe z rysunkiem, języki eksportowe, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Wyślij rysunek", "Tolerancje i materiały", "Karty techniczne bez formularza", "Certyfikat ISO 9001"],
  heroVisual: "site",
  heroSite: {
    tone: "steel",
    brand: "Steelbirch Parts",
    domain: "steelbirch.example",
    nav: ["Technologie", "Produkty", "Jakość"],
    navCta: "Zapytanie",
    title: "Obróbka CNC i detale z blachy według rysunku",
    subline: "Prototypy i serie ze stali, nierdzewki i aluminium. Wyślij rysunek i dostań wycenę.",
    phoneLine: "Wyślij rysunek",
    primary: "Wycena",
    secondary: "Karty",
    banner: "Eksport do Niemiec",
    bannerNote: "Wersja niemiecka i opiekun w Twoim języku",
    rows: ["Aluminium 6082 | ±0,02 mm", "Nierdzewka 304 | cięcie laserem"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona firmy produkcyjnej z podstronami technologii i produktów, dokumentacją i zapytaniem ofertowym, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona firmy produkcyjnej z katalogiem według specyfikacji, zapytaniem ofertowym z rysunkiem, certyfikatami i wersjami językowymi na eksport, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona firmy produkcyjnej?",
      answer: "Strona firmy produkcyjnej potrzebuje produktów opisanych specyfikacją, a nie przymiotnikami, dokumentacji technicznej do pobrania, podstrony każdej technologii i procesu, certyfikatów i norm podanych tam, gdzie sprawdzają je kupcy, zapytania ofertowego z rysunkiem i polami, od których zależy cena, oraz wersji w językach rynków eksportowych. Mniejsza strona kosztuje 3000–6000 zł, strona z katalogiem specyfikacji, zapytaniami ofertowymi i językami eksportowymi od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "file-text", title: "Produkty według specyfikacji", text: "Materiał, tolerancja, proces, norma" },
        { _key: k("o"), iconName: "file-search", title: "Otwarta dokumentacja", text: "Karty techniczne i rysunki bez formularza" },
        { _key: k("o"), iconName: "wrench", title: "Podstrona każdej technologii", text: "Obróbka, spawanie, malowanie, montaż" },
        { _key: k("o"), iconName: "badge-check", title: "Certyfikaty na miejscu", text: "ISO, CE i normy branżowe tam, gdzie kwalifikują" },
        { _key: k("o"), iconName: "list-checks", title: "Kompletne zapytania", text: "Rysunek, materiał, ilość, termin" },
        { _key: k("o"), iconName: "languages", title: "Języki eksportowe", text: "Niemiecki, angielski i Wasze inne rynki" },
      ],
      prices: [
        { _key: k("r"), label: "Strona firmy produkcyjnej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Katalog specyfikacji, zapytania, języki eksportowe", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: usługi techniczne, setki podstron i kilka rynków",
      subtitle:
        "Te strony radzą sobie z tym, z czym strona producenta: kupcy techniczni, którzy szukają po procesie i parametrze, wiele podstron, które muszą być szybkie, zapytania z plikami i kilka rynków. Firma od skanowania 3D przeszła od braku zapytań do zapytań co tydzień, gdy jej strona przeszła z kreatora no-code na WordPress z zachowaniem projektu; ma dziś ponad 750 stron docelowych, każda ładuje się w niecałą sekundę. Platforma na Cyprze działa w pięciu językach z danymi zasilanymi codziennie od deweloperów. Warszawska pracownia ma 68 podstron usług i formularz wyceny ze zdjęciami, strona firmy remontowo-inwestycyjnej ma w PageSpeed 96, 98, 100 i 100 w dwóch językach, a spam z formularzy na stronie nieruchomości spadł o 98% bez CAPTCHA.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "anti-spam-protection-for-website-forms",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla firmy produkcyjnej",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję struktury produktów i technologii, opis zapytań ofertowych i stałą cenę.",
      contextLabel: "Nazwa firmy lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co głównie sprzedajecie?", options: ["Własny asortyment", "Produkcję według rysunku", "Jedno i drugie", "Komponenty dla OEM"] },
        { _key: k("z"), question: "Na czym zależy Wam najbardziej?", options: ["Więcej zapytań ofertowych", "Kupcy z zagranicy", "Produkty w Google", "Dokumentacja do pobrania"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony dla firm produkcyjnych: produkcja kontraktowa i obróbka, przetwórstwo metali i tworzyw, producenci maszyn, komponentów i wyrobów budowlanych, firmy z własnym asortymentem i firmy produkujące według rysunku. Sam planuję strukturę, projektuję i programuję stronę, podłączam dane produktów i zapytania ofertowe, a potem oddaję panel do produktów i dokumentów, za cenę ustaloną przed startem prac."),

        h2("Strona internetowa dla firmy produkcyjnej: kupiec już wie, czego potrzebuje"),
        p("Kupiec techniczny nie przychodzi po to, żeby go przekonywać. Inżynier albo kupiec przychodzi z wymaganiem — materiał, tolerancja, proces, norma, ilość — i chce w niecałą minutę wiedzieć, czy je spełnicie. Większość stron producentów odpowiada na inne pytanie: kim jest firma, kiedy powstała, jakie ma wartości. Specyfikacja jest trzy kliknięcia dalej albo w katalogu PDF sprzed kilku lat. Stronę buduję odwrotnie: najpierw co robicie i w jakich parametrach, historia firmy potem."),

        h2("Podstrony produktów według specyfikacji: materiały, tolerancje, procesy"),
        p(
          "Każdy produkt albo rodzina produktów dostaje podstronę z tym, co porównuje kupiec: wymiary, materiały, tolerancje, obciążenia, wykończenia, spełniane normy i zastosowania. Specyfikacje są tabelami HTML, a nie obrazkami, więc da się je przeszukać, skopiować i przeczytać przez wyszukiwarki i AI. Asortyment z wieloma wariantami staje się katalogiem z filtrami według parametrów, opisanym na stronie ",
          link("strona katalogowa z filtrami", "/pl/strona-katalogowa-z-filtrami"),
          ".",
        ),

        h2("Dokumentacja techniczna i karty katalogowe bez formularza"),
        p("Zamknięcie kart technicznych za formularzem kontaktowym daje dane od kilku osób i wyklucza Was z porównania, które robią wszyscy pozostali. Karty techniczne, rysunki, pliki CAD, deklaracje zgodności i instrukcje montażu są do pobrania z podstrony produktu, każdy plik pod własnym adresem, żeby kupiec mógł wysłać link koledze. Gdy coś jest naprawdę poufne, trafia za logowanie dla klientów, a nie za formularz zbierający kontakty."),

        h2("Podstrony technologii: obróbka CNC, spawanie, malowanie, montaż"),
        p("Producenta kontraktowego wybiera się po procesie, a nie po nazwie. Kupcy szukają „obróbka CNC 5-osiowa”, „spawanie zrobotyzowane ram stalowych”, „malowanie proszkowe detali seryjnych”. Każda technologia dostaje podstronę z maszynami, polem obróbki, materiałami, wielkościami serii, utrzymywanymi tolerancjami i przykładami detali. Obsługiwane branże — motoryzacja, maszyny spożywcze, budownictwo — też mogą mieć własne podstrony, bo kupcy z każdej z nich pytają o ten sam proces inaczej."),

        h2("Certyfikaty i normy tam, gdzie Was kwalifikują"),
        p("ISO 9001, ISO 14001, IATF 16949, EN 1090, oznakowanie CE, atesty materiałowe: dla wielu kupców to one decydują, czy w ogóle bierze się Was pod uwagę. Należą na podstrony technologii i produktów, których dotyczą, z zakresem i datą ważności, a nie na jedną podstronę „jakość” w stopce. Audyt dostawcy często zaczyna się na stronie, a certyfikat, którego nie da się znaleźć, traktuje się jak brakujący."),

        h2("Zapytanie ofertowe z rysunkiem, które przychodzi kompletne"),
        p("Zapytanie „proszę o kontakt” zaczyna wymianę maili, zanim padnie jakakolwiek cena. Zapytanie ofertowe zbiera to, od czego zależy wycena: rysunek (PDF, STEP, DXF), materiał, ilość i wielkość serii, tolerancje, wykończenie powierzchni, termin i miejsce dostawy. Pliki trafiają do bezpiecznego magazynu razem ze zgłoszeniem, które zapisuje się na serwerze przed wysłaniem powiadomień, a spam jest zatrzymywany bez CAPTCHA. Dział handlowy dostaje zapytanie, które da się wycenić, a nie rozmowę do rozpoczęcia."),

        h2("Wersje językowe na rynki eksportowe"),
        p(
          "Wyszukiwanie techniczne odbywa się w języku kupca: niemiecki zaopatrzeniowiec szuka po niemiecku, niemieckimi terminami technicznymi. Każdy rynek eksportowy dostaje wersję z własnymi adresami i hreflang, terminologią sprawdzoną przez kogoś, kto zna branżę, jednostkami i normami w lokalnym użyciu oraz osobą kontaktową mówiącą w tym języku. Przetłumaczona strona główna z polskimi podstronami produktów za nią tego zapytania nie wygra. Metodę opisuję na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ", a rozwój tych rynków w wyszukiwarce na stronach ",
          link("pozycjonowanie strony firmy produkcyjnej", "/pl/pozycjonowanie-strony-firmy-produkcyjnej"),
          " i ",
          link("pozycjonowanie strony firmy B2B", "/pl/pozycjonowanie-strony-firmy-b2b"),
          ".",
        ),

        h2("Produkty i dokumentacja w panelu administracyjnym"),
        p("Dodanie produktu, zmiana specyfikacji, podmiana karty technicznej czy publikacja nowego certyfikatu odbywa się w panelu bez programisty. Dane produktów mogą też przychodzić z ERP albo PIM przez API lub eksport, więc specyfikację wpisuje się raz. W produkcji ma to znaczenie, bo nieaktualna karta techniczna na stronie jest gorsza niż żadna."),

        h2("Strona firmy produkcyjnej, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Inżynierowie i kupcy pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „dostawcę obróbki CNC w Polsce dla detali z aluminium” albo „producenta zbiorników ze stali nierdzewnej z EN 1090”. Asystent odpowiada z tego, co może przeczytać: technologie, materiały, tolerancje, certyfikaty i branże napisane tekstem, specyfikacje jako tabele HTML, z danymi strukturalnymi firmy i produktów. Katalog w PDF daje mu niewiele do zacytowania. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie firmy przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla firmy produkcyjnej"),
        li("Strona firmy produkcyjnej z podstronami technologii i produktów, dokumentacją i zapytaniem ofertowym: 3000–6000 zł."),
        li("Strona firmy produkcyjnej z katalogiem według specyfikacji, zapytaniem ofertowym z rysunkiem, certyfikatami, danymi z ERP lub PIM i wersjami na eksport: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Na cenę wpływają przede wszystkim wielkość asortymentu, dokumentacja i zapytania ofertowe oraz liczba języków eksportowych. Po starcie płacicie za hosting i domenę, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ", a wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Strona dla firmy produkcyjnej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla firmy produkcyjnej?", "3000–6000 zł za stronę z podstronami technologii i produktów, dokumentacją i zapytaniem ofertowym; od 8500 zł z katalogiem według specyfikacji, zapytaniem z rysunkiem, certyfikatami i językami eksportowymi. Projekt jest w cenie. Opiszcie swoje produkty i rynki, a podam stałą cenę."],
          ["Czy dokumentację techniczną zamykać za formularzem?", "Zwykle nie. Zamknięte karty techniczne dają kontakty od kilku osób i wykluczają Was z porównania, które robią wszyscy pozostali. Gdy coś jest naprawdę poufne, lepiej sprawdza się logowanie dla klientów niż formularz."],
          ["Czy producent powinien publikować specyfikacje zamiast opisu firmy?", "Tak, bo tego szukają kupcy. Kupiec techniczny szuka materiału, tolerancji, procesu albo normy, a nie opisu firmy, i to specyfikacja Was kwalifikuje."],
          ["Czy do zapytania ofertowego można dołączyć rysunek?", "Tak. Wysyłka plików jest częścią zapytania: rysunki PDF, STEP lub DXF przychodzą razem z materiałem, ilością, tolerancją i terminem, więc zapytanie da się wycenić bez rundy pytań."],
          ["Ile języków potrzebuje strona firmy produkcyjnej?", "Tyle, ile rynków, na które sprzedajecie, bo wyszukiwanie techniczne odbywa się w języku kupca. Każda wersja potrzebuje własnych adresów, hreflang i terminologii sprawdzonej pod branżę, a nie samego tłumaczenia."],
          ["Czy sami zarządzimy produktami i dokumentami?", "Tak. Produkty, specyfikacje, karty techniczne i certyfikaty edytuje się w panelu bez programisty albo przychodzą z ERP lub PIM, więc nieaktualny dokument nie zostaje na stronie."],
          ["Czy strona pokaże certyfikaty przy każdej technologii?", "Tak. Certyfikaty są na podstronach technologii i produktów, których dotyczą, z zakresem i datą ważności, a dodatkowo zebrane na podstronie jakości na potrzeby audytów dostawców."],
          ["Czy kupcy znajdą producenta przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: technologie, materiały, tolerancje i certyfikaty napisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać na Waszych podstronach, a nie to, co leży w katalogu PDF."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla firmy produkcyjnej: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony, opis tego, co produkujecie albo jakie procesy oferujecie, parametry, o które pytają kupcy, Wasze certyfikaty, to, jak dziś przychodzą zapytania ofertowe, oraz ważne rynki eksportowe i języki. Odpowiem propozycją struktury produktów i technologii, listą pól zapytania i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
