// Landing page fixture: pozycjonowanie strony coacha (PL), group
// «coaching-seo». Stage 3 of the GSC marked-queries plan (06.12.2026), batch 7:
// EN /seo-for-coaches listed «create PL, RU»; «pozycjonowanie strony coacha»
// is below the Google Ads threshold — the page uses how Poles look for a
// coach: «coach kariery», «coach biznesu», «coaching dla menedżerów»,
// «coaching online», «life coach», «coach ICF», «sesja coachingowa cena».
// Spine as on EN: most coaching sites read the same; naming the situation
// (not the method) is the change that moves coaching SEO; coaching is bought
// remotely, so the field is the whole language; credentials as text.
// Boundary: coaching is not psychotherapy — the page says so without
// promising outcomes.
// Neighbours: /pl/strona-internetowa-dla-coacha (website page),
// /pl/pozycjonowanie-strony-psychologa (therapists).
// Owner's rules: every SEO page covers AI search (GEO, AEO); no invented
// numbers; never say there are no clients from the trade.
import { p, h2, h3, li, link, k } from "./pt";

export const coachingSeoPl = {
  lang: "pl",
  group: "coaching-seo",
  slug: "pozycjonowanie-strony-coacha",
  title: "Pozycjonowanie strony coacha",
  heading: "Pozycjonowanie strony coacha: jak zostać znalezionym przez osobę, której naprawdę pomożecie",
  excerpt:
    "Zajmuję się pozycjonowaniem stron coachów i firm coachingowych: podstrony sytuacji, z którymi przychodzą klienci, certyfikaty i opinie zapisane tekstem, ceny sesji i pakietów oraz widoczność w odpowiedziach AI — mierzone w umówionych rozmowach, a nie w odsłonach.",
  seo: {
    metaTitle: "Pozycjonowanie strony coacha — Google i AI",
    metaDescription:
      "SEO dla coachów: podstrony sytuacji klientów, coaching kariery i biznesu, coaching online, certyfikaty ICF tekstem, ceny sesji, odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Coachowie i firmy coachingowe", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Coach kariery online", "Coaching dla nowego menedżera", "Coach ICF — cena sesji", "Coaching dla firm"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony coacha", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony sytuacji klientów, certyfikaty i opinie, ceny, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony coacha", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony coacha?",
      answer: "Pozycjonowanie strony coacha obejmuje podstronę każdej sytuacji, z którą realnie pracujecie — zmiana pracy, awans na menedżera, wypalenie zawodowe, rozwój firmy — certyfikaty i opinie zapisane tekstem, ceny sesji i pakietów, osobną część dla firm i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "target", title: "Podstrona każdej sytuacji klienta", text: "Słowami klienta, nie metody" },
        { _key: k("o"), iconName: "globe", title: "Coaching online w całej Polsce", text: "Konkurencja w całym języku, nie w mieście" },
        { _key: k("o"), iconName: "award", title: "Certyfikaty i opinie tekstem", text: "ICF i inne, z poziomem i godzinami" },
        { _key: k("o"), iconName: "credit-card", title: "Ceny sesji i pakietów", text: "Choćby cena minimalna" },
        { _key: k("o"), iconName: "users", title: "Coaching dla firm", text: "Inny zakup, inne podstrony" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Specjalizacja i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony coacha", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie coacha", value: "od 3500 zł / mies.", note: "podstrony, treści, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony ekspertów i firm doradczych, nad którymi pracowałem",
      subtitle:
        "Strony konsultantów i firm usługowych, które sprzedają wiedzę i zaufanie — ta sama praca, której potrzebuje coach: jasno nazwana specjalizacja, dowody zapisane tekstem i strona, którą wyszukiwarka i asystenci AI potrafią przeczytać.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "consultant-website-design-retail-analytics",
        "seo-case-study-education-agency",
        "proscore-agency-website-development",
        "develop-and-optimize-a-personal-website-with-seo",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony coacha",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie — i za jaką stałą cenę.",
      contextLabel: "Imię i nazwisko albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Z kim pracujecie najczęściej?", options: ["Osoby zmieniające pracę", "Menedżerowie i liderzy", "Właściciele firm", "Firmy i zespoły"] },
        { _key: k("z"), question: "Jak prowadzicie sesje?", options: ["Tylko online", "Online i na miejscu", "Głównie na miejscu", "Warsztaty dla firm"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron coachów i firm coachingowych: audyt, poprawki w kodzie i tekstach oraz comiesięczny raport z zapytań i umówionych rozmów."),

        h2("Pozycjonowanie strony coacha: większość stron coachingowych jest niewidoczna w Google"),
        p("Przeczytajcie dziesięć stron coachów z rzędu, a zleją się w jedną: odkryj swój potencjał, zmień swoje życie, darmowa sesja wstępna. Duża część tych tekstów pochodzi z programów certyfikacyjnych, które razem z dyplomem dają szablon strony."),
        p("Dla wyszukiwarki takie strony są wymienne, a wymienne strony nie wyprzedzają siebie nawzajem. Drugi powód: opisują metodę, a nie człowieka w trudnej sytuacji. „Coaching transformacyjny” to to, co robicie; „zostałem menedżerem byłych kolegów i nie wiem, jak z nimi rozmawiać” — to, co ktoś wpisuje."),

        h2("Podstrona każdej sytuacji klienta: zmiana, która naprawdę działa w SEO coacha"),
        p("Coaching kupuje się w konkretnym momencie, a nie jako kategorię. Osoba po zwolnieniu, nowy menedżer, właściciel firmy, która od dwóch lat stoi w miejscu, lekarz odchodzący z praktyki — każdy szuka własnymi słowami i nikt nie wpisuje samego „coaching”."),
        p("Dlatego struktura to jedna podstrona na każdą sytuację, z którą realnie pracujecie: sytuacja nazwana w nagłówku, pytania, które ze sobą niesie, jak wygląda współpraca i ile kosztuje."),
        li("nazwijcie sytuację w nagłówku, nie w trzecim akapicie"),
        li("używajcie słów, którymi klient mówi o sobie, nie słów Waszej metody"),
        li("napiszcie, ile trwa współpraca i co obejmuje"),
        li("podajcie cenę albo przynajmniej kwotę minimalną"),
        li("nie twórzcie podstron pod pracę, której wolelibyście nie brać"),
        p("To także uczciwy filtr. Coach, który nie potrafi nazwać trzech sytuacji, w których jest lepszy od przeciętnej, ma problem z pozycjonowaniem na rynku, a nie w wyszukiwarce."),

        h2("Coaching online: strona coacha konkuruje w całej Polsce, a nie w mieście"),
        p("Prawie każdy inny zawód, dla którego piszę takie strony, kupuje się lokalnie. Coaching zwykle nie: sesje odbywają się na wideo. Coach z małego miasta konkuruje na równi z coachem z Warszawy, ale polem gry jest cały język, a nie dwadzieścia gabinetów w okolicy."),
        p(
          "Są dwa wyjątki. Coaching prowadzony na miejscu — warsztaty dla zespołów, praca z zarządem w firmie — jest lokalny i wtedy wizytówka Google i podstrona miasta mają znaczenie. Opisuję to na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ". Coaching dla firm kupuje się jak doradztwo: przez dział HR i rekomendacje, gdzie studium przypadku, które da się przesłać dalej, robi więcej niż pozycja w Google.",
        ),

        h3("Certyfikaty, superwizja i opinie na stronie coacha zapisane tekstem"),
        p("Coaching nie ma licencji, więc dowody robią to, co gdzie indziej robi licencja. Najczęściej są opublikowane tak, że nikt ich nie przeczyta: opinie w slajderze ze zdjęć, logo ICF bez słowa tekstu, efekty opisane jako „przełomowe”."),
        li("certyfikat i jego poziom zapisane tekstem, nie jako grafika"),
        li("liczba lat praktyki i godzin pracy z klientami, jeśli ją znacie"),
        li("opinie z imieniem, rolą i sytuacją, za zgodą klienta"),
        li("co się zmieniło i w jakim czasie: awans, zmiana roli, decyzja"),

        h3("Coaching a psychoterapia: granica zapisana na stronie coacha"),
        p(
          "Część osób szuka coacha, a potrzebuje terapeuty, i odwrotnie. Jasne zdanie o tym, z czym nie pracujecie i kiedy kierujecie do psychologa, buduje zaufanie i odsiewa zapytania, których i tak nie przyjmiecie. Psycholodzy i psychoterapeuci mają osobną stronę: ",
          link("pozycjonowanie strony psychologa", "/pl/pozycjonowanie-strony-psychologa"),
          ".",
        ),

        h2("Strona internetowa dla coacha i pozycjonowanie: od czego zacząć"),
        p(
          "Strona z podstronami sytuacji, ceną i prostym zapisem na rozmowę to podstawa, bez której pozycjonowanie się nie zaczyna. LinkedIn i webinary przyprowadzają ludzi, którzy już Was znają; wyszukiwarka — tych, którzy jeszcze nie wiedzą, że istniejecie. Jeśli problemem jest sama strona, to osobna praca: ",
          link("strona internetowa dla coacha", "/pl/strona-internetowa-dla-coacha"),
          ".",
        ),

        h2("Coach w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Pytanie „znajdź mi coacha kariery dla menedżera, który pracuje online, i powiedz, ile kosztuje sesja” coraz częściej trafia do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google. Asystent odpowiada z tego, co potrafi przeczytać. Dla coacha optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("specjalizację i sytuacje klientów zapisane tekstem"),
        li("certyfikat, poziom i język pracy na stronie, nie tylko w PDF"),
        li("cenę sesji albo pakietu, którą da się zacytować"),
        li("te same dane na stronie, w LinkedIn i w katalogach coachów"),
        p(
          "Sprawdzam, jak asystenci opisują coacha przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony coacha"),
        li("Audyt SEO strony: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony sytuacji klientów, certyfikaty i opinie tekstem, ceny, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie coacha albo firmy coachingowej — nowe podstrony, artykuły pod pytania klientów, widoczność w AI i raporty z zapytań: od 3500 zł miesięcznie."),
        p(
          "Coachowi, który pracuje sam, często wystarczy audyt i trzy dobrze napisane podstrony sytuacji. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony coacha: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony coacha?", "Audyt strony kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Stałą cenę podaję po krótkim opisie praktyki."],
          ["Czy coach pracujący online potrzebuje wizytówki Google?", "Jeśli pracujecie wyłącznie online, wizytówka ma małe znaczenie. Jeśli prowadzicie też sesje na miejscu albo warsztaty w firmach, warto ją mieć z obszarem działania."],
          ["Czy pisać na stronie ceny sesji coachingowych?", "Tak, choćby cenę minimalną albo cenę pakietu. Klienci porównują kilka stron jednego wieczoru i strona bez kwoty często odpada, a asystenci AI chętnie cytują ceny zapisane tekstem."],
          ["Czy certyfikat ICF pomaga w pozycjonowaniu?", "Pomaga, jeśli jest zapisany tekstem, z poziomem, i zgadza się z tym, co mówią katalogi i LinkedIn. Samo logo na grafice nie zostanie przeczytane ani przez wyszukiwarkę, ani przez asystenta."],
          ["Ile trwa pozycjonowanie strony coacha?", "Pierwsze efekty nowych podstron sytuacji zwykle po dwóch–trzech miesiącach. Coaching online konkuruje w całym języku, więc ogólne frazy trwają dłużej niż wąskie sytuacje klientów."],
          ["Czy ChatGPT poleci mnie jako coacha?", "Coraz częściej, jeśli ma co zacytować: specjalizację, sytuacje klientów, certyfikat, język pracy i cenę zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Kto pisze podstrony sytuacji klientów?", "Piszę je ja, a Wy poprawiacie. To, co działa na tych podstronach, wie tylko coach: z czym przychodzą klienci, czego nie przyjmujecie, jak naprawdę wygląda współpraca."],
          ["Czy pracujesz z coachami spoza Warszawy?", "Tak, z całej Polski i z polskimi coachami za granicą. Pozycjonowanie robię zdalnie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony coacha: co mi wysłać"),
        p(
          "Wyślijcie link do strony i LinkedIn, specjalizację, trzy sytuacje klientów, z którymi pracujecie najlepiej, ceny i to, czy pracujecie też na miejscu. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
