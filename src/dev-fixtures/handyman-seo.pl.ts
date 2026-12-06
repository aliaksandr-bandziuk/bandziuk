// Landing page fixture: pozycjonowanie strony złotej rączki (PL), group
// «handyman-seo». Stage 3 of the GSC marked-queries plan (06.12.2026): EN
// /seo-for-handyman-services had no PL version; marked PL phrase
// «pozycjonowanie firmy remontowej» (demand 0) goes into an H2 and text.
//
// Market version of the EN angle: a złota rączka usually has too many small
// calls, not too few — the work raises job value and shortens driving: pages
// for named jobs worth the trip, a «pół dnia pracy» package for a list of
// small fixes, districts instead of «i okolice», a minimum charge, the
// licensed-work boundary (electrical, gas) written down, landlords as a
// repeating client. Lead portals are not named.
//
// Cannibalisation: the WEBSITE page /pl/strona-internetowa-dla-zlotej-raczki
// (build) — linked; electricians → /pl/pozycjonowanie-strony-elektryka.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const handymanSeoPl = {
  lang: "pl",
  group: "handyman-seo",
  slug: "pozycjonowanie-strony-zlotej-raczki",
  title: "Pozycjonowanie strony złotej rączki",
  heading: "Pozycjonowanie strony złotej rączki i małej firmy remontowej",
  excerpt:
    "Zajmuję się pozycjonowaniem stron złotych rączek i małych firm remontowych: podstrony napraw, do których opłaca się dojechać, pakiet „pół dnia pracy”, obszar i minimalna stawka na stronie, wizytówka Google i widoczność w odpowiedziach AI — mierzone w wartości zleceń, a nie w liczbie telefonów.",
  seo: {
    metaTitle: "Pozycjonowanie strony złotej rączki i firmy remontowej",
    metaDescription:
      "SEO dla złotej rączki i firmy remontowej: podstrony konkretnych napraw, pakiet „pół dnia”, obszar dojazdu, wizytówka Google, odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Złote rączki i małe firmy remontowe", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Złota rączka w pobliżu", "Montaż telewizora na ścianie", "Pół dnia pracy", "Dojazd: Mokotów, Ursynów"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony złotej rączki i wizytówki Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony napraw, pakiet pół dnia, obszar dojazdu, wizytówka", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony złotej rączki lub firmy remontowej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony złotej rączki?",
      answer: "Pozycjonowanie strony złotej rączki obejmuje podstrony konkretnych napraw, do których opłaca się dojechać, pakiet „pół dnia pracy” na listę drobnych usterek, obszar dojazdu z nazwami dzielnic, minimalną stawkę i ceny „od”, osobną część dla wynajmujących, wizytówkę Google i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Podstrona każdej naprawy, która się opłaca", text: "Montaż, meble, silikon, drzwi" },
        { _key: k("o"), iconName: "activity", title: "Pakiet „pół dnia pracy”", text: "Lista drobnych napraw w jednym przyjeździe" },
        { _key: k("o"), iconName: "map-pin", title: "Obszar dojazdu i wizytówka Google", text: "Dzielnice zamiast „i okolice”" },
        { _key: k("o"), iconName: "credit-card", title: "Minimalna stawka i ceny „od”", text: "Mniej telefonów o zlecenia za 50 zł" },
        { _key: k("o"), iconName: "users", title: "Wynajmujący i zarządcy najmu", text: "Klient, który wraca co miesiąc" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Usługi i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony złotej rączki", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie złotej rączki", value: "od 3500 zł / mies.", note: "podstrony, mapa, opinie, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: lokalne firmy usługowe, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm usługowych, które zdobywają klientów z wyszukiwarki, map i opinii — ta sama praca, której potrzebuje złota rączka: podstrony usług, mocna wizytówka Google i raporty w zleceniach.",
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
      title: "Wycena pozycjonowania strony złotej rączki",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Ile osób pracuje w firmie?", options: ["Pracuję sam", "Dwie–trzy osoby", "Ekipa remontowa", "Więcej"] },
        { _key: k("z"), question: "Czego chcecie więcej?", options: ["Większych zleceń", "Stałych klientów, np. wynajmujących", "Zleceń bliżej siebie", "Po prostu więcej telefonów"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron złotych rączek i małych firm remontowych: audyt, poprawki na stronie i w wizytówce Google, raport w zleceniach."),
        p("Złota rączka rzadko ma za mało telefonów. Częściej ma ich za dużo — w sprawie zleceń za 50 zł na drugim końcu miasta — więc wynik liczę w średniej wartości zlecenia i w krótszym dojeździe, a nie w liczbie zapytań."),

        h2("Pozycjonowanie firmy remontowej i złotej rączki: większe zlecenia zamiast więcej telefonów"),
        p("Większość branż przychodzi do mnie, bo telefon milczy. U złotej rączki telefon dzwoni cały czas, tylko połowa dnia schodzi na dojazdy do prac na czterdzieści minut. Kalendarz jest pełny, samochód ciągle w drodze, a na koniec miesiąca pieniądze nie odzwierciedlają ani jednego, ani drugiego."),
        p("Dlatego celem nie jest wolumen. Celem jest wyższa średnia wartość zlecenia i krótszy średni dojazd, i to te dwie liczby porównuję przed pracą i po niej. To zmienia, co powstaje na stronie: nie podstrona na najszersze możliwe hasło, tylko podstrony prac, których chcecie, z minimalną stawką i obszarem podanymi tak wyraźnie, że reszta odsieje się sama."),

        h2("„Złota rączka w pobliżu” i „mąż na godzinę”: największe wyszukiwania, najmniej opłacalne zlecenia"),
        p("To hasła, które sprzedaje każda agencja i o które pyta każdy właściciel. Przynoszą dokładnie te zlecenia, których nie warto brać: jedna półka dwie dzielnice dalej, porównywana z ofertą sąsiada."),
        p("Wygrać je to zapełnić kalendarz pracą, która po doliczeniu dojazdu przynosi stratę."),
        p("Opłacają się wyszukiwania, które nazywają pracę:"),
        li("„montaż telewizora na ścianie”, „składanie mebli”, „montaż drzwi wewnętrznych”"),
        li("„wymiana silikonu w łazience”, „montaż karniszy i rolet”, „zabudowa rur”"),
        li("„drobne naprawy przed wynajmem mieszkania”, „malowanie jednego pokoju”"),
        p("Każda taka praca dostaje własną podstronę: co obejmuje, ile trwa, od ile kosztuje i zdjęcia z tej konkretnej pracy, a nie ogólna galeria."),
        p("Prace, które bierzecie tylko z braku lepszych, zostają bez podstron — podstrony przyciągają więcej tego samego."),
        h3("Pakiet „pół dnia pracy”: lista drobnych napraw w jednym przyjeździe"),
        p("Najbardziej opłacalna podstrona złotej rączki nie dotyczy żadnej pracy, tylko czasu. Prawie każde mieszkanie ma listę: drzwi, które się zacinają, dwa obrazy do powieszenia, cieknący kran, karnisz, półka. Ludzie odkładają telefon, bo żadna pozycja z osobna nie wydaje się warta przyjazdu."),
        p("Podstrona, która sprzedaje pół dnia albo cały dzień pracy, mówi, ile drobnych napraw zwykle się w nim mieści, i prosi o listę ze zdjęciami, zamienia to wahanie w zlecenie. Jeden dojazd, jedno rozłożenie narzędzi, cztery godziny pracy i klient, który zadzwoni znowu za pół roku."),
        h3("Obszar dojazdu, minimalna stawka i prace, których nie wykonujecie"),
        p(
          "Trzy zdania usuwają większość zbędnych telefonów: lista dzielnic albo gmin zamiast „Warszawa i okolice”, minimalna stawka za przyjazd i stawka godzinowa, oraz jasna granica — których prac elektrycznych i gazowych, wymagających uprawnień, nie wykonujecie. Fachowiec, który pisze, czego nie dotyka, wygląda na kogoś, kto zna przepisy. Elektrycy mają osobną stronę: ",
          link("pozycjonowanie strony elektryka", "/pl/pozycjonowanie-strony-elektryka"),
          ".",
        ),

        h2("Wynajmujący, zarządcy najmu i wspólnoty: stały klient złotej rączki"),
        p("Jeden wynajmujący z ośmioma mieszkaniami jest wart więcej niż czterdzieści gospodarstw domowych i szuka inaczej: liczy się czas reakcji, faktura, możliwość zostawienia kluczy, stały cennik i przygotowanie mieszkania między najemcami w jednej wizycie. Nic z tego nie ma na stronie pisanej dla właścicieli mieszkań, a podstrona, która na to odpowiada, trafia do klienta dzwoniącego co miesiąc, a nie raz."),

        h2("Wizytówka Google złotej rączki: kategoria, obszar działania i opinie"),
        p(
          "O wyborze złotej rączki często decyduje mapa. Wizytówka potrzebuje właściwej kategorii, obszaru działania zamiast domowego adresu, jeśli nie przyjmujecie klientów na miejscu, listy usług z cenami „od” i zdjęć z realizacji podpisanych rodzajem pracy. Opinie, które wymieniają pracę — „montaż drzwi i listew, Ursynów” — pomagają pojawiać się na tę pracę. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Strona internetowa dla złotej rączki i pozycjonowanie: od czego zacząć"),
        p(
          "Bez podstron napraw i formularza na listę ze zdjęciami pozycjonowanie nie ma na czym pracować. Jeśli obecna strona to jedna wizytówka z numerem, zaczynamy od niej; jak ją buduję, opisuję na stronie ",
          link("strona internetowa dla złotej rączki", "/pl/strona-internetowa-dla-zlotej-raczki"),
          ". Portale ze zleceniami dają telefony od razu, ale klient porównuje tam przede wszystkim cenę; własna strona i wizytówka zostają Wasze.",
        ),

        h2("Złota rączka w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Coraz więcej osób pyta ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „kto na Mokotowie zamontuje telewizor na ścianie z płyty g-k” albo „ile kosztuje złota rączka za godzinę w Krakowie”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić. Dla złotej rączki optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("prace, obszar dojazdu, minimalną stawkę i ceny „od” zapisane tekstem"),
        li("dane strukturalne firmy usługowej z listą usług"),
        li("te same dane na stronie, w wizytówce Google i w katalogach firm"),
        p(
          "Sprawdzam, jak asystenci opisują firmę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony złotej rączki"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony napraw, pakiet pół dnia, obszar dojazdu, porządek w wizytówce: 1000–3000 zł."),
        li("Stałe pozycjonowanie złotej rączki albo firmy remontowej — nowe podstrony, mapa i opinie, widoczność w AI i raporty: od 3500 zł miesięcznie."),
        p(
          "Złota rączka pracująca sama zwykle dostaje większość efektu z audytu, wizytówki i kilku podstron; stała praca opłaca się firmie z ekipą. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony złotej rączki: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony złotej rączki?", "Audyt kosztuje od 1000 zł, jednorazowe prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Pojedynczej osobie zwykle wystarczy audyt z jednorazowymi pracami; stałą kwotę podaję po krótkim opisie."],
          ["Mam za dużo drobnych telefonów. Czy SEO coś tu zmieni?", "Tak, jeśli celem jest wartość zlecenia, a nie liczba telefonów. Podstrony prac, które się opłacają, pakiet pół dnia, minimalna stawka i obszar dojazdu na stronie zmieniają, kto dzwoni."],
          ["Czy podawać ceny na stronie złotej rączki?", "Tak, jako ceny „od” i minimalną stawkę za przyjazd. Odsiewają zlecenia, które się nie opłacają, a asystenci AI chętnie cytują ceny zapisane tekstem."],
          ["Złota rączka czy mąż na godzinę — jak pisać na stronie?", "Obie nazwy, bo klienci używają obu. Główne słowo wybieram po danych wyszukiwania dla Waszego miasta, a drugie pojawia się w tekście i w wizytówce."],
          ["Czy złota rączka bez lokalu może mieć wizytówkę Google?", "Tak, jako firma z obszarem działania. Adres domowy można ukryć, jeśli nie przyjmujecie klientów na miejscu."],
          ["Czy warto mieć osobną podstronę dla wynajmujących?", "Tak, jeśli chcecie stałych klientów. Wynajmujący pyta o czas reakcji, fakturę, klucze i stały cennik, a strona dla właścicieli mieszkań na to nie odpowiada."],
          ["Czy klienci znajdą złotą rączkę przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: prace, obszar, ceny i godziny zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Ile trwa pozycjonowanie złotej rączki?", "Zmiany w wizytówce bywają widoczne po kilku tygodniach. Nowe podstrony napraw zwykle potrzebują dwóch do czterech miesięcy, w dużych miastach dłużej."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony złotej rączki: co mi wysłać"),
        p(
          "Wyślijcie stronę, jeśli jest, link do wizytówki Google, dzielnice albo gminy, w których pracujecie, i prace, których chcecie więcej. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
