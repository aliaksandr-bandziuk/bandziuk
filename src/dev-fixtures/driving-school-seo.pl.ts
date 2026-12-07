// Landing page fixture: pozycjonowanie strony szkoły jazdy (PL), group
// «driving-school-seo». Stage 3 of the GSC marked-queries plan (06.12.2026),
// batch 7: EN /seo-for-driving-schools listed «create PL, RU»; «pozycjonowanie
// szkoły jazdy» is below the Google Ads threshold — the page uses how Poles
// search: «szkoła jazdy [miasto]», «kurs prawa jazdy kat. B cena», «prawo
// jazdy na automat», «jazdy doszkalające», «egzamin WORD [miasto]», «kurs
// prawa jazdy ekspresowy», «praca instruktor nauki jazdy».
// Spine as on EN: gearbox first (kod 78 named plainly), exam-centre (WORD)
// pages written from experience without claiming official routes, waiting
// times without numbers, intensive vs weekly, instructors as the second
// audience, the parent as the second reader. PKK named as the first step.
// Owner's rules: every SEO page covers AI search (GEO, AEO); no invented
// numbers; never say there are no clients from the trade.
import { p, h2, h3, li, link, k } from "./pt";

export const drivingSchoolSeoPl = {
  lang: "pl",
  group: "driving-school-seo",
  slug: "pozycjonowanie-strony-szkoly-jazdy",
  title: "Pozycjonowanie strony szkoły jazdy",
  heading: "Pozycjonowanie strony szkoły jazdy: kursant szuka skrzyni biegów, WORD-u i terminu",
  excerpt:
    "Zajmuję się pozycjonowaniem stron szkół jazdy i ośrodków szkolenia kierowców: podstrony kursu na automat i manual, podstrony egzaminów w WORD, kursy ekspresowe, jazdy doszkalające, ceny i wizytówka Google — mierzone w zapisach na kurs.",
  seo: {
    metaTitle: "Pozycjonowanie strony szkoły jazdy — Google i AI",
    metaDescription:
      "SEO dla szkoły jazdy: kurs na automat i manual, podstrony egzaminu WORD, kurs ekspresowy, jazdy doszkalające, ceny, wizytówka Google, AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Szkoły jazdy i OSK", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Szkoła jazdy w pobliżu", "Prawo jazdy na automat", "Kurs kat. B — cena", "Jazdy przed egzaminem WORD"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony szkoły jazdy i wizytówki Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony kursów, automat i manual, egzaminy WORD, ceny, wizytówka", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony szkoły jazdy", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony szkoły jazdy?",
      answer: "Pozycjonowanie strony szkoły jazdy obejmuje osobne podstrony kursu na automat i na manual, podstrony egzaminów w WORD, z którymi pracujecie, kurs ekspresowy i jazdy doszkalające, ceny kursów i godzin, podstronę dla instruktorów, wizytówkę Google i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "settings", title: "Automat czy manual", text: "Dwie podstrony, dwie ceny, dwa terminy" },
        { _key: k("o"), iconName: "map-pin", title: "Podstrony egzaminów WORD", text: "Wiedza, której nie ma nikt poza Wami" },
        { _key: k("o"), iconName: "clock", title: "Kurs ekspresowy i jazdy doszkalające", text: "Dwa różne zakupy" },
        { _key: k("o"), iconName: "users", title: "Podstrona dla instruktorów", text: "Rekrutacja, która ogranicza szkołę" },
        { _key: k("o"), iconName: "credit-card", title: "Ceny kursów i godzin", text: "Kursant porównuje kilka szkół naraz" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Kursy i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony szkoły jazdy", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie szkoły jazdy", value: "od 3500 zł / mies.", note: "podstrony, mapa, opinie, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: szkoły, edukacja i lokalne usługi, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm edukacyjnych i lokalnych usług, które zdobywają klientów z wyszukiwarki i map — ta sama praca, której potrzebuje szkoła jazdy: podstrony kursów, mocna wizytówka Google i raporty w zapisach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "seo-case-study-education-agency",
        "full-multilingual-website-development-and-seo-for-student-services",
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "renovation-and-investment-website-with-premium-design",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony szkoły jazdy",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa szkoły albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakie kategorie prowadzicie?", options: ["Tylko kat. B", "B i A", "B, C i CE", "Szerzej"] },
        { _key: k("z"), question: "Czego brakuje najbardziej?", options: ["Kursantów", "Instruktorów", "Kursantów na automat", "Zapisów poza sezonem"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron szkół jazdy: audyt, poprawki w kodzie i tekstach oraz comiesięczny raport z zapytań i zapisów na kurs."),

        h2("Pozycjonowanie strony szkoły jazdy: automat czy manual rozstrzyga zapis jako pierwszy"),
        p("Nikt nie szuka szkoły jazdy w ogóle. Pierwsze, co kursant ustala, to skrzynia biegów. Prawo jazdy zdane na automacie ma kod 78 i ogranicza prowadzenie do takich aut, a coraz więcej osób świadomie wybiera automat, także ze względu na samochody elektryczne."),
        p("Kursant, który zdecydował się na automat, nie rozważy szkoły, która nie pisze, że go uczy. Tymczasem wiele stron nie wspomina o tym wcale albo w jednym zdaniu na podstronie „Kursy”."),
        li("osobna podstrona kursu na automat i osobna na manual"),
        li("co oznacza kod 78, zwykłymi słowami"),
        li("ile macie aut każdego typu, bo to realne ograniczenie"),
        li("ceny dla każdego wariantu, bo zwykle się różnią"),
        li("czas oczekiwania na rozpoczęcie, który różni się jeszcze bardziej"),

        h2("Podstrony egzaminów w WORD: treść, którą może napisać tylko lokalna szkoła"),
        p("Wokół egzaminów jest stały popyt: plac manewrowy, skrzyżowania, na których ludzie oblewają, gdzie zaparkować przed egzaminem, w którym WORD czeka się krócej i na co egzaminatorzy zwracają uwagę. Kursanci szukają tego obsesyjnie w tygodniach przed egzaminem, a odpowiadają im głównie fora."),
        p("Szkoła, która co tydzień jeździ z kursantami po tym mieście, wie to wszystko. Podstrona każdego WORD, napisana z doświadczenia, trafia do kursanta dokładnie wtedy, gdy decyduje, czy wykupić jeszcze kilka jazd przed egzaminem."),
        p("Jedno zastrzeżenie: piszcie, czego wymagają tamtejsze drogi, a nie „oficjalne trasy egzaminacyjne”. Trasy się zmieniają, a lista podawana jako pewna szybko się starzeje i kosztuje zaufanie."),

        h3("Termin egzaminu i czas oczekiwania"),
        p("Czas oczekiwania na egzamin to jedno z najpilniejszych pytań kursanta. Szkoła, która aktualnie pisze, jak wygląda kolejka w WORD, z którym pracuje, jak zapisuje się na egzamin i co może, a czego nie może zrobić, żeby termin był wcześniejszy, odpowiada na coś, czego nie wyjaśnia nikt inny."),

        h2("Kurs ekspresowy, jazdy doszkalające i kurs tygodniowy to różne zakupy"),
        p("Kursant, który jeździ raz w tygodniu przez pół roku, i ktoś, kto potrzebuje prawa jazdy w trzy tygodnie do pracy, to dwóch różnych klientów. Drugi ma termin, powód, zwykle większy budżet i inne pytania: ile godzin dziennie, co jeśli nie zdąży, jakie są zasady zwrotu."),
        p("Kurs ekspresowy zasługuje na własną podstronę z ceną, planem i uczciwymi zastrzeżeniami. Jazdy doszkalające też: kupują je osoby po oblanym egzaminie i kierowcy, którzy mają prawo jazdy od lat, a boją się jeździć po mieście."),
        p("Pierwszy krok przed kursem to profil kandydata na kierowcę (PKK). Krótka podstrona, jak go założyć, odpowiada na częste pytanie i prowadzi prosto do zapisu."),

        h3("Instruktorzy nauki jazdy: drugi odbiorca strony"),
        p("Szkołę częściej ogranicza liczba instruktorów niż kursantów. Instruktorzy, którzy szukają pracy albo współpracy, też szukają w Google: warunki, samochód, rozliczenie, grafik. Mało która szkoła ma taką podstronę, więc to prawie bez konkurencji, a odpowiada na problem, który naprawdę ogranicza firmę."),

        h2("Szkoła jazdy w pobliżu: wizytówka Google i lokalne pozycjonowanie"),
        p(
          "Przy „szkoła jazdy [dzielnica]” o wyborze często decyduje mapa: oceny, zdjęcia aut, godziny biura i to, czy szkoła odpowiada na opinie. Wizytówka potrzebuje kategorii, adresu biura i placu, listy kursów i zdjęć prawdziwych samochodów. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h3("Cena kursu prawa jazdy, instruktorzy i rodzic jako drugi czytelnik"),
        p("Podawajcie ceny kursu i pojedynczej godziny: kursanci porównują kilka szkół jednego wieczoru, a szkoła bez kwot odpada. Krótko, ale prawdziwie opiszcie instruktorów — kto będzie siedział w aucie, na jakiej skrzyni i w której części miasta."),
        p("Przy większości zapisów strona ma dwóch czytelników: kursanta na telefonie i rodzica, który płaci i pyta o bezpieczeństwo, raty i zwrot pieniędzy. Strona, która odpowiada obu, wygrywa rozmowę toczącą się przy kuchennym stole."),

        h2("Szkoła jazdy w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Pytanie „która szkoła jazdy w moim mieście uczy na automacie i ile kosztuje kurs” coraz częściej trafia do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google. Dla szkoły jazdy optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("kategorie, skrzynie biegów, ceny i terminy zapisane tekstem"),
        li("WORD, z którymi pracujecie, i obszar dojazdu po kursanta"),
        li("dane strukturalne szkoły z kursami"),
        li("te same dane na stronie, w wizytówce Google i w katalogach"),
        p(
          "Sprawdzam, jak asystenci opisują szkołę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony szkoły jazdy"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony kursów, automat i manual, egzaminy WORD, ceny, porządek w wizytówce: 1000–3000 zł."),
        li("Stałe pozycjonowanie szkoły jazdy — nowe podstrony, mapa i opinie, widoczność w AI i raporty z zapisów: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Małej szkole z jednym placem często wystarczy audyt, wizytówka i kilka mocnych podstron. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony szkoły jazdy: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony szkoły jazdy?", "Audyt strony i wizytówki Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie szkoły."],
          ["Czy kurs na automat potrzebuje osobnej podstrony?", "Tak. Kursant, który wybrał automat, szuka właśnie tego, a jedna podstrona „Kursy” z wzmianką w środku nie wygra tego wyszukiwania. Osobna podstrona ma też własną cenę i termin."],
          ["Czy pisać o trasach egzaminacyjnych WORD?", "Lepiej o tym, czego wymagają drogi i plac w tym WORD, niż o „oficjalnych trasach”. Trasy się zmieniają, a lista podana jako pewna szybko traci aktualność."],
          ["Czy podawać ceny kursu na stronie?", "Tak, ceny kursu i pojedynczej godziny. Kursanci i rodzice porównują kilka szkół naraz, a asystenci AI cytują ceny zapisane tekstem."],
          ["Czy strona może pomóc znaleźć instruktorów?", "Tak. Podstrona dla instruktorów z warunkami współpracy odpowiada na wyszukiwania, o które prawie nikt nie konkuruje, i rozwiązuje problem, który często ogranicza szkołę bardziej niż brak kursantów."],
          ["Ile trwa pozycjonowanie szkoły jazdy?", "Poprawki w wizytówce i na istniejących podstronach bywają widoczne po kilku tygodniach. Nowe podstrony kursów i egzaminów zwykle potrzebują dwóch do czterech miesięcy."],
          ["Czy ChatGPT poleci moją szkołę jazdy?", "Coraz częściej, jeśli ma co zacytować: kategorie, automat i manual, ceny i obszar zapisane tekstem i zgodne z wizytówką Google. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz ze szkołami jazdy spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym mieście."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony szkoły jazdy: co mi wysłać"),
        p(
          "Wyślijcie nazwę szkoły, link do strony i wizytówki Google, miasto, kategorie, liczbę aut z automatem i WORD, z którymi pracujecie. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
