// Landing page fixture: tworzenie stron internetowych na Cyprze (PL), group
// «web-development-cyprus». Stage 3 of the GSC marked-queries plan
// (04.12.2026): the EN page is the biggest impression block on the site (100
// a week) and had no PL version.
//
// Lesson from the RU rewrite of 07.11.2026 (claude/limassol-and-cyprus-pages.md):
// a line-by-line translation of the EN page sat «Crawled — currently not
// indexed». So this page has its own axis, which the EN and RU pages cannot
// carry: the Polish-speaking reader on Cyprus. Three of them — a Pole running
// a business on the island (tours, rentals, property, services), a company
// on the island that serves Polish tourists and residents, and a Polish
// company with a Cyprus entity whose clients are in Poland (who needs a site
// for the Polish market, not «a site for Cyprus»).
//
// Prices in euros: the client is on Cyprus and is invoiced in euros; the
// figures are the EN page's (2,000 / 700–1,400 / 1,000). The only Cyprus case
// claimed is the real one in the portfolio (multilingual property platform).
import { p, h2, h3, li, link, k } from "./pt";

export const webDevelopmentCyprusPl = {
  lang: "pl",
  group: "web-development-cyprus",
  slug: "tworzenie-stron-internetowych-na-cyprze",
  title: "Tworzenie stron internetowych na Cyprze",
  heading: "Tworzenie stron internetowych na Cyprze dla polskich firm i firm obsługujących Polaków",
  excerpt:
    "Projektuję i buduję strony internetowe dla firm na Cyprze — w Limassol, Pafos, Larnace i Nikozji — prowadzonych przez Polaków albo obsługujących polskich turystów i mieszkańców wyspy. Jeden wykonawca zamiast studia, SEO wpisane w kod i tyle wersji językowych, ilu naprawdę potrzebują Wasi klienci. Od 2000 €.",
  seo: {
    metaTitle: "Tworzenie stron internetowych na Cyprze dla firm od 2000 €",
    metaDescription:
      "Strony dla firm na Cyprze, które prowadzą Polacy lub obsługują Polaków: Limassol, Pafos, Larnaka. Wersja polska i angielska, odpowiedzi AI. Od 2000 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Limassol, Pafos, Larnaka, Nikozja", "Strony od 2000 €", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Wycieczki po polsku", "Zapytaj o termin", "Polski · English · Ελληνικά", "Napisz na WhatsApp"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona firmowa na Cyprze: struktura, podstrony, formularze, wersje językowe", price: 2000, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Landing page jednej usługi dla firmy na Cyprze", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Przebudowa strony na Cyprze z zachowaniem pozycji w Google", price: 1000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Co buduję",
      title: "Jakie strony internetowe tworzę dla firm na Cyprze?",
      items: [
        { _key: k("o"), iconName: "layout", title: "Strona firmowa od zera", text: "Struktura, podstrony, formularze, wersje językowe" },
        { _key: k("o"), iconName: "refresh-cw", title: "Przebudowa strony na Cyprze", text: "Nowy wygląd bez utraty pozycji" },
        { _key: k("o"), iconName: "zap", title: "Landing page jednej usługi", text: "Wycieczka, wynajem, jedna oferta — jedna strona" },
        { _key: k("o"), iconName: "message-circle", title: "Wersja polska dla polskich klientów", text: "Osobne podstrony, a nie tłumacz w przełączniku" },
        { _key: k("o"), iconName: "wrench", title: "Wsparcie po uruchomieniu", text: "W cenie przez pierwsze miesiące" },
        { _key: k("o"), iconName: "sparkles", title: "Widoczność w ChatGPT i odpowiedziach AI", text: "Usługi, ceny i obszar działania tekstem" },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: platforma nieruchomości na Cyprze i inne strony wielojęzyczne",
      subtitle:
        "Pierwsza realizacja jest z Cypru: wielojęzyczna platforma nieruchomości z ogłoszeniami, filtrami i widocznością w wyszukiwarce zbudowaną bez kupowania linków. Obok — strona agencji edukacyjnej rozwinięta z jednego kraju na dziesięć, strona remontów i inwestycji, wielojęzyczna strona usług dla studentów i strona konsultantki zbudowana wokół jednej specjalizacji.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "seo-case-study-education-agency",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
        "consultant-website-design-retail-analytics",
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Projektuję i buduję strony internetowe dla firm na Cyprze sam: strukturę, projekt, wykonanie i uruchomienie, bez przekazywania projektu między ludźmi. Ta strona jest dla polskojęzycznych przedsiębiorców na wyspie i dla firm, których klientami są Polacy."),

        h2("Strona internetowa firmy na Cyprze: najpierw ustalamy, kto jest klientem"),
        p("„Strona dla firmy na Cyprze” brzmi jak jedno zadanie, ale polskojęzyczny przedsiębiorca na wyspie zwykle ma jedną z trzech sytuacji, i każda wymaga innej strony. Pomylenie ich to najczęstszy powód, dla którego strona wygląda dobrze, a nie przynosi zapytań."),
        h3("Polscy turyści na Cyprze: wycieczki, wynajem i usługi po polsku"),
        p("Polacy przylatują na Cypr co sezon, a część z nich szuka przewodnika, wycieczki, wynajmu samochodu albo apartamentu po polsku, jeszcze w domu. Strona dla nich żyje kalendarzem sezonu: oferta, ceny i dostępność muszą być aktualne przed wakacjami, a nie w ich trakcie. Wersja polska jest tu głównym językiem, angielska — drugim."),
        h3("Polacy mieszkający na wyspie: usługi dla polskiej społeczności"),
        p("Biuro rachunkowe, gabinet, salon, firma remontowa albo agent nieruchomości z polskojęzyczną obsługą trafia do wąskiej, ale wiernej grupy klientów. Tu decydują wizytówka Google z zaznaczonym językiem polskim, opinie i szybki kontakt przez WhatsApp, a nie rozbudowana strona."),
        h3("Polska firma ze spółką na Cyprze, której klienci są w Polsce"),
        p(
          "Jeśli firma ma siedzibę na Cyprze, a klientów w Polsce, strona nie powinna zaczynać się od cypryjskiego adresu. Potrzebna jest strona pod polski rynek: polskie frazy, polskie wyniki wyszukiwania, polskie oczekiwania klientów. Wtedy właściwa jest raczej usługa ",
          link("pozycjonowania strony", "/pl/oferty/strategia-i-optymalizacja-seo"),
          " w Polsce niż „strona na Cyprze”.",
        ),

        h2("Tworzenie stron internetowych w Limassol, Pafos, Larnace i Nikozji"),
        p("Pracuję z firmami z całej wyspy zdalnie i tak zwykle wygląda ta praca: pliki, treści i akceptacje przechodzą przez internet, nikt nie musi jechać na spotkanie w sprawie nagłówka. Między miastami różni się nie wykonanie, tylko odbiorca:"),
        li("Limassol — najwięcej firm międzynarodowych i usług dla biznesu; strona prawie zawsze potrzebuje angielskiego, a polski ma sens, jeśli obsługujecie polskie firmy i pracowników"),
        li("Pafos — turystyka, nieruchomości i duża społeczność obcokrajowców; dla polskich turystów wersja polska bywa najmocniejszym atutem"),
        li("Larnaka — lotnisko, krótkie pobyty i lokalne usługi; tu liczy się mapa Google i szybki kontakt"),
        li("Nikozja — administracja, finanse i B2B, gdzie strona jest czytana przez ludzi sprawdzających, czy firma jest wiarygodna"),
        p("Ile wersji językowych dostaje strona, sprawdzam na danych, a nie z przyzwyczajenia: nie ma sensu płacić za wersję grecką, jeśli nikt nie szuka Waszej usługi po grecku."),

        h2("Wersja polska, angielska i grecka: osobne podstrony zamiast tłumacza w przełączniku"),
        p("Strona w jednym języku z dołożoną wtyczką tłumaczącą obsługuje źle każdą grupę klientów. Wyszukiwarka traktuje stronę przetłumaczoną maszynowo jako słabszą wersję samej siebie, a turysta, który trafia na podstronę w niewłaściwym języku, wychodzi. Każda wersja językowa dostaje więc własne adresy, własne frazy i teksty pisane dla swojego odbiorcy, a nie przekład zdanie po zdaniu."),
        p("Układ podstron od początku projektuję z najdłuższym językiem w środku. To samo zdanie po polsku bywa wyraźnie dłuższe niż po angielsku, a układ narysowany pod angielską wersję łamie się na polskiej."),

        h2("WhatsApp, Viber i formularz: jak klienci na Cyprze kontaktują się z firmą"),
        p("Na Cyprze wiele zapytań nie przychodzi przez formularz, tylko przez komunikator. Przycisk WhatsApp przypięty na telefonie u dołu każdej podstrony, a dla części lokalnych klientów także Viber, często przynosi więcej zapytań niż najstaranniej zaprojektowany formularz. Formularz zostaje dla tych, którzy wolą pisać — i trafia tam, gdzie naprawdę czytacie wiadomości."),

        h2("Zakres prac przy tworzeniu strony internetowej na Cyprze"),
        li("podstrona dla każdej usługi zamiast jednej strony z listą wszystkiego, bo klient szuka jednej usługi, a nie katalogu"),
        li("struktura zaplanowana pod to, czego ludzie szukają, w każdym języku osobno"),
        li("projekt graficzny w cenie, nigdy na osobnej fakturze"),
        li("szybkość na telefonie, sprawdzona na podstronach, które zarabiają, a nie tylko na stronie głównej"),
        li("panel, w którym sami zmienicie ceny, terminy i ofertę bez dzwonienia do programisty"),
        li("dane strukturalne i fakty czytelne dla Google i asystentów AI"),

        h2("Przebudowa strony na Cyprze bez utraty pozycji w Google"),
        p(
          "Jeśli strona już przynosi ruch, przebudowa to moment, w którym najczęściej się go traci. Chroni go nudna praca: mapa wszystkich obecnych adresów, przekierowanie dla każdego zmienionego, przeniesione dane strukturalne i szybkość oraz teksty, które zarabiały, zostawione tam, gdzie były. Szczegóły na stronie ",
          link("przebudowa strony internetowej", "/pl/oferty/przebudowa-strony-internetowej"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa na Cyprze"),
        p("Strona firmowa kosztuje od 2000 €. Landing page jednej usługi — 700–1400 €. Przebudowa z zachowaniem pozycji — od 1000 €. Firmom na Cyprze wystawiam faktury w euro. Cenę podnoszą liczba podstron usług, liczba wersji językowych, integracja z systemem, którego już używacie, i to, czy teksty istnieją, czy trzeba je napisać. Projekt graficzny jest zawsze w cenie."),
        p(
          "Strony nieruchomości na Cyprze mają osobną usługę: ",
          link("SEO dla nieruchomości na Cyprze", "/pl/seo-dla-nieruchomosci-na-cyprze"),
          ", a jak powstawała platforma z portfolio, opisuję w artykule ",
          link("strona agencji nieruchomości na Cyprze", "/pl/blog/strona-agencji-nieruchomosci-cypr"),
          ".",
        ),

        h2("Ile trwa stworzenie strony internetowej na Cyprze"),
        p("Landing page powstaje w dwa do trzech tygodni, strona firmowa w cztery do sześciu, strona z ogłoszeniami albo kontami użytkowników dłużej i wyceniana osobno. Termin rzadko wydłuża kod. Wydłużają go treści i decyzje: kto akceptuje teksty, które usługi dostają własne podstrony, które języki są naprawdę potrzebne. Na czas kończą się projekty, w których po stronie klienta decyduje jedna osoba."),
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla firmy na Cyprze",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co bym zbudował, w jakich językach i za jaką cenę.",
      contextLabel: "Nazwa firmy albo obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Gdzie działa firma?", options: ["Limassol", "Pafos", "Larnaka lub Nikozja", "Poza Cyprem"] },
        { _key: k("z"), question: "Kim są Wasi klienci?", options: ["Polscy turyści", "Polacy mieszkający na Cyprze", "Klienci w Polsce", "Cypryjczycy i obcokrajowcy"] },
        { _key: k("z"), question: "Czego potrzebujecie?", options: ["Nowa strona", "Przebudowa", "Landing page", "Coś niestandardowego"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Firma z Cypru w odpowiedziach ChatGPT i AI (GEO, AEO)"),
        p("Turyści i klienci coraz częściej pytają ChatGPT, Perplexity, Gemini albo przegląd od AI w Google, zanim otworzą wyszukiwarkę: „polski przewodnik w Pafos”, „kto zrobi stronę dla firmy w Limassol”. Asystent odpowiada z tekstu, który potrafi przeczytać, i ze źródeł, które się ze sobą zgadzają. Strona musi więc mieć usługi i ceny zapisane tekstem, a nie na obrazkach, dane strukturalne zgodne z treścią i tę samą nazwę firmy, adres i nazwy usług na stronie, w wizytówce Google i w katalogach."),
        p(
          "Doprowadzenie istniejącej strony do takiego stanu to osobna usługa: ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Tworzenie stron internetowych na Cyprze: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona internetowa na Cyprze?", "Strona firmowa od 2000 €, landing page jednej usługi 700–1400 €, przebudowa z zachowaniem pozycji od 1000 €. Cenę podnoszą liczba podstron, języków i integracji. Projekt graficzny jest w cenie, faktura w euro."],
          ["Czy strona firmy na Cyprze potrzebuje wersji polskiej?", "Jeśli Waszymi klientami są polscy turyści albo Polacy mieszkający na wyspie — tak, i to jako osobne podstrony, a nie tłumacz w przełączniku. Jeśli klienci są Cypryjczykami i obcokrajowcami, ważniejsze są angielski i grecki."],
          ["Mam spółkę na Cyprze, a klientów w Polsce. Jakiej strony potrzebuję?", "Strony pod polski rynek: polskie frazy, polska wersja jako główna i pozycjonowanie w polskich wynikach. Cypryjski adres w stopce nie przeszkadza, ale strona nie powinna być budowana „pod Cypr”."],
          ["Czy pracujesz z firmami w Pafos i Limassol?", "Tak, i z całej wyspy. Praca odbywa się zdalnie, jak większość projektów stron: treści, akceptacje i przekazanie idą przez internet. Między miastami różnią się odbiorcy i języki, nie wykonanie."],
          ["Czy masz doświadczenie z firmą z Cypru?", "Tak — wielojęzyczna platforma nieruchomości na Cyprze, w portfolio powyżej: ogłoszenia z filtrami, cztery wersje językowe i widoczność w wyszukiwarce zbudowana bez kupowania linków."],
          ["Czy przebudowa strony nie zaszkodzi pozycjom w Google?", "Nie, jeśli zrobiona jest porządnie: każdy obecny adres ma mapę i przekierowanie, a dane strukturalne, szybkość i teksty, które zarabiały, zostają. Bez tego przebudowa kosztuje miesiące pozycji."],
          ["Ile trwa stworzenie strony?", "Dwa do trzech tygodni dla landing page, cztery do sześciu dla strony firmowej, dłużej dla ogłoszeń i kont użytkowników. Termin częściej wydłużają treści i decyzje niż kod."],
          ["Czy firma z Cypru może pojawiać się w odpowiedziach ChatGPT?", "Tak, jeśli jest co zacytować: usługi, ceny i obszar działania zapisane tekstem, dane strukturalne i te same dane firmy wszędzie. Postęp mierzę stałym zestawem pytań do ChatGPT, Perplexity i Gemini przed pracą i po niej."],
          ["Do kogo należy strona?", "Do Was: kod, domena, treści i wszystkie dostępy. Niczego nie zatrzymuję jako zabezpieczenia."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę internetową na Cyprze: co mi wysłać"),
        p("Napiszcie, czym zajmuje się firma, w którym mieście działa, kim są klienci i w jakich językach szukają, oraz co istnieje dziś — link, jeśli strona jest, albo nic, jeśli jej nie ma. Odpowiem w ciągu dnia roboczego, co bym zbudował, w jakich językach i za jaką cenę. Jeśli landing page załatwi sprawę za ułamek ceny pełnej strony, powiem to wprost."),
      ],
    },
  ],
};
