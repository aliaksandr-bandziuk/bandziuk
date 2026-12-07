// Landing page fixture: pozycjonowanie strony studia tatuażu (PL), group
// «tattoo-seo». Stage 3 of the GSC marked-queries plan (06.12.2026), batch 7:
// EN /seo-for-tattoo-artists listed «create PL, RU»; PL demand for the SEO
// phrase is below the Google Ads threshold — the page uses how Poles search
// for a tattoo: «tatuaż [miasto]», styles (fine line, minimalistyczne,
// realistyczne, blackwork, lettering), «cover up tatuażu», walk-in / «tatuaż
// od ręki», guest spot, zadatek, «cena tatuażu».
// Spine as on EN: clients choose an artist and a style, not a shop; cover-ups
// are the highest-intent search; walk-ins, waiting time and guest spots
// decide the enquiry. Scar camouflage only without medical claims.
// Neighbour: /pl/strona-internetowa-dla-studia-tatuazu (the website page).
// Owner's rules: every SEO page covers AI search (GEO, AEO); no invented
// numbers; never say there are no clients from the trade.
import { p, h2, h3, li, link, k } from "./pt";

export const tattooSeoPl = {
  lang: "pl",
  group: "tattoo-seo",
  slug: "pozycjonowanie-strony-studia-tatuazu",
  title: "Pozycjonowanie strony studia tatuażu",
  heading: "Pozycjonowanie strony studia tatuażu i tatuatora",
  excerpt:
    "Zajmuję się pozycjonowaniem stron studiów tatuażu i tatuatorów: podstrony artystów i stylów, cover upy, wolne terminy i guest spoty, wizytówka Google i widoczność w odpowiedziach AI — tak, żeby klient szukający stylu w swoim mieście trafił do właściwej ręki.",
  seo: {
    metaTitle: "Pozycjonowanie strony studia tatuażu — Google i AI",
    metaDescription:
      "SEO dla studia tatuażu: podstrony artystów i stylów, cover up, tatuaż od ręki, guest spoty, ceny, wizytówka Google i odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Studia tatuażu i tatuatorzy", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Tatuaż fine line w moim mieście", "Cover up tatuażu", "Tatuaż od ręki", "Guest spot — terminy"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony studia tatuażu i wizytówki Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony artystów i stylów, cover up, ceny, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony studia tatuażu", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony studia tatuażu?",
      answer: "Pozycjonowanie strony studia tatuażu obejmuje podstronę każdego artysty i każdego stylu, którego chcecie więcej, osobną podstronę cover upów, aktualne informacje o tatuażu od ręki, terminach i guest spotach, ceny minimalne, wizytówkę Google ze zdjęciami wygojonych prac i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "users", title: "Podstrona każdego artysty", text: "Style, prace, terminy, czego nie robi" },
        { _key: k("o"), iconName: "layers", title: "Podstrony stylów", text: "Fine line, realizm, blackwork, lettering" },
        { _key: k("o"), iconName: "refresh-cw", title: "Cover up i poprawki", text: "Najbardziej zdecydowany klient w branży" },
        { _key: k("o"), iconName: "calendar", title: "Od ręki, terminy i guest spoty", text: "Trzy odpowiedzi, które decydują o zapytaniu" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google", text: "Godziny, zdjęcia wygojonych prac, opinie" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Style, artyści i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony studia tatuażu", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie studia tatuażu", value: "od 3500 zł / mies.", note: "podstrony, mapa, opinie, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: lokalne firmy usługowe, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm, które zdobywają klientów z wyszukiwarki, map i opinii — ta sama praca, której potrzebuje studio tatuażu: osobne podstrony usług, mocna wizytówka Google i raporty w zapytaniach i rezerwacjach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony studia tatuażu",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa studia albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Ilu artystów pracuje w studiu?", options: ["Tylko ja", "Dwóch–trzech", "Czterech i więcej", "Plus goście"] },
        { _key: k("z"), question: "Czego chcecie więcej?", options: ["Dużych projektów", "Cover upów i poprawek", "Tatuaży od ręki", "Konkretnego stylu"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron studiów tatuażu i tatuatorów: strona, wizytówka Google i dane o wyszukiwaniach w Waszym mieście. Wynik liczę w zapytaniach i rezerwacjach, a nie w odsłonach."),

        h2("Pozycjonowanie strony studia tatuażu: klient szuka stylu i miasta, nie studia"),
        p("Prawie nikt nie szuka „studio tatuażu” w ogóle. Klient wpisuje styl i miejsce albo problem:"),
        li("styl — „tatuaż fine line Kraków”, „minimalistyczne tatuaże Warszawa”, „tatuaż realistyczny portret”, „blackwork Wrocław”"),
        li("problem — „cover up tatuażu”, „zakrycie starego tatuażu”, „poprawa tatuażu”"),
        li("pilna sprawa — „tatuaż od ręki”, „tatuaż bez zapisów dziś”"),
        p("Typowa strona studia nie odpowiada na żadne z nich: strona główna, „nasi artyści” z sześcioma nazwiskami i linkami do Instagrama, cennik „od” i formularz. Jedna podstrona nie wygra ośmiu stylów naraz."),

        h2("Podstrona każdego tatuatora i każdego stylu"),
        p("W tej branży jednostką SEO jest artysta i styl, a nie studio. Klient wybiera rękę. Każdy artysta dostaje podstronę: style, w których naprawdę pracuje, prace, które to pokazują, czego nie podejmuje, na kiedy ma wolne terminy i jak się zapisać."),
        li("nazywajcie style tak, jak nazywają je klienci, nawet jeśli dla Was są nieprecyzyjne"),
        li("piszcie, czego artysta nie robi — oszczędza to zapytań obu stronom"),
        li("aktualizujcie terminy, bo nieaktualne „wolne terminy” kosztują zaufanie"),
        li("pokazujcie zdjęcia wygojonych prac, nie tylko świeżych"),

        h3("Cover up i poprawki tatuażu: podstrona dla najbardziej zdecydowanego klienta"),
        p("Ktoś, kto szuka cover upu, ma tatuaż, którego żałuje, i jest gotów zapłacić. To trudna praca i dlatego zasługuje na własną podstronę, a nie zdanie w FAQ."),
        p("Podstrona odpowiada na to, czego klient sam nie oceni: co da się zakryć, a czego nie, jak ciemny musi być nowy wzór, ile sesji to zajmie, kiedy rozsądniej najpierw rozjaśnić tatuaż laserem i ile kosztuje w porównaniu z nowym tatuażem tej samej wielkości."),
        p("Jeśli studio zajmuje się też kamuflażem blizn, tekst nie może obiecywać efektów medycznych. Opisujcie efekt wizualny i przebieg pracy, bez słów o leczeniu czy korekcie."),

        h2("Tatuaż od ręki, terminy i guest spoty: trzy odpowiedzi, które decydują o zapytaniu"),
        p("Trzy pytania padają ciągle, a odpowiedź na nie mało które studio ma na stronie: czy robicie tatuaże od ręki i w jakie dni, jak długo czeka się do każdego artysty, kto przyjeżdża gościnnie i jak się do niego zapisać."),
        p("Guest spot ma swój termin. Artysta, który przyjeżdża na tydzień, ma nazwisko, którego ludzie już szukają. Podstrona opublikowana trzy tygodnie wcześniej, z datami i sposobem zapisu, łapie wyszukiwania jego nazwiska razem z Waszym miastem. Opublikowana dwa dni przed przyjazdem nie łapie niczego."),

        h2("Tatuaż w pobliżu: wizytówka Google i lokalne pozycjonowanie studia"),
        p(
          "Przy tatuażu od ręki i pierwszej konsultacji większość klientów nie dociera do strony. Patrzy na mapę, oceny, zdjęcia i godziny i idzie do jednego z pierwszych trzech studiów. Wizytówka potrzebuje poprawnych godzin, także dni zamknięcia, zdjęć studia i wygojonych prac, usług nazwanych tak, jak nazywają je klienci, i odpowiedzi na opinie Waszym głosem. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h3("Cena tatuażu na stronie: kwota minimalna, stawka i przykład"),
        p("Większość studiów nie podaje cen, żeby nie odstraszać. Efekt bywa odwrotny: klient, który chce znać rząd wielkości, idzie do studia, które go podaje, a zapytania przychodzą od osób z budżetem dużo mniejszym od opisanego projektu."),
        p("Kwota minimalna, stawka godzinowa albo dzienna, zasady zadatku i przykład, ile zwykle kosztuje dany rozmiar w danym stylu, zmniejszają liczbę zapytań i podnoszą ich jakość. Kwotę zapisaną tekstem może też zacytować wyszukiwarka i asystent AI."),

        h2("Strona internetowa dla studia tatuażu i Instagram a pozycjonowanie"),
        p(
          "Instagram to portfolio i miejsce dla stałych klientów, ale dociera do osób, które już oglądają tatuaże. Wyszukiwarka dociera do kogoś, kto wczoraj postanowił zakryć stary tatuaż i nigdy nie słyszał o Waszym studiu. Jeśli problemem jest sama strona — brak podstron artystów, zapisu z załącznikiem, informacji o pielęgnacji — to osobna praca: ",
          link("strona internetowa dla studia tatuażu", "/pl/strona-internetowa-dla-studia-tatuazu"),
          ".",
        ),

        h2("Studio tatuażu w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Pytanie „kto robi fine line w moim mieście i na kiedy ma terminy” coraz częściej trafia do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google. Klient chce dwóch–trzech nazwisk z uzasadnieniem, a nie sześćdziesięciu profili. Dla studia tatuażu optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("style i artystów zapisanych tekstem, a nie tylko na zdjęciach"),
        li("kwotę minimalną lub stawkę, którą da się zacytować"),
        li("aktualne terminy i informację o tatuażach od ręki"),
        li("te same dane na stronie, w wizytówce Google i w katalogach"),
        p(
          "Sprawdzam, jak asystenci opisują studio przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony studia tatuażu"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony artystów i stylów, cover up, ceny, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie studia tatuażu — nowe podstrony, guest spoty, mapa i opinie, widoczność w AI i raporty z zapytań: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Tatuatorowi pracującemu samemu często wystarczy audyt, wizytówka i kilka mocnych podstron stylów. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony studia tatuażu: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony studia tatuażu?", "Audyt strony i wizytówki Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie studia."],
          ["Czy Instagram nie wystarczy studiu tatuażu?", "Instagram to portfolio i kontakt ze stałymi klientami. Wyszukiwarka dociera do osób, które jeszcze Was nie znają i szukają stylu albo cover upu w swoim mieście. To dwie różne role."],
          ["Po co każdemu artyście osobna podstrona?", "Bo klient szuka stylu, a Wasi artyści pracują w różnych. Jedna podstrona z sześcioma nazwiskami nie wygra żadnego z tych wyszukiwań, a profil na Instagramie wysyła klienta na platformę, która decyduje, co zobaczy dalej."],
          ["Czy podawać ceny tatuaży na stronie?", "Kwotę minimalną i stawkę godzinową albo dzienną — tak. Zapytań jest mniej, ale są lepsze, a wyszukiwarka i asystenci AI mają kwotę do zacytowania zamiast zgadywania katalogu."],
          ["Czy da się wypozycjonować stronę na „cover up tatuażu”?", "Zwykle tak, bo mało kto pisze tę podstronę porządnie. Pozycji nie obiecuję; piszę podstronę, która odpowiada na to, czego klient sam nie oceni, i dbam, żeby została znaleziona."],
          ["Ile trwa pozycjonowanie studia tatuażu?", "Wyszukiwania lokalne i tatuaże od ręki ruszają zwykle szybciej, bo mapa reaguje szybciej. Podstrony stylów potrzebują od trzech do sześciu miesięcy."],
          ["Czy ChatGPT poleci moje studio?", "Coraz częściej, jeśli ma co zacytować: style, artystów, ceny minimalne, terminy i adres zapisane tekstem i zgodne z wizytówką Google. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz ze studiami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym mieście. Podstrony artystów piszę ja, a każdy artysta poprawia swoją."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony studia tatuażu: co mi wysłać"),
        p(
          "Wyślijcie nazwę studia, link do strony, wizytówki Google i Instagrama, miasto, listę artystów ze stylami i to, czego chcecie więcej. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
