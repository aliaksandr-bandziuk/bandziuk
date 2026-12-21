// Landing page fixture: Tworzenie stron internetowych w Warszawie (PL), group
// «web-development-warsaw». Rewrite of the existing old-template page on the
// landing template, same address /pl/tworzenie-stron-internetowych-warszawa.
// Phrases (research/pseo): strony internetowe warszawa 1000 (metaTitle, H2,
// intro), tworzenie stron internetowych warszawa 590 (H1, H2, FAQ).
// Model: the PL city pages (tworzenie-stron-internetowych-krakow.pl.ts), but
// Warsaw is where I work: meetings in person possible (old page).
// Kept from the old page: local market (faktura VAT, payments, districts),
// development and SEO from one person, local search, languages, meetings;
// all 6 old FAQ questions; every internal link: Warsaw SEO pages per
// industry, local SEO, migration, blog guides and the 15 other city pages.
// Portfolio: five Warsaw businesses.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s city or industry.
import { p, h2, li, link, k } from "./pt";

export const webDevelopmentWarsawPl = {
  lang: "pl",
  group: "web-development-warsaw",
  slug: "tworzenie-stron-internetowych-warszawa",
  title: "Tworzenie stron internetowych w Warszawie",
  heading: "Tworzenie stron internetowych w Warszawie",
  excerpt:
    "Tworzę strony internetowe i prowadzę SEO dla firm z Warszawy: działalność zarejestrowana tutaj, faktura VAT, praca po polsku, angielsku i rosyjsku, spotkanie na żywo, gdy projekt tego wymaga. Jedna osoba od pierwszej rozmowy do uruchomienia, za cenę z cennika.",
  seo: {
    metaTitle: "Strony internetowe Warszawa: projekt i cennik | Bandziuk",
    metaDescription:
      "Tworzenie stron internetowych w Warszawie: projekt, wykonanie i SEO od jednej osoby, faktura VAT, BLIK, wersje PL/EN/UA, Mapy Google i AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie + SEO", "Od 3000 zł", "Faktura VAT w Warszawie"],
  heroPhonePoints: ["Otwarte dziś · Wola", "Cennik na stronie", "Umów serwis", "PL · EN"],
  heroVisual: "site",
  heroSite: {
    tone: "steel",
    brand: "Serwis Rowerowy Wola",
    domain: "serwis-wola.example",
    nav: ["Usługi", "Cennik", "Dojazd"],
    navCta: "Umów serwis",
    title: "Naprawa i serwis rowerów na Woli",
    subline: "Serwis od ręki, odbiór roweru z Woli i Ochoty. Mówimy po polsku i angielsku.",
    phoneLine: "Dziś otwarte 10:00–19:00",
    primary: "Umów serwis",
    secondary: "WhatsApp",
    banner: "Przegląd przed sezonem",
    bannerNote: "Zarezerwuj termin, zanim zacznie się wiosna",
    rows: ["Przegląd podstawowy | dziś", "Centrowanie koła | w tym tygodniu"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona internetowa albo landing page dla firmy z Warszawy, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Wielostronicowa strona firmy z Warszawy z wersjami językowymi, SEO lokalnym i integracjami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa firmy z Warszawy?",
      answer: "Strona internetowa firmy z Warszawy potrzebuje podstron usług i dzielnic, które obsługujecie, wersji polskiej i angielskiej, a często ukraińskiej, danych dla Map Google zgodnych z wizytówką, płatności, których oczekują klienci, czyli BLIK i Przelewy24, formularzy zgodnych z RODO oraz faktów zapisanych tekstem dla asystentów AI. Strona albo landing kosztuje 3000–6000 zł, wielostronicowa strona z językami i integracjami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Podstrony usług i dzielnic", text: "Mokotów, Wola, Praga — tam, gdzie są Wasi klienci" },
        { _key: k("o"), iconName: "languages", title: "Polski, angielski i więcej", text: "Każda wersja pisana dla czytelnika, nie tłumacz maszynowy" },
        { _key: k("o"), iconName: "map-pin", title: "Widoczność w Warszawie", text: "Dane strukturalne zgodne z wizytówką Google" },
        { _key: k("o"), iconName: "credit-card", title: "BLIK, Przelewy24 i faktura VAT", text: "Płatności i formalności, których oczekują klienci" },
        { _key: k("o"), iconName: "search", title: "SEO od początku, nie po fakcie", text: "Strona i pozycjonowanie od tej samej osoby" },
        { _key: k("o"), iconName: "sparkles", title: "Fakty, które AI może zacytować", text: "Usługi, ceny i dzielnice zapisane tekstem" },
      ],
      prices: [
        { _key: k("r"), label: "Strona internetowa albo landing", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Strona wielostronicowa, języki, integracje", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony internetowe zbudowane i uruchomione dla firm z Warszawy",
      subtitle:
        "Wszystkie pięć to firmy z Warszawy. Dla pracowni renowacji felg najpierw prowadziłem SEO starej strony, a potem przebudowałem ją na autorskim motywie WordPress: 68 podstron usług, cztery języki, formularz wyceny ze zdjęciem i PageSpeed 92 na telefonie. Ten sam właściciel ma przechowalnię opon ze stroną w trzech językach, którą edytuje sam. Salon Landi Room sprzedaje kurs online z płatnością Stripe i BLIK, a firma remontowo-inwestycyjna ma stronę premium w dwóch językach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "felgilab-wordpress-rebuild",
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "e-commerce-landing-page-with-secured-video-access",
        "renovation-and-investment-website-with-premium-design",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej w Warszawie",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję podstron, potrzebnych wersji językowych i stałą cenę. Pierwsza rozmowa albo spotkanie w Warszawie nic nie kosztuje.",
      contextLabel: "Nazwa firmy lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co macie teraz?", options: ["Jeszcze nie mamy strony", "Stronę, która nie przynosi zapytań", "Stronę z kreatora albo starszy WordPress", "Stronę, której brakuje drugiego języka"] },
        { _key: k("z"), question: "Kim są Wasi klienci?", options: ["Klienci z Warszawy mówiący po polsku", "Obcokrajowcy i firmy międzynarodowe", "Klienci mówiący po ukraińsku i rosyjsku", "Firmy (B2B)"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Jestem programistą i specjalistą SEO z Warszawy: sam projektuję stronę, programuję ją, ustawiam SEO i uruchamiam, bez przekazywania pracy między ludźmi. Większość pracy dzieje się zdalnie, ale działalność jest zarejestrowana tutaj, wystawiam fakturę VAT i mogę spotkać się w Warszawie, gdy pierwsza rozmowa twarzą w twarz ustali więcej niż trzy maile."),

        h2("Strony internetowe Warszawa: co wie lokalny wykonawca, a czego nie wie zdalny"),
        p("Strony da się robić skądkolwiek, więc argumentem za wykonawcą z Warszawy nie jest bliskość sama w sobie, tylko rzeczy, których ktoś spoza rynku zwykle nie wie:"),
        li("faktura zgodna z polskimi wymogami i faktury VAT, których oczekują Wasi klienci"),
        li("płatności, których szukają tu klienci: najpierw BLIK, potem Przelewy24 i karty"),
        li("jak szuka się w Warszawie: po dzielnicach nie mniej niż po mieście, po polsku, angielsku, ukraińsku i rosyjsku"),
        li("praktyczne szczegóły projektu z firmą zarejestrowaną w Polsce, w tym zgody RODO w formularzach"),
        p("Nic z tego nie jest trudne i wszystko jest tarciem, gdy jest nieznane."),

        h2("Tworzenie stron internetowych w Warszawie i SEO od jednej osoby"),
        p("Typowy układ to programista, który buduje, i specjalista SEO, który potem tłumaczy, co należało zrobić inaczej, a poprawki czekają w kolejce. Robienie obu rzeczy oznacza, że struktura podstron, SEO techniczne, dane strukturalne i szybkość to decyzje podejmowane w trakcie budowy. Dla warszawskiej pracowni renowacji felg najpierw prowadziłem SEO starej strony, a potem przebudowałem ją na autorskim motywie WordPress ze strukturą zaplanowaną przed projektem graficznym: 68 podstron usług, cztery wersje językowe, znaczniki lokalnej firmy i wydajność na telefonie podniesiona z około 50 do 92."),

        h2("Strona po polsku, angielsku i ukraińsku dla firmy z Warszawy"),
        p(
          "Warszawa ma dużą międzynarodową społeczność biznesową i wielu mieszkańców mówiących po ukraińsku i rosyjsku. Firma, która obsługuje klientów w kilku językach, potrzebuje strony, która robi to samo: każdy język ma własne adresy i znaczniki hreflang, teksty są pisane dla każdej grupy, a przełącznik prowadzi do tej samej podstrony, nie na stronę główną. Zagraniczny właściciel firmy w Warszawie nie musi wybierać między wykonawcą znającym polski rynek a takim, z którym omówi projekt w wygodnym języku. Metoda jest opisana na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Firma z Warszawy w Mapach Google: dzielnice, wizytówka i dane strukturalne"),
        p("W Warszawie usług szuka się po dzielnicach — „fizjoterapeuta Mokotów”, „serwis rowerowy Wola” — a wyniki kształtują dane o firmie, których szablonowe strony zwykle nie wdrażają poprawnie. Strona to wspiera przez:"),
        li("dane strukturalne LocalBusiness z adresem, godzinami i usługami, zgodne słowo w słowo z wizytówką Google"),
        li("podstrony dzielnic i podwarszawskich miejscowości, które naprawdę obsługujecie, każda z czymś konkretnym o tym miejscu"),
        li("odpowiedzi na lokalne pytania: parking, najbliższe metro lub tramwaj, wejście i dostęp"),
        p(
          "Pozycjonowanie firmy w Warszawie — dzielnice, Mapy Google i ceny — opisuję na stronie ",
          link("pozycjonowanie stron w Warszawie", "/pl/oferty/pozycjonowanie-stron-warszawa"),
          ", a pozycjonowanie lokalne jako usługę ogólną na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Pozycjonowanie stron firm z Warszawy według branży"),
        p("Dla kilku branż w stolicy są osobne strony z tym, jak szukają ich klienci i co trzeba zrobić:"),
        li(link("salon kosmetyczny", "/pl/oferty/pozycjonowanie-strony-salonu-kosmetycznego-warszawa"), ", ", link("warsztat samochodowy", "/pl/oferty/pozycjonowanie-strony-warsztatu-samochodowego-warszawa"), " i ", link("kancelaria prawna", "/pl/oferty/pozycjonowanie-strony-kancelarii-prawnej-warszawa")),
        li(link("gabinet stomatologiczny", "/pl/oferty/pozycjonowanie-strony-gabinetu-stomatologicznego-warszawa"), " i ", link("przychodnia", "/pl/oferty/pozycjonowanie-strony-przychodni-warszawa")),
        li(link("firma budowlana", "/pl/oferty/pozycjonowanie-strony-firmy-budowlanej-warszawa"), ", ", link("firma sprzątająca", "/pl/oferty/pozycjonowanie-strony-firmy-sprzatajacej-warszawa"), " i ", link("restauracja", "/pl/oferty/pozycjonowanie-strony-restauracji-warszawa")),

        h2("Strona firmy z Warszawy, którą czytają ChatGPT, Perplexity i Gemini"),
        p("Klienci pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „księgową w Warszawie, która mówi po angielsku” czy „serwis rowerowy na Woli czynny w sobotę”. Asystent odpowiada z tego, co może przeczytać. Dlatego usługi, ceny, dzielnice, godziny i języki trafiają do HTML jako tekst, z danymi strukturalnymi, które je nazywają. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie firmy przez asystentów generatywnych to GEO. Tak zbudowana jest moja własna strona w trzech językach i cytuje ją Bing Copilot."),
        p(
          "Utrzymanie się w tych odpowiedziach miesiąc po miesiącu opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Przebudowa albo migracja strony firmy z Warszawy bez utraty ruchu"),
        p(
          "Wiele projektów zaczyna się od strony, która już jest na coś widoczna. Przebudowa albo przeniesienie z kreatora czy starego CMS-a zachowuje pozycje tylko wtedy, gdy każdy stary adres dostaje przekierowanie 301 na nowy, a tytuły, opisy i treści przechodzą razem z nim. Kolejność prac opisuję na stronie ",
          link("migracja strony na inną platformę", "/pl/migracja-strony-na-inna-platforme"),
          ", a całe rozumowanie w tekście ",
          link("redesign strony bez utraty ruchu", "/pl/blog/redesign-strony-bez-utraty-ruchu"),
          ".",
        ),

        h2("Jak wybrać firmę albo freelancera do tworzenia stron w Warszawie"),
        p(
          "W Warszawie są setki agencji i freelancerów. Przed wyborem sprawdźcie trzy rzeczy: działające strony, które wykonawca uruchomił (a nie pliki z projektem), czy SEO i szybkość są w cenie, czy płatne osobno, i do kogo po uruchomieniu należą domena, kod i konta. Dłuższa lista jest w tekście ",
          link("jak wybrać wykonawcę strony internetowej", "/pl/blog/jak-wybrac-wykonawce-strony-internetowej"),
          ".",
        ),

        h2("Tworzenie stron internetowych w innych miastach"),
        p(
          "Strony dla firm spoza Warszawy robię zdalnie. Osobne strony mają: ",
          link("Kraków", "/pl/tworzenie-stron-internetowych-krakow"), ", ",
          link("Wrocław", "/pl/tworzenie-stron-internetowych-wroclaw"), ", ",
          link("Poznań", "/pl/tworzenie-stron-internetowych-poznan"), ", ",
          link("Gdańsk", "/pl/tworzenie-stron-internetowych-gdansk"), ", ",
          link("Łódź", "/pl/tworzenie-stron-internetowych-lodz"), ", ",
          link("Katowice", "/pl/tworzenie-stron-internetowych-katowice"), ", ",
          link("Szczecin", "/pl/tworzenie-stron-internetowych-szczecin"), ", ",
          link("Lublin", "/pl/tworzenie-stron-internetowych-lublin"), ", ",
          link("Bydgoszcz", "/pl/tworzenie-stron-internetowych-bydgoszcz"), ", ",
          link("Toruń", "/pl/tworzenie-stron-internetowych-torun"), ", ",
          link("Rzeszów", "/pl/tworzenie-stron-internetowych-rzeszow"), ", ",
          link("Białystok", "/pl/tworzenie-stron-internetowych-bialystok"), ", ",
          link("Częstochowa", "/pl/tworzenie-stron-internetowych-czestochowa"), ", ",
          link("Radom", "/pl/tworzenie-stron-internetowych-radom"), " i ",
          link("Opole", "/pl/tworzenie-stron-internetowych-opole"), ".",
        ),

        h2("Tworzenie stron internetowych Warszawa: cennik"),
        li("Strona internetowa albo landing page z projektem graficznym: 3000–6000 zł."),
        li("Wielostronicowa strona firmowa z wersjami językowymi, SEO lokalnym i integracjami: od 8500 zł."),
        li("Przebudowa istniejącej strony: od 4500 zł."),
        li("SEO osobno: jednorazowy audyt od 1000 zł, stała obsługa od 3500 zł miesięcznie."),
        p(
          "Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ", a etapy pracy na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ". Przykład tego, ile kosztuje strona lokalnej firmy usługowej, jest w tekście ",
          link("ile kosztuje strona dla warsztatu samochodowego", "/pl/blog/ile-kosztuje-strona-dla-warsztatu-samochodowego"),
          ", a koszty SEO w tekście ",
          link("ile kosztuje pozycjonowanie strony", "/pl/blog/ile-kosztuje-pozycjonowanie-strony"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Tworzenie stron internetowych w Warszawie: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona internetowa w Warszawie?", "U mnie 3000–6000 zł za stronę albo landing i od 8500 zł za wielostronicową stronę firmową z językami i integracjami; przebudowa od 4500 zł. Projekt jest w cenie. SEO osobno: audyt od 1000 zł, stała obsługa od 3500 zł miesięcznie."],
          ["Czy pracujesz tylko z firmami z Warszawy?", "Nie. Większość pracy jest zdalna, a klienci są w całej Polsce i Europie. Działalność w Warszawie oznacza fakturę VAT, znajomość lokalnego rynku i możliwość spotkania na żywo, co przy większym projekcie część klientów ceni."],
          ["Czy możemy spotkać się osobiście?", "Tak, w Warszawie, przy projektach, w których to się opłaca. Większość procesu dobrze działa przez telefon i maila i nie będę nalegał na spotkania, które nic nie wnoszą."],
          ["W jakich językach pracujesz?", "Po polsku, angielsku i rosyjsku. Dla zagranicznych właścicieli firm w Warszawie to praktyczna różnica: dostajecie kogoś, kto zna lokalny rynek i omówi projekt w wygodnym dla Was języku."],
          ["Zajmujesz się też SEO, czy tylko budujesz stronę?", "Jednym i drugim. SEO techniczne, dane strukturalne i szybkość są częścią budowy, a stałe pozycjonowanie jest dostępne osobno po uruchomieniu. Luka między tym, czego strona potrzebuje, a tym, co zostaje wdrożone, to miejsce, w którym projekty tracą najwięcej czasu."],
          ["Czy moja firma pojawi się w lokalnych wynikach wyszukiwania?", "Strona to wspiera: dane strukturalne LocalBusiness, poprawny adres i godziny oraz podstrony dzielnic, które obsługujecie. Pozycja w mapach zależy też od wizytówki Google i opinii, czyli od stałej pracy SEO."],
          ["Czy na stronie mogą być płatności BLIK?", "Tak, przez Przelewy24, Stripe albo innego operatora, razem z kartami. Dla warszawskiego salonu zbudowałem płatność kartą i BLIK-iem za kurs online."],
          ["Czy ChatGPT poleci naszą firmę?", "Może, jeśli strona jasno mówi, co robicie, gdzie, za ile i w jakich językach, a wizytówka Google mówi to samo. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać na Waszych stronach."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę internetową w Warszawie: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony albo kilka zdań o firmie, dzielnice i klientów, których obsługujecie, potrzebne języki i to, co strona ma robić najpierw. Jeśli wolicie spotkanie w Warszawie, napiszcie. Odpowiem propozycją podstron i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
