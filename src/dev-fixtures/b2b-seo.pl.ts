// Landing page fixture: pozycjonowanie strony firmy B2B (PL), group «b2b-seo».
// Stage 3 of the GSC marked-queries plan (04.12.2026): EN /b2b-seo (34
// impressions a week, 8,200 a month across its phrases) and RU
// /ru/prodvizhenie-b2b had no PL version. Market version for Polish B2B
// companies — written for this market, not translated from b2b-seo.en.
//
// Axis: a Polish B2B company sells at home and very often exports — to
// Germany first — so the same catalogue has to be found in Polish and in the
// buyer's language; buyers come through RFQ e-mails, catalogues and B2B
// directories as much as through Google; the sales cycle runs through a
// buying committee. Phrases: pozycjonowanie B2B, SEO B2B, pozycjonowanie firm
// B2B, marketing B2B (mentioned only: ads and social are not offered).
//
// Cannibalisation: manufacturers in depth → /pl/pozycjonowanie-strony-firmy-
// produkcyjnej; SaaS → /pl/pozycjonowanie-strony-saas; Germany as a market →
// /pl/oferty/lokalizacje/pozycjonowanie-na-rynek-niemiecki; building the site
// → /pl/strona-dla-firmy-produkcyjnej. This page stays general B2B and sends
// readers there.
// Owner's rules: every SEO page covers AI search (GEO, AEO); never say there
// are no clients from the visitor's industry.
import { p, h2, li, link, k } from "./pt";

