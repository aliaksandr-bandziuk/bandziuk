// Landing page fixture: Strona katalogowa z filtrami (PL), group
// «catalog-website». Rewrite of the existing old-template page on the landing
// template, same address. Same structure and facts as the EN fixture; old
// links kept: /pl/strona-dla-dewelopera, /pl/strona-dla-firmy-produkcyjnej,
// /pl/oferty/strategia-i-optymalizacja-seo.
import { p, h2, li, link, k } from "./pt";

export const catalogWebsiteWithFiltersPl = {
  lang: "pl",
  group: "catalog-website",
  slug: "strona-katalogowa-z-filtrami",
  title: "Tworzenie strony katalogowej z filtrami",
  heading: "Tworzenie strony katalogowej z filtrami",
  excerpt:
    "Tworzę strony katalogowe, które da się przeszukać i znaleźć: filtry działające od razu, indeksowane podstrony dla kombinacji, których ludzie naprawdę szukają, automatyczna synchronizacja z CRM, ERP albo arkuszem, szybkość przy tysiącach pozycji i panel, który obsłuży Wasz zespół.",
  seo: {
    metaTitle: "Strona katalogowa z filtrami i integracją CRM | Bandziuk",
    metaDescription:
      "Strona katalogowa: szybkie filtry, indeksowane podstrony filtrów, synchronizacja z CRM/ERP, dane produktów, szybkość, widoczność w AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Filtr: masa i zasięg", "Cena za dobę przy każdej maszynie", "Dostępne dziś", "Dowóz na budowę"],
  heroVisual: "site",
  heroSite: {
    tone: "green",
    brand: "Hakon Wynajem",
    domain: "hakon-wynajem.example",
    nav: ["Katalog", "Dostawa", "Kontakt"],
    navCta: "Zapytaj",
    title: "Wynajem sprzętu budowlanego w Warszawie",
    subline: "Każda maszyna z parametrami, ceną za dobę i dostępnością. Filtruj po masie, zasięgu i paliwie.",
    phoneLine: "Koparki do 3 t",
    primary: "Katalog",
    secondary: "Zadzwoń",
    banner: "Dowóz na budowę",
    bannerNote: "Przywozimy i odbieramy maszyny",
    rows: ["Minikoparka 1,8 t | dostępna", "Podnośnik nożycowy 8 m | od poniedziałku"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona katalogowa z filtrami, podstronami pozycji i panelem administracyjnym, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona katalogowa z synchronizacją CRM lub ERP, indeksowanymi podstronami filtrów, danymi strukturalnymi i kilkoma językami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie funkcje powinna mieć strona katalogowa z filtrami?",
      answer: "Strona katalogowa potrzebuje filtrów działających bez przeładowania strony, osobnych indeksowanych podstron dla kombinacji parametrów, których ludzie szukają, automatycznej synchronizacji z systemem, w którym są Wasze dane, szybkości, która nie spada wraz z rozrostem katalogu, danych strukturalnych pozycji i ofert oraz panelu, który obsłuży zespół. Mniejszy katalog kosztuje 3000–6000 zł, katalog z synchronizacją CRM lub ERP, podstronami filtrów i językami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "list-checks", title: "Filtry działające od razu", text: "Bez przeładowania strony przy każdej zmianie parametru" },
        { _key: k("o"), iconName: "file-search", title: "Podstrony dla realnych zapytań", text: "Kombinacje, których się szuka, mają własny adres" },
        { _key: k("o"), iconName: "refresh-cw", title: "Synchronizacja z danymi", text: "CRM, ERP, feed albo arkusz — wpisane raz" },
        { _key: k("o"), iconName: "gauge", title: "Szybkość przy tysiącach pozycji", text: "Zdjęcia, paginacja i indeksowanie zaplanowane od początku" },
        { _key: k("o"), iconName: "code", title: "Dane pozycji i ofert", text: "Dane strukturalne czytelne dla Google i AI" },
        { _key: k("o"), iconName: "settings", title: "Panel, który da się obsłużyć", text: "Pozycje, kategorie i parametry bez programisty" },
      ],
      prices: [
        { _key: k("r"), label: "Strona katalogowa z filtrami", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Synchronizacja CRM lub ERP, podstrony filtrów, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: katalogi, filtry i setki podstron",
      subtitle:
        "Te strony radzą sobie z tym, z czym katalog: wiele pozycji opisanych parametrami, filtry, których ludzie używają, dane, które się zmieniają, i podstrony, które muszą ładować się szybko niezależnie od ich liczby. Platforma nieruchomości na Cyprze działa w pięciu językach z ofertami zasilanymi codziennie od deweloperów. Galeria 118 realizacji warszawskiej pracowni jest filtrowana po marce auta i kolorze, obok 68 podstron usług. Firma od skanowania 3D ma ponad 750 stron docelowych, każda ładuje się w niecałą sekundę. Moja własna strona ma ponad tysiąc podstron w trzech językach, a przewodnik po rezydencji porównuje dwanaście krajów na podstawie ponad 450 źródeł.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "felgilab-wordpress-rebuild",
        "architecture-website-rebuild-and-seo-scan",
        "develop-and-optimize-a-personal-website-with-seo",
        "residency-by-investment-guide-with-sourced-figures",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony katalogowej z filtrami",
      subtitle: "W ciągu dnia roboczego dostajecie listę parametrów do filtrowania, propozycję podstron do indeksowania, opis synchronizacji i stałą cenę.",
      contextLabel: "Nazwa firmy lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Gdzie dziś są dane katalogu?", options: ["W CRM lub ERP", "W arkuszach", "Tylko na obecnej stronie", "Jeszcze nigdzie"] },
        { _key: k("z"), question: "Na czym zależy Wam najbardziej?", options: ["Klienci szybciej znajdują pozycje", "Podstrony katalogu w Google", "Koniec ręcznych aktualizacji", "Szybsza strona"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony katalogowe dla firm, których ofertę opisują parametry i wybiera się ją przez porównanie: nieruchomości, sprzęt na wynajem, asortyment B2B, pojazdy, materiały. Sam planuję strukturę, projektuję i programuję stronę, łączę ją z systemem, w którym są Wasze dane, i oddaję panel administracyjny, za cenę ustaloną przed startem prac."),

        h2("Strona katalogowa z filtrami: dwie połowy działającego katalogu"),
        p("Katalog ma dwa zadania, które ciągną w różne strony. Dla osoby, która już jest na stronie, to narzędzie: zawęzić setki pozycji do pięciu wartych obejrzenia, szybko i bez przeładowania. Dla kogoś, kto jeszcze Was nie znalazł, to zbiór podstron, które wyszukiwarka może pokazać: „mieszkanie dwupokojowe w Limassol z widokiem na morze”, „wynajem minikoparki Warszawa”. Większość katalogów robi jedną połowę. Szybkie filtry zbudowane jako jedna dynamiczna strona są niewidoczne dla wyszukiwarek, a zestaw statycznych kategorii da się znaleźć, ale źle się go używa. Działający katalog robi jedno i drugie, i to rozstrzyga się w strukturze, przed projektem graficznym."),

        h2("Szybkie filtry w katalogu internetowym"),
        p("Filtry reagują na każdą zmianę bez przeładowania strony i bez utraty miejsca na liście: cena, metraż, lokalizacja, moc, dostępność — to, po czym porównuje się Wasze pozycje. Liczby przy opcjach pokazują, ile pozycji zostanie, więc nikt nie zawęzi wyników do pustej listy. Na telefonie filtry otwierają się w panelu, który nie zasłania wyników. Same parametry wynikają z tego, jak porównują klienci, dlatego praca zaczyna się od ich mapy, a nie od szablonu."),

        h2("Indeksowane podstrony filtrów pod realne zapytania"),
        p(
          "Wyniki dynamicznych filtrów zwykle nie są indeksowane, więc katalog istniejący tylko za filtrami w ogóle nie pojawia się w wyszukiwarce. Kombinacje z realnym popytem — typ w mieście, kategoria w przedziale cenowym, cecha, o którą pyta się z nazwy — dostają własne podstrony z adresem, nagłówkiem i opisem. Reszta zostaje filtrami, żeby strona nie wyprodukowała tysięcy pustych podstron. Jak takie podstrony wybierać i rozwijać, opisuję na stronie ",
          link("strategia i optymalizacja SEO", "/pl/oferty/strategia-i-optymalizacja-seo"),
          ".",
        ),

        h2("Synchronizacja katalogu z CRM, ERP albo arkuszem"),
        p("Oferty się dezaktualizują, gdy ktoś musi pilnować dwóch kopii danych. Katalog czyta z systemu, w którym dane już są — CRM, ERP, feed od dostawcy, eksport XML lub CSV, nawet wspólny arkusz — przez API albo import według harmonogramu. Ceny, dostępność i nowe pozycje pojawiają się na stronie bez przepisywania, a sprzedane lub wycofane same znikają. Tak trafiają codziennie oferty od deweloperów na platformę nieruchomości na Cyprze z portfolio."),

        h2("Szybkość strony katalogowej przy tysiącach pozycji"),
        p("Katalog, który jest szybki przy pięćdziesięciu pozycjach i wolny przy pięciu tysiącach, był budowany na pięćdziesiąt. Paginację, rozmiary zdjęć, leniwe ładowanie, cache i sposób, w jaki filtry odpytują bazę, planuję pod wielkość katalogu za dwa lata, a nie dziś. Każde zdjęcie trafia na ekran w nowoczesnym formacie i w rozmiarze, jakiego ekran potrzebuje. Wynik sprawdzam na telefonie ze średniej półki i na mobilnym internecie, bo tam przegląda się katalogi najczęściej."),

        h2("Dane strukturalne produktów i ofert w katalogu"),
        p("Każda podstrona pozycji ma dane strukturalne zgodne z tym, czym jest — produkt, oferta, nieruchomość, pojazd — z ceną, dostępnością i kluczowymi parametrami. Dzięki temu wyszukiwarki mogą pokazać cenę i dostępność w wynikach, a asystenci AI czytają katalog jak dane, zamiast zgadywać z układu strony. Kategorie i podstrony filtrów mają dane okruszków, więc struktura katalogu jest czytelna z zewnątrz."),

        h2("Panel katalogu, który obsłuży Wasz zespół"),
        p("Dodanie pozycji, zmiana ceny, nowa kategoria albo nowy parametr do filtrowania — wszystko w panelu, bez programisty. Zmiany hurtowe, jak cennik całej kategorii czy nowy asortyment na sezon, robi się importem, a nie edycją pozycji jedna po drugiej. Gdy katalog synchronizuje się z innym systemem, pozycje aktualizują się stamtąd, a panel służy do tego, czego źródło nie ma: zdjęć, opisów, wyróżnień."),

        h2("Strony katalogowe poza nieruchomościami: sprzęt, B2B, pojazdy"),
        p(
          "Struktura jest ta sama wszędzie, gdzie pozycje opisują parametry i wybiera się je przez porównanie: wynajem sprzętu, asortyment B2B ze specyfikacjami, używane auta, materiały budowlane, nieruchomości. Zmieniają się parametry i język kupujących. Dla nieruchomości punktem wyjścia jest strona o ",
          link("stronie dla dewelopera", "/pl/strona-dla-dewelopera"),
          ", a dla produktów opisanych specyfikacją — ",
          link("strona dla firmy produkcyjnej", "/pl/strona-dla-firmy-produkcyjnej"),
          ".",
        ),

        h2("Strona katalogowa, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Ludzie pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google, żeby „znaleźć koparkę 3 t do wynajęcia pod Warszawą” albo „porównać nowe mieszkania dwupokojowe w Limassol do 400 000 €”. Asystent odpowiada z tego, co może przeczytać, a katalog renderowany wyłącznie przez JavaScript za filtrami nie daje mu nic. Dlatego podstrony pozycji i filtrów trafiają do HTML jako tekst z danymi strukturalnymi, a ceny, parametry i lokalizacje są napisane, a nie pokazane na obrazkach. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie firmy przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona katalogowa z filtrami"),
        li("Strona katalogowa z filtrami, podstronami pozycji i panelem, pozycje wpisywane ręcznie albo importowane z pliku: 3000–6000 zł."),
        li("Strona katalogowa z synchronizacją CRM, ERP lub feedu, indeksowanymi podstronami filtrów, danymi strukturalnymi i kilkoma językami: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Na cenę wpływają przede wszystkim liczba parametrów, sposób synchronizacji i liczba podstron filtrów wartych indeksowania. Po starcie płacicie za hosting i domenę, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona katalogowa z filtrami: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona katalogowa?", "3000–6000 zł za katalog z filtrami, podstronami pozycji i panelem; od 8500 zł z synchronizacją CRM lub ERP, indeksowanymi podstronami filtrów, danymi strukturalnymi i językami. Projekt jest w cenie. Opiszcie swoje pozycje i to, gdzie są dane, a podam stałą cenę."],
          ["Czy katalog połączy się z naszym CRM lub ERP?", "W większości przypadków tak — przez API, feed według harmonogramu albo plik eksportu, zależnie od tego, co obsługuje Wasz system. Chodzi o to, żeby nikt nie prowadził tych samych danych w dwóch miejscach."],
          ["Czy potrzebujemy osobnych podstron, skoro mamy filtry?", "Tak, dla kombinacji, których ludzie szukają. Wyniki dynamicznych filtrów zwykle nie są indeksowane: filtry służą osobie, która już jest na stronie, a osobne podstrony przyprowadzają tych, którzy jeszcze Was nie znaleźli."],
          ["Jak duży katalog da się obsłużyć?", "Wielkość nie jest ograniczeniem, jeśli architektura uwzględnia ją od początku. O tym, czy katalog zostanie szybki przy tysiącach pozycji, decydują indeksowanie, paginacja, obsługa zdjęć i sposób wykonywania zapytań filtrów."],
          ["Czy sami dodamy pozycje do katalogu?", "Tak. Dostajecie panel do dodawania pozycji i kategorii oraz zmiany parametrów. Gdy katalog synchronizuje się z innym systemem, pozycje aktualizują się stamtąd automatycznie."],
          ["Czy strona katalogowa sprawdzi się poza nieruchomościami?", "Tak. Struktura jest ta sama wszędzie, gdzie pozycje opisują parametry i wybiera się je przez porównanie: wynajem sprzętu, asortyment B2B, pojazdy, materiały."],
          ["Czy katalog może mieć kilka wersji językowych?", "Tak. Każdy język ma własne adresy, podstrony filtrów i hreflang, a nazwy parametrów tłumaczy się raz i używa we wszystkich pozycjach."],
          ["Czy asystenci AI pokażą pozycje z naszego katalogu?", "Mogą, gdy katalog jest czytelny: podstrony pozycji jako tekst HTML z cenami i parametrami plus dane strukturalne. ChatGPT, Perplexity i Gemini nie przeczytają tego, co pojawia się dopiero po kliknięciu filtra."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę katalogową: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony, opis pozycji i ich przybliżoną liczbę, parametry, po których porównują je klienci, miejsce, gdzie dziś są dane (CRM, ERP, arkusze), i to, jak często się zmieniają. Odpowiem propozycją filtrów i podstron oraz stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
