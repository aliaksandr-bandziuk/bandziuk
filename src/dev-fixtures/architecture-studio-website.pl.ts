// Landing page fixture: Tworzenie strony dla biura architektonicznego (PL),
// group «architecture-studio». Rewrite of the existing old-template page on
// the landing template, same address /pl/strona-dla-biura-architektonicznego.
// Phrases: strona dla biura architektonicznego, strona internetowa
// architekta, strona pracowni architektonicznej (H1, title, H2, FAQ). No PL
// design sibling, so the look gets one short H2. SEO:
// /pl/pozycjonowanie-strony-biura-architektonicznego — linked once.
// PL angles: etapy — koncepcja, projekt budowlany, pozwolenie na budowę,
// projekt wykonawczy, nadzór autorski; Izba Architektów RP.
// Kept from the old page: speed, project pages, types, process, languages,
// credentials; all 6 old FAQ questions. Portfolio facts as in the EN fixture.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const architectureStudioWebsitePl = {
  lang: "pl",
  group: "architecture-studio",
  slug: "strona-dla-biura-architektonicznego",
  title: "Tworzenie strony dla biura architektonicznego",
  heading: "Tworzenie strony internetowej dla biura architektonicznego",
  excerpt:
    "Tworzę strony dla biur i pracowni architektonicznych: portfolio szybkie przy pełnej jakości zdjęć, podstrona każdej realizacji z założeniami i decyzjami, osobne ścieżki dla domów, wnętrz i obiektów komercyjnych, etapy pracy opisane krok po kroku i uprawnienia, które wyszukiwarki i asystenci AI potrafią przeczytać.",
  seo: {
    metaTitle: "Strona dla biura architektonicznego od 3000 zł | Bandziuk",
    metaDescription:
      "Strona pracowni architektonicznej: szybkie portfolio w pełnej jakości, podstrona każdej realizacji, rodzaje projektów, etapy pracy, Google i AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Realizacje według typu", "Podstrona każdego projektu", "Etapy pracy", "Zacznij projekt"],
  heroVisual: "site",
  heroSite: {
    tone: "sand",
    brand: "Pracownia Brzoza",
    domain: "brzoza-architekci.example",
    nav: ["Realizacje", "Pracownia", "Etapy"],
    navCta: "Zacznij projekt",
    title: "Architektura i wnętrza dla domów i firm we Wrocławiu",
    subline: "Od pierwszego szkicu do pozwolenia na budowę i nadzoru autorskiego.",
    phoneLine: "Przyjmujemy nowe projekty",
    primary: "Realizacje",
    secondary: "Zacznij projekt",
    banner: "Jak przebiega projekt",
    bannerNote: "Od założeń do odbioru, etap po etapie",
    rows: ["Dom jednorodzinny | zrealizowany", "Wnętrze loftu | w projekcie"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona biura architektonicznego z portfolio, pracownią, etapami i kontaktem, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona biura architektonicznego z podstroną każdej realizacji, filtrami według rodzaju, kilkoma językami i danymi strukturalnymi, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona biura architektonicznego?",
      answer: "Strona biura architektonicznego potrzebuje portfolio szybkiego przy pełnej jakości zdjęć, podstrony każdej realizacji z założeniami, ograniczeniami i decyzjami, osobnych ścieżek dla domów, wnętrz i obiektów komercyjnych, etapów pracy opisanych krok po kroku, wersji językowych dla klientów z zagranicy oraz uprawnień z danymi strukturalnymi dla wyszukiwarek i AI. Mniejsza strona kosztuje 3000–6000 zł, strona z podstronami realizacji, filtrami, językami i danymi strukturalnymi od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "image", title: "Szybkie portfolio", text: "Pełna jakość, nowoczesne formaty, rozmiar dla każdego ekranu" },
        { _key: k("o"), iconName: "layers", title: "Podstrona każdej realizacji", text: "Założenia, ograniczenia, decyzje, materiały, efekt" },
        { _key: k("o"), iconName: "grid", title: "Realizacje według rodzaju", text: "Domy, wnętrza, obiekty komercyjne i publiczne" },
        { _key: k("o"), iconName: "list-checks", title: "Etapy pracy krok po kroku", text: "Od koncepcji do nadzoru autorskiego" },
        { _key: k("o"), iconName: "award", title: "Uprawnienia i nagrody", text: "Izba Architektów, konkursy, publikacje, dane strukturalne" },
        { _key: k("o"), iconName: "sparkles", title: "Czytelna dla asystentów AI", text: "Projekty i usługi opisane tekstem, nie tylko zdjęciami" },
      ],
      prices: [
        { _key: k("r"), label: "Strona biura architektonicznego", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Realizacje, filtry, języki, dane strukturalne", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony, na których praca sama musi sprzedać",
      subtitle:
        "Na tych stronach odwiedzający ocenia z ekranu, a struktura decyduje, czy praca zostanie znaleziona. Firma skanowania 3D i BIM ma autorski motyw WordPress z portfolio podstron realizacji i filtrami, setkami podstron według rodzaju obiektu i miasta oraz ładowaniem w mniej niż sekundę. Strona premium firmy remontowej jest zbudowana wokół dużych zdjęć wnętrz i nadal ma 96/98/100/100. Galeria 118 realizacji warszawskiej pracowni filtruje się po marce i kolorze. Platforma nieruchomości na Cyprze działa w pięciu językach, a 153-stronicowa strona konsultantki ma 100 punktów we wszystkich czterech kategoriach PageSpeed.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "renovation-and-investment-website-with-premium-design",
        "felgilab-wordpress-rebuild",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "consultant-website-design-retail-analytics",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla biura architektonicznego",
      subtitle: "Napiszcie o pracowni i projektach, których chcecie więcej. W ciągu dnia roboczego odpiszę z propozycją struktury portfolio i stałą ceną.",
      contextLabel: "Nazwa pracowni lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakich projektów chcecie więcej?", options: ["Domy jednorodzinne", "Wnętrza", "Obiekty komercyjne i biura", "Projekty publiczne i konkursy"] },
        { _key: k("z"), question: "Co macie teraz?", options: ["Jeszcze nie mamy strony", "Portfolio na kreatorze", "Starszą stronę na WordPressie", "Stronę, która za wolno działa"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony internetowe dla biur i pracowni architektonicznych: sam planuję strukturę, projektuję i programuję stronę i oddaję panel, w którym zespół publikuje nowe realizacje bez programisty, za cenę ustaloną przed startem prac. Strony architektów mają pewien paradoks: praca jest wizualna, więc instynkt podpowiada pokazać ją w pełnej jakości, a ten instynkt bez technicznej dyscypliny daje stronę, na której pracy nikt nie zobaczy."),

        h2("Szybkie portfolio architekta przy pełnej jakości zdjęć"),
        p("Wizualizacje i zdjęcia w pełnej rozdzielczości to najszybszy sposób, by stracić odwiedzającego na telefonie i mobilnym internecie. Odpowiedzią nie są mniejsze zdjęcia, tylko technika:"),
        li("nowoczesne formaty, takie jak AVIF i WebP, generowane automatycznie z wgranych plików"),
        li("rozmiar dla każdego ekranu, żeby telefon nigdy nie pobierał wizualizacji w wielkości na monitor"),
        li("najpierw ładuje się pierwsze zdjęcie na ekranie, reszta w trakcie przewijania"),
        li("żadnego ciężkiego slidera ani biblioteki animacji, które zasłaniają pracę"),
        p("Zdjęcia, które widzi odwiedzający, są tak ostre, jak je wyeksportowaliście, a portfolio pojawia się, zanim ktoś zdecyduje się wyjść."),

        h2("Podstrony realizacji na stronie biura architektonicznego, a nie galeria"),
        p("Większość stron pracowni traktuje projekty jak elementy galerii: miniatura, powiększenie, czasem podpis. Wyszukiwarka nie ma tam czego przeczytać, więc najmocniejszy atut pracowni nic nie robi dla jej widoczności. Każda realizacja dostaje własną podstronę:"),
        li("założenia i sytuacja klienta, działka i jej ograniczenia, miejscowy plan"),
        li("decyzje i ich uzasadnienie, materiały, powierzchnia i przedział budżetu, jeśli chcecie go podać"),
        li("rzuty, wizualizacje i zdjęcia gotowego obiektu, z etapem projektu"),
        li("miejsce, rok, zespół i partnerzy oraz linki do podobnych realizacji"),
        p("Taka podstrona jest i łatwa do znalezienia, i bardziej przekonująca: poważny klient chce wiedzieć, jak myślicie, a nie tylko jak wygląda efekt."),

        h2("Podział portfolio według rodzaju projektu"),
        p("Rodzina, która zamawia dom, deweloper planujący mieszkania i firma urządzająca biuro to trzech klientów, którzy szukają na trzy różne sposoby. Portfolio rozdziela domy, wnętrza, obiekty komercyjne i publiczne, z filtrami według rodzaju, miejsca i roku, żeby każdy trafił na prace pasujące do jego zamówienia. Jeśli robicie architekturę i wnętrza, dostają osobne ścieżki: inne wyszukiwania, inne budżety."),

        h2("Etapy pracy architekta opisane krok po kroku"),
        p("Klienci, którzy nigdy nie zamawiali projektu, nie znają etapów, nie wiedzą, co każdy z nich daje, ile trwa i od czego zależy cena, a ta niepewność po cichu kończy wiele zapytań. Strona opisuje Wasz proces prosto: pierwsze spotkanie i założenia, koncepcja, projekt budowlany, wniosek o pozwolenie na budowę, projekt wykonawczy, przetarg i nadzór autorski — co się dzieje na każdym etapie, co klient daje i co dostaje, ile to zwykle trwa i jak liczone jest wynagrodzenie."),

        h2("Uprawnienia, nagrody i dane strukturalne pracowni architektonicznej"),
        p("Uprawnienia, członkostwo w Izbie Architektów RP, nagrody, konkursy i publikacje trafiają na osobną podstronę i obok realizacji, których dotyczą. Dane strukturalne nazywają pracownię biurem architektonicznym z adresem, obszarem działania, usługami i ludźmi, więc wyszukiwarki i asystenci AI rozumieją, jaka to pracownia i czym się zajmuje."),

        h2("Wygląd strony architekta i wersje językowe"),
        p(
          "Projekt graficzny jest w cenie i podporządkowany pracy: spokojna siatka, dobra typografia, dużo miejsca na zdjęcia i pierwszy ekran, który od razu pokazuje realizację, a nie hasło. Pracownie, które biorą zlecenia za granicą albo obsługują obcokrajowców w Polsce, potrzebują wersji językowych działających na własnych rynkach: własne adresy, hreflang i opisy projektów pisane dla każdej grupy. Metoda jest opisana na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Strona biura architektonicznego, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Klienci pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „architekta, który projektuje domy pasywne pod Wrocławiem” czy „pracownię, która przerabia strych w kamienicy na mieszkanie”. Asystent odpowiada z tego, co może przeczytać, a wizualizacji nie przeczyta. Dlatego każda realizacja i usługa jest opisana tekstem — rodzaj obiektu, miejsce, podejście, materiały, etap — z danymi strukturalnymi, które je nazywają. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie pracowni przez asystentów generatywnych to GEO. Widoczność w Google według rodzaju obiektu i miejsca opisuję na stronie ",
          link("pozycjonowanie strony biura architektonicznego", "/pl/pozycjonowanie-strony-biura-architektonicznego"),
          ", a obecność w odpowiedziach AI na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Szablon portfolio czy strona pracowni na zamówienie"),
        p("Szablony portfolio i kreatory szybko stawiają pracownię w sieci i dobrze wyglądają z trzema projektami. Ograniczenia widać przy dziesiątkach realizacji, prawdziwych podstronach projektów, filtrach, szybkiej galerii w pełnej jakości, językach i danych strukturalnych. Strona na zamówienie powstaje na WordPressie albo Next.js wokół Waszego portfolio, a zespół dodaje realizacje w panelu."),

        h2("Ile kosztuje strona internetowa dla biura architektonicznego"),
        li("Strona biura architektonicznego z portfolio, pracownią, etapami i kontaktem: 3000–6000 zł."),
        li("Strona z podstroną każdej realizacji, filtrami według rodzaju, kilkoma językami i danymi strukturalnymi: od 8500 zł."),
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
      title: "Strona dla biura architektonicznego: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla biura architektonicznego?", "3000–6000 zł za stronę z portfolio, pracownią, etapami i kontaktem; od 8500 zł z podstroną każdej realizacji, filtrami, językami i danymi strukturalnymi. Projekt jest w cenie. Opiszcie pracownię i projekty, których chcecie więcej, a podam stałą cenę."],
          ["Czy da się zachować zdjęcia w pełnej jakości bez wolnej strony?", "Tak, właśnie po to robi się to porządnie. Nowoczesne formaty, rozmiar dla każdego ekranu i ładowanie zaczynające się od tego, co widać, utrzymują portfolio ostre i szybkie."],
          ["Po co każdemu projektowi własna podstrona?", "Bo w galerii wyszukiwarka nie ma czego przeczytać, więc najlepsze prace nic nie robią dla widoczności. Podstrona z założeniami, ograniczeniami i decyzjami jest łatwa do znalezienia i bardziej przekonująca."],
          ["Czy będziemy mogli sami dodawać realizacje?", "Tak. Publikacja realizacji — zdjęcia, opis, rodzaj, miejsce, rok — odbywa się w panelu bez programisty, a strona sama generuje rozmiary zdjęć."],
          ["Czy tworzysz strony wielojęzyczne dla pracowni pracujących za granicą?", "Tak, z każdym językiem pod własnymi adresami i hreflang, żeby każda wersja działała na swoim rynku, zamiast konkurować z pozostałymi."],
          ["Czy oddzielić architekturę od projektowania wnętrz?", "Zwykle tak, jeśli robicie jedno i drugie. To różne wyszukiwania różnych klientów z różnymi budżetami; osobne ścieżki pozwalają każdemu zapytaniu trafić na pasujące prace."],
          ["Czy strona może pokazać etapy i wynagrodzenie?", "Tak i warto. Podstrona, która opisuje każdy etap, to, co klient daje i dostaje, typowy czas i sposób liczenia wynagrodzenia, usuwa niepewność, która kończy wiele pierwszych zapytań."],
          ["Czy klienci znajdą pracownię przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: realizacje, rodzaje obiektów, miejsca i podejście zapisane tekstem. ChatGPT, Perplexity i Gemini nie czytają wizualizacji, więc samo portfolio zdjęć jest dla nich niewidoczne."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla biura architektonicznego: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony albo portfolio, rodzaje projektów, które robicie i których chcecie więcej, liczbę realizacji do pokazania, języki Waszych klientów oraz nagrody i publikacje, jeśli są. Odpowiem propozycją struktury i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
