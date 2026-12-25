// Landing page fixture: Tworzenie strony dla agencji rekrutacyjnej (PL),
// group «recruitment-agency». Rewrite of the existing old-template page on the
// landing template, same address /pl/strona-dla-agencji-rekrutacyjnej.
// Phrases: strona dla agencji rekrutacyjnej, strona agencji pracy, strona
// agencji pracy tymczasowej (H1, title, H2, FAQ). SEO:
// /pl/pozycjonowanie-strony-agencji-pracy; filters:
// /pl/strona-katalogowa-z-filtrami — linked once.
// PL angles: KRAZ, kandydaci z Ukrainy, oferty po polsku, ukraińsku i
// angielsku, RODO przy CV, praca tymczasowa i zakwaterowanie.
// Kept from the old page: two audiences, job pages with structured data,
// filters, discreet applications, specialisations, languages; all 6 old FAQ
// questions. Portfolio facts as in the EN fixture.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const recruitmentAgencyWebsitePl = {
  lang: "pl",
  group: "recruitment-agency",
  slug: "strona-dla-agencji-rekrutacyjnej",
  title: "Tworzenie strony dla agencji rekrutacyjnej",
  heading: "Tworzenie strony internetowej dla agencji rekrutacyjnej",
  excerpt:
    "Tworzę strony dla agencji rekrutacyjnych i agencji pracy: podstrona każdej oferty z danymi strukturalnymi JobPosting, osobne ścieżki dla pracodawców i kandydatów, filtry, którymi kandydaci naprawdę szukają, dyskretnie obsługiwane aplikacje, podstrona każdej branży i wersje językowe dla kandydatów.",
  seo: {
    metaTitle: "Strona dla agencji rekrutacyjnej z ofertami | Bandziuk",
    metaDescription:
      "Strona agencji rekrutacyjnej i agencji pracy: oferty z danymi JobPosting, pracodawcy i kandydaci osobno, filtry, aplikacje zgodne z RODO, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Nowe oferty w tym tygodniu", "Aplikuj w dwie minuty", "Dla pracodawców", "Oferty według miasta"],
  heroVisual: "site",
  heroSite: {
    tone: "navy",
    brand: "Most Kadry",
    domain: "most-kadry.example",
    nav: ["Oferty", "Pracodawcy", "O nas"],
    navCta: "Zatrudnij",
    title: "Rekrutacja do logistyki i magazynów w Poznaniu",
    subline: "Oferty aktualizowane codziennie. Aplikujesz w dwie minuty, obecny pracodawca się nie dowie.",
    phoneLine: "Nowe oferty w tym tygodniu",
    primary: "Zobacz oferty",
    secondary: "Dla firm",
    banner: "Dla pracodawców",
    bannerNote: "Jak szukamy i sprawdzamy kandydatów",
    rows: ["Operator wózka widłowego | pełny etat", "Kierownik zmiany | zmiany"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona agencji rekrutacyjnej z podstronami dla pracodawców i kandydatów, ofertami i formularzem aplikacji, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona agencji rekrutacyjnej z podstronami ofert i danymi JobPosting, filtrami, branżami, kilkoma językami i integracjami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona agencji rekrutacyjnej?",
      answer: "Strona agencji rekrutacyjnej potrzebuje podstrony każdej oferty z danymi strukturalnymi JobPosting, osobnych ścieżek dla pracodawców i kandydatów, filtrów według branży, miasta, umowy i języka, krótkiej i dyskretnej aplikacji, podstrony każdej specjalizacji oraz wersji językowych dla rekrutowanych kandydatów. Mniejsza strona kosztuje 3000–6000 zł, strona z podstronami ofert, filtrami, branżami, językami i integracjami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "file-search", title: "Oferty, które da się znaleźć", text: "Dane JobPosting czytelne dla wyszukiwarek i agregatorów" },
        { _key: k("o"), iconName: "users", title: "Pracodawcy i kandydaci osobno", text: "Dwie ścieżki, dwa tony, dwa zestawy wezwań" },
        { _key: k("o"), iconName: "list-checks", title: "Filtry, którymi się szuka", text: "Branża, miasto, umowa, doświadczenie, język" },
        { _key: k("o"), iconName: "file-lock", title: "Dyskretna aplikacja i RODO", text: "Kto widzi CV i jak długo je przechowujecie" },
        { _key: k("o"), iconName: "layers", title: "Podstrona każdej branży", text: "Pracodawcy szukają agencji według branży" },
        { _key: k("o"), iconName: "languages", title: "Języki kandydatów", text: "Polski, ukraiński, angielski — poprawnie ustawione" },
      ],
      prices: [
        { _key: k("r"), label: "Strona agencji rekrutacyjnej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Oferty, filtry, branże, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony z ogłoszeniami, filtrami i dwiema grupami odbiorców",
      subtitle:
        "Te strony radzą sobie z tym, z czym strona agencji: ogłoszenia, które zmieniają się codziennie, filtry, których ludzie naprawdę używają, kilka języków i formularze, które niczego nie mogą zgubić. Platforma nieruchomości na Cyprze działa w pięciu językach z ofertami zasilanymi codziennie od deweloperów. Agencja edukacyjna mówi do studentów i partnerów z dziesięciu krajów, a zespół publikuje sam. Strona warszawskiej pracowni ma cztery języki, w tym ukraiński, i galerię filtrowaną po marce i kolorze. Strona nieruchomości pozbyła się spamu z formularzy bez CAPTCHA, a strona przechowalni opon zapisuje każde zgłoszenie przed wysłaniem powiadomień.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "full-multilingual-website-development-and-seo-for-student-services",
        "felgilab-wordpress-rebuild",
        "anti-spam-protection-for-website-forms",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla agencji rekrutacyjnej",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję struktury dla obu grup, opis publikacji ofert i stałą cenę.",
      contextLabel: "Nazwa agencji lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Gdzie dziś są Wasze oferty?", options: ["W systemie ATS", "W arkuszach i mailach", "Tylko na portalach z ogłoszeniami", "Na obecnej stronie"] },
        { _key: k("z"), question: "Co jest najważniejsze?", options: ["Więcej aplikacji kandydatów", "Więcej zleceń od pracodawców", "Oferty widoczne w wyszukiwarce", "Kandydaci w kilku językach"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony internetowe dla agencji rekrutacyjnych, agencji pracy i pracy tymczasowej: sam planuję strukturę, projektuję i programuję stronę, podłączam oferty i oddaję panel, w którym konsultanci publikują i zamykają oferty bez programisty, za cenę ustaloną przed startem prac."),

        h2("Strona agencji rekrutacyjnej: dwie grupy, które chcą przeciwnych rzeczy"),
        p("Strona agencji rekrutacyjnej ma problem, którego nie zna większość firm: musi przekonać dwie grupy, których interesy idą w przeciwne strony, pod jednym adresem i w tym samym czasie. Pracodawca chce dowodów rzetelności — jak szukacie kandydatów, jak ich sprawdzacie, co się dzieje, gdy zatrudnienie nie wyjdzie. Kandydat chce szybkości i dyskrecji — właściwych ofert, krótkiej aplikacji i pewności, że obecny pracodawca się nie dowie. Większość stron agencji obsługuje jedną stronę: korporacyjną broszurę z ofertami trzy kliknięcia dalej albo tablicę ogłoszeń bez niczego, co przekonałoby firmę do zlecenia."),

        h2("Strona agencji pracy: osobne ścieżki dla pracodawców i kandydatów"),
        p("Rozdzielenie odbiorców to decyzja o strukturze, a nie o wyglądzie. Ścieżka dla pracodawców odpowiada na pytania, które decydują o zleceniu: sposób pozyskiwania kandydatów, głębokość weryfikacji, terminy, wynagrodzenie agencji, gwarancje, branże, które znacie, i numer w rejestrze agencji zatrudnienia (KRAZ). Ścieżka dla kandydatów służy przeglądaniu i aplikowaniu: wyszukiwarka, filtry, podstrony ofert, krótki formularz, powiadomienia o nowych ofertach. Każda ma własną nawigację, ton i wezwania, a strona główna kieruje każdego na właściwą jednym kliknięciem."),

        h2("Podstrony ofert pracy z danymi strukturalnymi JobPosting"),
        p("Oferty opublikowane jako zwykły tekst trudno odczytać wyszukiwarkom i agregatorom ogłoszeń. Każda oferta dostaje własną podstronę z poprawnymi danymi strukturalnymi JobPosting — stanowisko, miejsce albo praca zdalna, rodzaj umowy, widełki wynagrodzenia, jeśli je publikujecie, data dodania i data zakończenia — więc jest czytelna dla wyszukiwarek. Gdy stanowisko jest obsadzone, podstrona zamyka się poprawnie, zamiast wisieć i kosztować zaufanie kandydatów. Oferty mogą przychodzić z Waszego ATS przez API albo być dodawane w panelu."),

        h2("Filtry ofert na stronie agencji rekrutacyjnej"),
        p(
          "Kandydaci filtrują według branży, miasta, rodzaju umowy, doświadczenia, systemu zmianowego, języka i tego, czy jest zakwaterowanie. Filtry są zbudowane tak, żeby sensowne połączenia — „praca na magazynie Poznań”, „praca zdalna w finansach” — działały też jako podstrony z własnymi adresami, które znajdują wyszukiwarki i kandydaci. Podejście do katalogów z filtrami opisuję na stronie ",
          link("strona katalogowa z filtrami", "/pl/strona-katalogowa-z-filtrami"),
          ".",
        ),

        h2("Dyskretna aplikacja i dane kandydatów zgodnie z RODO"),
        p("Najlepsi kandydaci prawie zawsze mają pracę, a aplikowanie to dla nich ryzyko. Strona mówi wprost, kto widzi aplikację, gdzie przechowujecie dane, jak długo i że z obecnym pracodawcą nikt się nie skontaktuje bez zgody. Sama aplikacja jest na tyle krótka, żeby skończyć ją na telefonie w przerwie: imię, kontakt, CV albo link do LinkedIn i zgoda RODO napisana prostym językiem. Każda aplikacja zapisuje się na serwerze przed wysłaniem powiadomień, a spam jest zatrzymywany bez CAPTCHA."),

        h2("Podstrony branż i specjalizacji dla pracodawców"),
        p(
          "Pracodawcy nie szukają agencji rekrutacyjnej w ogóle; szukają agencji, która rekrutuje w ich branży — IT, logistyka, produkcja, opieka, budownictwo, finanse. Agencja, która opisuje kilka branż na jednej podstronie, nie konkuruje o żadne z tych wyszukiwań. Każda specjalizacja dostaje własną podstronę ze stanowiskami, które obsadzacie, rynkami, sposobem pozyskiwania kandydatów w tej branży i przykładami rekrutacji. Widoczność w Google dla pracodawców i kandydatów opisuję na stronie ",
          link("pozycjonowanie strony agencji pracy", "/pl/pozycjonowanie-strony-agencji-pracy"),
          ".",
        ),

        h2("Strona agencji pracy po polsku, ukraińsku i angielsku"),
        p(
          "W rekrutacji języki kandydatów mogą być zupełnie inne niż język klientów. Agencja w Polsce, która zatrudnia pracowników z Ukrainy, potrzebuje ofert po ukraińsku, a często po rosyjsku, obok polskich podstron dla pracodawców; agencja wysyłająca specjalistów za granicę potrzebuje angielskiego. Każda wersja ma własne adresy i hreflang i jest pisana dla swoich odbiorców, a nie tłumaczona słowo w słowo. Metoda jest opisana na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Strona agencji rekrutacyjnej, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Pracodawcy pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „agencję pracy do magazynu w Wielkopolsce”, a kandydaci o „pracę w logistyce we Wrocławiu z zakwaterowaniem”. Asystent odpowiada z tego, co może przeczytać. Dlatego branże, miasta, sposób weryfikacji, warunki współpracy i oferty trafiają do HTML jako tekst, z danymi strukturalnymi agencji i każdej oferty. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie agencji przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla agencji rekrutacyjnej"),
        li("Strona agencji z podstronami dla pracodawców i kandydatów, ofertami i formularzem aplikacji: 3000–6000 zł."),
        li("Strona agencji z podstronami ofert i danymi JobPosting, filtrami, branżami, kilkoma językami i integracją z ATS: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Po starcie płacicie za hosting i domenę, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona dla agencji rekrutacyjnej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla agencji rekrutacyjnej?", "3000–6000 zł za stronę z podstronami dla pracodawców i kandydatów, ofertami i formularzem aplikacji; od 8500 zł z podstronami ofert i danymi JobPosting, filtrami, branżami, językami i integracjami. Projekt jest w cenie. Opiszcie agencję, a podam stałą cenę."],
          ["Jak dane strukturalne pomagają ofertom pracy?", "Sprawiają, że każda oferta jest czytelna dla wyszukiwarek i agregatorów ogłoszeń. Bez nich ogłoszenia istnieją tylko wewnątrz Waszej strony. To wymóg techniczny, a nie obietnica pozycji."],
          ["Czy pracodawcy i kandydaci powinni mieć osobne sekcje?", "Tak, i to rozdzielenie powinno być prawdziwe. Pracodawcy chcą dowodów rzetelności, kandydaci szybkości i dyskrecji; jedna podstrona dla obu nie przekonuje nikogo."],
          ["Czy będziemy sami publikować i prowadzić oferty?", "Tak. Dodawanie, edycja, zamykanie i archiwizacja ofert odbywa się w panelu bez programisty albo oferty przychodzą automatycznie z ATS. Ogłoszenie, które wisi po obsadzeniu stanowiska, kosztuje zaufanie kandydatów."],
          ["Jak obsłużyć poufność kandydatów?", "Mówiąc wprost, co dzieje się z aplikacją: kto ją widzi, gdzie przechowujecie dane, jak długo i że z obecnym pracodawcą nikt się nie skontaktuje bez zgody. Najlepsi kandydaci mają pracę i bez tej informacji nie aplikują."],
          ["Czy potrzebujemy wersji językowych?", "Często tak, i z konkretnego powodu: kandydaci mogą czytać w innym języku niż klienci. Wersje obsługują wtedy różne grupy, więc każda jest pisana dla swoich czytelników, z własnymi adresami i hreflang."],
          ["Czy strona połączy się z naszym ATS?", "W większości przypadków tak, przez API systemu albo plik XML, więc ofertę wpisujecie raz, a na stronie pojawia się z danymi strukturalnymi."],
          ["Czy pracodawcy znajdą agencję przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: branże, miasta, sposób weryfikacji i warunki współpracy zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać na Waszej stronie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla agencji rekrutacyjnej: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony, branże, w których rekrutujecie, skąd są Wasi kandydaci i w jakich językach czytają, gdzie dziś są oferty (ATS, arkusze, portale) i jak trafiają do Was aplikacje. Odpowiem propozycją struktury dla obu grup i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
