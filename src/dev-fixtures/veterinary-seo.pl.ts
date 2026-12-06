// Landing page fixture: pozycjonowanie strony kliniki weterynaryjnej (PL),
// group «veterinary-seo». Stage 3 of the GSC marked-queries plan (04.12.2026):
// EN /veterinary-seo (33 impressions a week, «vet seo service» at 18.7) and
// RU /ru/prodvizhenie-veterinarnoy-kliniki had no PL version. Market version
// for Polish veterinary practices — written for this market, not translated.
//
// Axis: in Poland the kind of practice is a legal category (gabinet,
// przychodnia, lecznica, klinika weterynaryjna — ustawa o zakładach
// leczniczych dla zwierząt), and owners search by it: «lecznica
// weterynaryjna całodobowa», «weterynarz całodobowy», «klinika weterynaryjna
// [miasto]». Prices are searched directly («kastracja kota cena», «szczepienie
// psa cena»). No veterinary advertising code is cited — not checked against
// the source; the page only says not to promise outcomes.
//
// Cannibalisation: the vet clinic WEBSITE → /pl/strona-dla-przychodni-
// weterynaryjnej (build, not SEO); this page links there.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const veterinarySeoPl = {
  lang: "pl",
  group: "veterinary-seo",
  slug: "pozycjonowanie-strony-kliniki-weterynaryjnej",
  title: "Pozycjonowanie strony kliniki weterynaryjnej",
  heading: "Pozycjonowanie strony kliniki weterynaryjnej, lecznicy i gabinetu weterynaryjnego",
  excerpt:
    "Zajmuję się pozycjonowaniem stron klinik, lecznic i gabinetów weterynaryjnych: dyżury i pomoc całodobowa, podstrony zabiegów z cenami, gatunki, wizytówka Google i widoczność w odpowiedziach AI — mierzone w umówionych wizytach.",
  seo: {
    metaTitle: "Pozycjonowanie strony weterynarza i kliniki weterynaryjnej",
    metaDescription:
      "SEO dla weterynarza: weterynarz całodobowy, podstrony zabiegów z cenami, psy, koty i zwierzęta egzotyczne, wizytówka Google, odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Gabinety, lecznice i kliniki", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Weterynarz całodobowy", "Kastracja kota — cena", "Umów wizytę", "Psy, koty, egzotyki"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO kliniki weterynaryjnej: strona i wizytówka Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace SEO: podstrony zabiegów i gatunków, dyżury, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony kliniki weterynaryjnej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony kliniki weterynaryjnej?",
      answer: "Pozycjonowanie strony kliniki weterynaryjnej obejmuje podstronę dyżurów i pomocy całodobowej, podstrony zabiegów z cenami, gatunków i profilaktyki, wizytówkę Google z aktualnymi godzinami, opinie właścicieli zwierząt i fakty czytelne dla ChatGPT. Audyt kosztuje od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "phone", title: "Dyżury i pomoc całodobowa", text: "Godziny, telefon i dojazd tam, gdzie szuka się w nocy" },
        { _key: k("o"), iconName: "layers", title: "Podstrony zabiegów z cenami", text: "Szczepienia, kastracja, chip, stomatologia, USG" },
        { _key: k("o"), iconName: "grid", title: "Psy, koty i zwierzęta egzotyczne", text: "Osobne podstrony dla gatunków, które leczycie" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google kliniki", text: "Kategoria, godziny, zdjęcia i opinie" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Usługi, godziny i gatunki do zacytowania" },
        { _key: k("o"), iconName: "trending-up", title: "Raport w umówionych wizytach", text: "Telefony i rezerwacje, nie tylko pozycje" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO kliniki weterynaryjnej", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie kliniki weterynaryjnej", value: "od 3500 zł / mies.", note: "podstrony, mapa, opinie, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: lokalne firmy usługowe, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm usługowych, które zdobywają klientów z wyszukiwarki, map i opinii — ta sama praca, której potrzebuje klinika weterynaryjna: podstrony usług, mocna wizytówka Google i raporty w telefonach i rezerwacjach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony kliniki weterynaryjnej",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa kliniki albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jaką placówkę prowadzicie?", options: ["Gabinet weterynaryjny", "Przychodnia", "Lecznica", "Klinika weterynaryjna"] },
        { _key: k("z"), question: "Czy macie dyżury całodobowe?", options: ["Tak, całą dobę", "Dyżury w weekendy", "Nie"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron gabinetów, przychodni, lecznic i klinik weterynaryjnych sam — strona, wizytówka Google i dane o wyszukiwaniach — więc osoba, która znajduje problem, jest tą samą, która go naprawia. Wynik liczę w umówionych wizytach: właściciel szczeniaka, który zapisuje się na serię szczepień, właścicielka kota umawiająca kastrację, telefon o 23:00 w sprawie psa, który zjadł czekoladę."),

        h2("Gabinet, przychodnia, lecznica czy klinika weterynaryjna: jak szukają właściciele zwierząt"),
        p("W Polsce rodzaj placówki to kategoria z ustawy o zakładach leczniczych dla zwierząt, a właściciele szukają właśnie według niej: „lecznica weterynaryjna całodobowa”, „klinika weterynaryjna Kraków”, „gabinet weterynaryjny blisko mnie”. Nazwa placówki w tytule strony, w nagłówkach i w wizytówce powinna odpowiadać temu, czym placówka formalnie jest i co oferuje — inaczej strona pojawia się na wyszukiwania, na które nie może odpowiedzieć, albo nie pojawia się tam, gdzie powinna."),
        p("Obok rodzaju placówki właściciele wpisują trzy rzeczy: sytuację nagłą, konkretny zabieg z ceną albo gatunek zwierzęcia. Każda z nich potrzebuje własnej podstrony."),

        h2("Weterynarz całodobowy i dyżury: pozycjonowanie na wyszukiwania w nocy"),
        p("„Weterynarz całodobowy”, „dyżur weterynaryjny w niedzielę”, „pies połknął kość co robić” — te wyszukiwania są krótkie, na telefonie i często w nocy. Rozstrzyga je mapa i to, czy godziny są prawdziwe. Podstrona pomocy nagłej:"),
        li("pokazuje numer telefonu jako pierwszy element, przypięty na każdej podstronie"),
        li("mówi wprost, w jakich godzinach klinika przyjmuje nagłe przypadki, a jeśli nie całą dobę — dokąd skierować właściciela po godzinach"),
        li("opisuje, co zrobić przed przyjazdem, bez porad zastępujących wizytę"),
        li("podaje dopłatę za wizytę nocną albo świąteczną, jeśli jest"),
        p("Wizytówka z „otwarte 24 godziny”, gdy nikt nie odbiera o drugiej w nocy, kosztuje więcej niż jej brak: opinie po takiej nocy zostają na lata."),

        h2("Podstrony zabiegów z cenami: szczepienia, kastracja, chip i profilaktyka"),
        p("Właściciele często szukają usługi razem z ceną: „kastracja kota cena”, „szczepienie psa cena”, „czipowanie psa”, „usuwanie kamienia u psa”. Jedna podstrona „Usługi” nie pozycjonuje się na żadne z tych wyszukiwań. Każdy zabieg, którego chcecie więcej, dostaje własną podstronę: dla jakiego zwierzęcia, jak się przygotować, jak wygląda zabieg i rekonwalescencja, ile kosztuje albo od czego zależy cena."),
        h3("Szczepienia szczeniąt, kociąt i dorosłych zwierząt"),
        p("Kalendarz szczepień, obowiązkowe szczepienie psa przeciwko wściekliźnie, szczepienia przed wyjazdem za granicę i paszport dla zwierzęcia. To jedna z najczęstszych pierwszych wizyt, więc i jedna z najważniejszych podstron dla nowych pacjentów."),
        h3("Kastracja i sterylizacja psa i kota"),
        p("Cena w zależności od gatunku, płci i wagi, przygotowanie do zabiegu, opieka po zabiegu. Właściciele porównują ceny, więc widełki zapisane tekstem przyciągają tych, którzy w innej klinice ceny nie znaleźli."),
        h3("Stomatologia, USG i diagnostyka"),
        p("Usuwanie kamienia, ekstrakcje, USG, RTG, badania krwi. Podstrona diagnostyki mówi, co jest na miejscu, a co klinika zleca na zewnątrz — to rozstrzyga o wyborze przy podejrzeniu poważnej choroby."),

        h2("Psy, koty i zwierzęta egzotyczne: podstrony gatunków w SEO weterynaryjnym"),
        p("Właściciel królika, papugi albo jaszczurki szuka lekarza, który zna jego gatunek, i często jedzie po niego przez pół miasta. „Weterynarz od królików”, „lekarz zwierząt egzotycznych Wrocław” to wyszukiwania z małą konkurencją i dużą wartością, jeśli naprawdę leczycie te gatunki. Podstrona gatunku podaje lekarzy, którzy się nim zajmują, typowe problemy i to, jak przygotować zwierzę do wizyty."),

        h2("Wizytówka Google kliniki weterynaryjnej: kategoria, godziny i zdjęcia"),
        p("Przy „weterynarz [dzielnica]” o większości telefonów decyduje mapa. Wizytówka potrzebuje właściwej kategorii głównej, listy usług, godzin z dyżurami i świętami, prawdziwych zdjęć poczekalni, gabinetów i zespołu oraz linku do właściwej podstrony. Placówka z dwiema lokalizacjami potrzebuje wizytówki i podstrony dla każdej."),
        p(
          "Mechanika map i opinii dla firm z adresem jest szerzej opisana na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Opinie właścicieli zwierząt w pozycjonowaniu kliniki weterynaryjnej"),
        p("Opinie przesuwają klinikę w górę mapy i pomagają wybrać między dwiema nazwami. Lepiej działa stała praktyka niż akcja: krótka wiadomość z linkiem po każdej wizycie, wysyłana do wszystkich, a nie tylko do zadowolonych. Opinie, które wymieniają lekarza i zabieg — „dr Kowalska, kastracja kotki” — pomagają klinice pojawiać się na te usługi. Kupowanie opinii łamie zasady Google."),
        p("Odpowiedź na krytyczną opinię jest spokojna i rzeczowa, bez szczegółów leczenia, z zaproszeniem do rozmowy telefonicznej."),

        h2("Treści o zdrowiu zwierząt: podstrony pisane albo sprawdzone przez lekarza weterynarii"),
        p("Poradniki w rodzaju „co zrobić, gdy pies zjadł czekoladę” albo „kiedy kastrować kota” przyciągają właścicieli, zanim w ogóle szukają kliniki. Google traktuje je jak treści o zdrowiu, więc działają tylko wtedy, gdy podpisuje je lekarz weterynarii z imienia i nazwiska, z datą ostatniego przeglądu, bez obietnic efektu leczenia i z jasną informacją, kiedy trzeba przyjechać natychmiast. Strukturę i szkic przygotowuję ja, medycynę poprawia lekarz."),

        h2("Pozycjonowanie kliniki weterynaryjnej w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Właściciele zwierząt coraz częściej pytają ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „który weterynarz w okolicy leczy króliki” albo „czy to nagły przypadek, jeśli pies wymiotuje”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić. Dla kliniki optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("usługi, gatunki, godziny, dyżury, ceny i lekarzy zapisane tekstem"),
        li("dane strukturalne opisujące placówkę weterynaryjną z usługami i lokalizacjami"),
        li("odpowiedzi na częste pytania właścicieli na podstronach, sprawdzone przez lekarza"),
        li("te same dane kliniki na stronie, w wizytówce Google i w katalogach"),
        p(
          "Sprawdzam, jak asystenci opisują klinikę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Agencja marketingu weterynaryjnego czy specjalista SEO: którą część robię"),
        p(
          "Agencje marketingu weterynaryjnego zwykle sprzedają pakiet: reklamy, social media, newsletter, czasem stronę na własnej platformie, a pozycjonowanie jest jedną z części. Ja robię tylko pozycjonowanie, jako jeden specjalista, który buduje też strony. Nie prowadzę reklam ani social mediów. Jeśli sama strona wymaga przebudowy, jak ją robię, opisuję na stronie ",
          link("strona dla przychodni weterynaryjnej", "/pl/strona-dla-przychodni-weterynaryjnej"),
          ". Kogokolwiek wybierzecie, zapytajcie, do kogo należą strona i wizytówka i czy raport pokazuje wizyty, czy tylko pozycje.",
        ),

        h2("Ile kosztuje pozycjonowanie strony kliniki weterynaryjnej"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony dyżurów, zabiegów i gatunków, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie kliniki weterynaryjnej — nowe podstrony, mapa i opinie, widoczność w AI i raporty z wizyt: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Gabinet z jedną lokalizacją w średnim mieście często dostaje większość efektu z audytu i kilku mocnych podstron. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony kliniki weterynaryjnej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony kliniki weterynaryjnej?", "Audyt strony i wizytówki Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie placówki."],
          ["Ile trwa pozycjonowanie gabinetu weterynaryjnego?", "Poprawki w wizytówce i na istniejących podstronach bywają widoczne po kilku tygodniach. Nowe podstrony zabiegów i gatunków zwykle potrzebują dwóch do czterech miesięcy, w dużych miastach dłużej."],
          ["Czy podawać ceny zabiegów na stronie?", "Tak, choćby jako widełki. Właściciele szukają usług razem z ceną, a asystenci AI chętnie cytują ceny zapisane tekstem. Klinika, która ceny ukrywa, traci tych, którzy porównują."],
          ["Jak pojawić się na „weterynarz całodobowy”?", "Tylko jeśli naprawdę przyjmujecie w nocy: godziny w wizytówce, osobna podstrona pomocy nagłej z telefonem na górze i opisem dyżurów. Jeśli dyżurów nie ma, lepiej napisać, dokąd skierować właściciela po godzinach, niż obiecywać dostępność."],
          ["Czy mała lecznica może wygrać z dużą siecią klinik?", "W swojej okolicy — często tak. Wygrywa tym, czego szablonowa strona sieci nie pokaże: nazwiskami lekarzy, gatunkami, które naprawdę leczy, opiniami wymieniającymi lekarzy i dobrze prowadzoną wizytówką."],
          ["Kto pisze poradniki o zdrowiu zwierząt?", "Ja przygotowuję dane o wyszukiwaniach, strukturę i szkic, a lekarz weterynarii poprawia i zatwierdza treść. Pod tekstem jest jego imię, nazwisko i data przeglądu."],
          ["Czy właściciele zwierząt znajdą klinikę przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: usługi, gatunki, godziny, dyżury i ceny zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać, więc cennik na obrazku wyłącza klinikę z odpowiedzi."],
          ["Czy pracujesz z klinikami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym mieście."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony kliniki weterynaryjnej: co mi wysłać"),
        p(
          "Wyślijcie nazwę placówki, link do strony i wizytówki Google, rodzaj placówki, godziny i dyżury, gatunki, które leczycie, i zabiegi, których chcecie więcej. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