export const b2bSeoPl = {
  lang: "pl",
  group: "b2b-seo",
  slug: "pozycjonowanie-strony-firmy-b2b",
  title: "Pozycjonowanie strony firmy B2B",
  heading: "Pozycjonowanie strony firmy B2B: zapytania od firm, a nie ruch",
  excerpt:
    "Zajmuję się pozycjonowaniem stron firm B2B — producentów, hurtowni, dystrybutorów, firm IT i usługowych: podstrony branż i zastosowań, karty produktów z parametrami tekstem, wersje językowe na eksport i widoczność w odpowiedziach AI, mierzone w zapytaniach ofertowych, a nie w odwiedzinach.",
  seo: {
    metaTitle: "Pozycjonowanie strony firmy B2B i SEO B2B | Bandziuk",
    metaDescription:
      "SEO B2B: podstrony branż i produktów, parametry tekstem, wersje na eksport, lista dostawców w ChatGPT i zapytania liczone w CRM. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Wyszukiwarka + listy dostawców w AI", "Audyt od 1000 zł", "Odpowiedź w ciągu dnia roboczego"],
  heroPhonePoints: ["Taśmy transportowe dla spożywki", "Pobierz kartę techniczną", "Zapytanie ofertowe", "Polecany przez ChatGPT"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO firmy B2B: strona, frazy, katalog i śledzenie zapytań", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace SEO B2B: podstrony branż i produktów, wersje językowe, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony firmy B2B", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony firmy B2B?",
      answer: "Pozycjonowanie strony firmy B2B obejmuje frazy z działu handlowego sprawdzone w danych, podstrony branż i zastosowań, karty produktów z parametrami tekstem, wersje językowe na rynki eksportowe, obecność na listach dostawców w ChatGPT i śledzenie zapytań w CRM. Audyt kosztuje od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "search", title: "Frazy z działu handlowego, sprawdzone w danych", text: "Niskie wolumeny, ale od prawdziwych kupujących" },
        { _key: k("o"), iconName: "layers", title: "Podstrony branż i zastosowań", text: "Pisane z Waszymi inżynierami, nie z szablonu" },
        { _key: k("o"), iconName: "file-text", title: "Karty produktów, które się pozycjonują", text: "Parametry tekstem, karty techniczne, zapytanie" },
        { _key: k("o"), iconName: "message-circle", title: "Wersje językowe na eksport", text: "Niemiecka, angielska — frazy osobno dla rynku" },
        { _key: k("o"), iconName: "sparkles", title: "Na listach dostawców w AI", text: "Fakty, które ChatGPT i przegląd AI mogą zacytować" },
        { _key: k("o"), iconName: "trending-up", title: "Zapytania liczone w CRM", text: "Raport w leadach i szansach, nie w wizytach" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO firmy B2B", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie firmy B2B", value: "od 3500 zł / mies.", note: "podstrony, eksport, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: wielojęzyczne strony nastawione na zapytania, które zbudowałem i pozycjonowałem",
      subtitle:
        "Wspólne ze stroną B2B: jedna struktura w dziesięciu krajach i kilku językach, formularze zbierające to, czego potrzebuje dział handlowy, i SEO liczone w zapytaniach, a nie w odwiedzinach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "full-multilingual-website-development-and-seo-for-student-services",
        "architecture-website-rebuild-and-seo-scan",
        "renovation-and-investment-website-with-premium-design",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony firmy B2B",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w śledzeniu zapytań — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co sprzedaje firma?", options: ["Produkty przemysłowe lub komponenty", "Hurt i dystrybucja", "Oprogramowanie lub usługi IT", "Usługi dla firm"] },
        { _key: k("z"), question: "Gdzie są klienci?", options: ["W Polsce", "W Polsce i w Niemczech", "W kilku krajach UE", "Poza UE"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron firm, które sprzedają innym firmom: producentów, hurtowni, dystrybutorów, software house'ów i firm usługowych B2B. Robię to sam, jako jeden specjalista, który buduje też strony. Miara jest prosta: ile właściwych firm znajduje Was w wyszukiwarce i w odpowiedziach AI i prosi o ofertę, próbkę albo prezentację."),

        h2("Pozycjonowanie B2B: wynik liczony w zapytaniach ofertowych, a nie w ruchu"),
        p("SEO B2B używa tych samych narzędzi co każde pozycjonowanie, ale celuje w inny wynik. Sklep internetowy wygrywa skalą: tysiące wizyt, mały procent kupujących. Firmie B2B może wystarczyć dziesięć dobrych zapytań miesięcznie, a jedna podpisana umowa potrafi opłacić rok pracy. To zmienia trzy pytania:"),
        li("kto szuka: inżynier szukający części, zaopatrzeniowiec porównujący dostawców, kierownik szukający oprogramowania"),
        li("co wpisuje: problem, parametr, zastosowanie albo normę — rzadko nazwę Waszej kategorii"),
        li("co jest wynikiem: zapytanie ofertowe, prośba o próbkę, prezentacja albo rozmowa z handlowcem, od firmy pasującej do profilu klienta"),
        p("Ruch, który nie dochodzi do rozmowy z działem handlowym, nie jest wynikiem i nie raportuję go jako wyniku."),

        h2("SEO B2B: frazy o małym wolumenie i dużej wartości"),
        p("Większość narzędzi pokazuje w B2B zera. „Zawór higieniczny DN50 stal nierdzewna”, „producent kosmetyków private label”, „WMS dla operatora logistycznego” mogą mieć dziesięć wyszukiwań miesięcznie albo żadnego zmierzonego. To często najlepsze frazy, jakie firma B2B ma: kto je wpisuje, wie dokładnie, czego potrzebuje."),
        p("Dlatego dobór fraz zaczynam od działu handlowego, a nie od narzędzia:"),
        li("słowa, których klienci używają w zapytaniach ofertowych, mailach i rozmowach — często inne niż nazwy w Waszym katalogu"),
        li("problemy, które kupujący opisują, zanim wiedzą, jaki produkt je rozwiązuje"),
        li("normy, materiały, numery katalogowe i certyfikaty, po których filtrują"),
        li("konkurencja i zamienniki, z którymi Was porównują"),
        p("Potem sprawdzam te frazy w danych, patrzę, co pokazują wyniki — producentów, platformy, katalogi, poradniki — i wybieram te, na które Wasza podstrona może się wypozycjonować i doprowadzić do zapytania."),

        h2("Komitet zakupowy i długi cykl sprzedaży w pozycjonowaniu firm B2B"),
        p("Zakup B2B rzadko zależy od jednej osoby. Inżynier sprawdza, czy produkt pasuje, dział zakupów porównuje ceny i warunki, kierownik akceptuje ryzyko, czasem dochodzą finanse albo IT. Cykl trwa tygodnie albo miesiące, a każda z tych osób szuka czego innego w innym momencie. Plan pozycjonowania daje każdej podstronę:"),
        li("inżynier lub specjalista: parametry, tolerancje, kompatybilność, montaż, dokumentacja"),
        li("zaopatrzenie: minimum logistyczne, terminy dostaw, warunki, certyfikaty, jak złożyć zapytanie"),
        li("decydent: realizacje, referencje, jak firma pilnuje jakości i ryzyka, kto nią kieruje"),
        li("wszyscy na początku: poradniki opisujące problem i sposoby jego rozwiązania"),
        p("Każda podstrona prowadzi do następnego kroku: z poradnika do karty produktu, z karty produktu do formularza zapytania."),

        h2("Podstrony branż i zastosowań w pozycjonowaniu strony firmy B2B"),
        p("Kupujący szukają według własnej branży i zadania: „folia do pakowania mrożonek”, „CRM dla spedycji”, „posadzka antystatyczna do montażu elektroniki”. Strona zbudowana tylko według Waszych kategorii produktów te wyszukiwania traci. Lukę wypełniają dwa typy podstron:"),
        li("podstrony branż — jedna dla każdego sektora, z jego wymaganiami, normami, typowymi problemami i pasującymi produktami"),
        li("podstrony zastosowań — jedna dla każdego zadania, które rozwiązuje produkt, z warunkami, udokumentowanymi wynikami i jasnym następnym krokiem"),
        p("Działają tylko wtedy, gdy niosą prawdziwą wiedzę branżową: pojęcia, przepisy, zastrzeżenia, które zgłasza kupujący z tego sektora. Szablon z podmienioną nazwą branży Google odfiltrowuje, a kupujący pomija. Buduję je z krótkich rozmów z Waszymi handlowcami i technikami."),
        p(
          "Producenci znajdą szczegóły swojej branży na stronie ",
          link("pozycjonowanie strony firmy produkcyjnej", "/pl/pozycjonowanie-strony-firmy-produkcyjnej"),
          ", a firmy z oprogramowaniem w modelu abonamentowym na stronie ",
          link("pozycjonowanie strony SaaS", "/pl/pozycjonowanie-strony-saas"),
          ".",
        ),

        h2("Karty produktów i katalog w SEO B2B: parametry tekstem, a nie w PDF"),
        p("U producentów i dystrybutorów na karcie produktu ląduje większość wartościowych wyszukiwań, a wiele katalogów ten ruch traci:"),
        li("parametry są tylko w PDF, więc sama strona nie ma tekstu, który mógłby się pozycjonować"),
        li("tysiące kombinacji filtrów tworzą zduplikowane adresy"),
        li("nazwy produktów to wewnętrzne kody, których nikt nie wpisuje"),
        li("karta kończy się bez możliwości zapytania o cenę, próbkę albo rysunek"),
        p(
          "Karta, która się pozycjonuje, ma najważniejsze parametry tekstem, krótki opis słowami kupującego, kartę techniczną do pobrania, dane strukturalne produktu i formularz zapytania na tej samej stronie. Jak buduję strony producentów wokół katalogu i zapytań ofertowych, opisuję na stronie ",
          link("strona dla firmy produkcyjnej", "/pl/strona-dla-firmy-produkcyjnej"),
          ".",
        ),

        h2("Pozycjonowanie firmy B2B na eksport: wersja niemiecka, angielska i kolejne rynki"),
        p("Polska firma B2B bardzo często sprzedaje też za granicę, najczęściej najpierw do Niemiec. Niemiecki inżynier i polski zaopatrzeniowiec opisują ten sam element innymi słowami i innymi normami, więc wersja niemiecka nie może być tłumaczeniem polskiej. Co działa:"),
        li("osobny adres dla każdego języka lub rynku, napisany albo poprawiony przez kogoś, kto zna terminologię branży w tym języku"),
        li("znaczniki hreflang łączące wersje, żeby Google pokazywał każdemu właściwą"),
        li("dobór fraz osobno dla każdego rynku, bo wolumeny i konkurencja są inne"),
        li("lokalne sygnały zaufania: dostawa do tego kraju, kontakt lub dystrybutor na miejscu, certyfikaty tam uznawane"),
        p(
          "Pracuję po polsku, angielsku i rosyjsku. Rynek niemiecki opisuję osobno na stronie ",
          link("pozycjonowanie stron w Niemczech", "/pl/oferty/lokalizacje/pozycjonowanie-na-rynek-niemiecki"),
          ", a kilka rynków naraz na stronie ",
          link("SEO międzynarodowe", "/pl/oferty/seo-miedzynarodowe"),
          ".",
        ),

        h2("Pozycjonowanie B2B w ChatGPT i przeglądzie AI w Google: lista dostawców (GEO, AEO)"),
        p("Kupujący B2B coraz częściej proszą ChatGPT, Perplexity, Gemini albo przegląd od AI w Google o propozycje dostawców, zanim otworzą listę linków: „którzy producenci w Polsce robią taśmy transportowe do kontaktu z żywnością”, „porównaj systemy WMS dla średniego operatora logistycznego”. Asystent zwraca krótką listę, a firma, której na niej nie ma, może nie zostać wzięta pod uwagę. Dla firmy B2B optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("co robicie, dla jakich branż, w jakich krajach i od jakiego zamówienia — zapisane jako fakty na podstronach"),
        li("certyfikaty, normy i moce produkcyjne tekstem, a nie tylko jako logotypy"),
        li("podstrony zastosowań i porównań, które odpowiadają na pytania zadawane asystentom"),
        li("te same dane firmy na stronie, LinkedInie, w katalogach B2B i na listach stowarzyszeń branżowych"),
        p(
          "Sprawdzam, jak asystenci opisują Waszą firmę i konkurencję przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Jakość zapytań i CRM: jak liczyć wynik pozycjonowania B2B"),
        p("W B2B przydatnym raportem jest lista zapytań i tego, co się z nimi stało. Ustawiam to na początku:"),
        li("konwersje w GA4 dla zapytań ofertowych, umówionych prezentacji, telefonów i pobrań, ze stroną, na której zaczęła się wizyta"),
        li("źródło i strona wejścia przekazywane z formularzem do Waszego CRM — HubSpot, Pipedrive, Salesforce albo innego — żeby handlowcy widzieli, które zapytania przyszły z wyszukiwarki"),
        li("krótkie comiesięczne sprawdzenie z działem handlowym: które zapytania z wyszukiwarki były trafne, a które stały się szansami sprzedaży"),
        p("Przy długim cyklu przychód z takiego zapytania pojawia się po miesiącach i CRM to jedyne miejsce, gdzie da się go policzyć."),

        h2("Techniczne SEO strony B2B: katalogi, PDF, treści za formularzem i szybkość"),
        p("Strony B2B mają wspólny zestaw problemów technicznych, które blokują pozycje bez względu na jakość treści:"),
        li("poradniki i raporty za formularzem, bez otwartej strony, którą wyszukiwarka może przeczytać — rozwiązaniem jest otwarte streszczenie z formularzem na pełny plik"),
        li("PDF pozycjonujące się zamiast kart produktów, więc odwiedzający ląduje w pliku bez nawigacji i bez przycisku kontaktu"),
        li("panele klientów, cenniki i strony testowe otwarte do indeksowania"),
        li("katalogi renderowane tylko przez JavaScript, które wyszukiwarki i roboty AI czytają z opóźnieniem albo wcale"),
        p(
          "Większość z nich naprawiam w pierwszym miesiącu albo dwóch. Więcej na stronie ",
          link("SEO techniczne", "/pl/oferty/seo-techniczne"),
          ".",
        ),

        h2("Agencja marketingu B2B czy jeden specjalista SEO B2B"),
        p("Agencja zwykle sprzedaje zespół: opiekuna klienta, stratega, copywriterów, specjalistę od linków — często razem z szerszym pakietem marketingu B2B: reklamami, LinkedInem, mailingiem. To pasuje firmom, które potrzebują wielu kanałów i mają kogoś, kto agencją pokieruje."),
        p("Ja pracuję jako jeden specjalista: robię badanie fraz, rozmawiam z Waszymi ekspertami, piszę podstrony, poprawiam kod i czytam dane z CRM. Nie prowadzę reklam ani social mediów. Kogokolwiek wybierzecie, zapytajcie:"),
        li("Czy raport pokaże zapytania i szanse sprzedaży, czy tylko pozycje i ruch?"),
        li("Kto będzie rozmawiał z naszymi technikami i kto pisze podstrony branż?"),
        li("Do kogo należą treści, strona i konta, jeśli zakończymy współpracę?"),
        li("Czy jest minimalny okres umowy i dlaczego?"),

        h2("Ile kosztuje pozycjonowanie strony firmy B2B"),
        li("Audyt SEO B2B — strona, frazy, katalog, problemy techniczne i śledzenie zapytań: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony branż i zastosowań, szablony kart produktów, wersje językowe, dane strukturalne, śledzenie w CRM: 1000–3000 zł."),
        li("Stałe pozycjonowanie firmy B2B — nowe podstrony, rynki eksportowe, widoczność w AI i raporty w zapytaniach: od 3500 zł miesięcznie, w bardzo konkurencyjnych branżach od 5500 zł."),
        p(
          "Wiele firm B2B z niszowym produktem dostaje większość efektu z audytu i kilku mocnych podstron branż i produktów; audyt pokazuje, czy stała praca jest potrzebna. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony firmy B2B: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony firmy B2B?", "Audyt kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w bardzo konkurencyjnych branżach od 5500 zł. Stałą cenę podaję po krótkim opisie firmy, produktów i rynków."],
          ["Czy SEO opłaca się firmie B2B, skoro wolumeny są tak małe?", "Zwykle tak. Dziesięć wyszukiwań miesięcznie od inżynierów albo zaopatrzeniowców szukających dokładnie Waszego produktu bywa warte więcej niż tysiące wizyt konsumentów. Liczy się to, czy szukający mogą zostać klientami, i to sprawdzam, zanim powstanie jakakolwiek podstrona."],
          ["Ile trwa pozycjonowanie firmy B2B?", "Poprawki techniczne i lepsze karty produktów bywają widoczne po kilku tygodniach. Nowe podstrony branż i zastosowań zwykle potrzebują dwóch do czterech miesięcy. Przy długim cyklu sprzedaży przychód z tych zapytań pojawia się jeszcze później, dlatego śledzenie w CRM ustawiam od początku."],
          ["Czy potrzebujemy osobnej strony po niemiecku?", "Jeśli sprzedajecie do Niemiec — tak, jako osobne adresy z frazami dobranymi dla niemieckiego rynku, a nie tłumaczenie polskiej wersji. Niemiecki kupujący szuka innymi słowami i porównuje z innymi dostawcami."],
          ["Agencja marketingu B2B czy jeden specjalista?", "Jeśli potrzebujecie reklam, social mediów i SEO od jednego dostawcy, pasuje agencja. Jeśli potrzebujecie wyszukiwarki zrobionej dobrze przez kogoś, kto rozumie też stronę i rozmawia bezpośrednio z Waszymi technikami, zwykle wystarczy jeden specjalista i kosztuje mniej."],
          ["Jak piszesz o produktach technicznych dla inżynierów?", "Z Waszych ludzi i dokumentów: kart technicznych, zapytań ofertowych, nagranych rozmów handlowych i krótkich wywiadów z inżynierami. Ja układam i piszę podstrony pod wyszukiwarkę, Wasi eksperci sprawdzają każde zdanie techniczne przed publikacją."],
          ["Czy kupujący B2B naprawdę wybierają dostawców przez ChatGPT?", "Wielu używa ChatGPT, Perplexity albo przeglądu od AI w Google do zbudowania pierwszej listy dostawców i porównania opcji. Asystenci budują ją z tego, co mogą przeczytać o każdej firmie, więc jasne fakty na stronie i spójne dane w innych miejscach decydują, czy się na niej znajdziecie."],
          ["Czy połączysz zapytania z wyszukiwarki z naszym CRM?", "Tak, z każdym CRM, który przyjmuje dane z formularzy albo ma integrację: HubSpot, Pipedrive, Salesforce i inne. Każde zapytanie niesie źródło i stronę wejścia, więc handlowcy widzą, które podstrony przynoszą prawdziwe szanse sprzedaży."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony firmy B2B: co mi wysłać"),
        p(
          "Wyślijcie nazwę firmy i stronę, co sprzedajecie i do jakich branż, w jakich krajach i językach, jakiego CRM używacie oraz dwa, trzy przykłady zapytań, których chcecie więcej. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
