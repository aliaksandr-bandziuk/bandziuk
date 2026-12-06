// Landing page fixture: pozycjonowanie strony firmy windykacyjnej (PL),
// group «debt-collection-seo». Stage 3 of the GSC marked-queries plan
// (06.12.2026): EN /seo-for-debt-collection-agencies had no PL version; the
// marked PL phrase was «pozycjonowanie firmy windykacyjnej» (measured demand
// 0 — built under the owner's rule «make the translation and watch»).
// Market version for Polish collection firms, not a translation.
//
// Trap from the EN fixture: «dług SEO» in Polish means SEO technical debt —
// the industry word is «windykacja», so the page uses only that.
//
// Axis: as on EN, the client's fear is the relationship with their own
// customer, not whether the money comes back. Polish specifics: the
// entrepreneur searches the problem — «kontrahent nie płaci», «wezwanie do
// zapłaty», «odsetki za opóźnienie w transakcjach handlowych», «rekompensata
// 40 euro» (ustawa o przeciwdziałaniu nadmiernym opóźnieniom w transakcjach
// handlowych) — and the services split into windykacja polubowna, sądowa,
// BIG, wierzytelności, zagranica. No licence claims (not checked), no names of
// collection firms or debt registers. Legal side: process yes, advice no.
//
// Cannibalisation: law firms → /pl/seo-dla-kancelarii-prawnych; generic B2B →
// /pl/pozycjonowanie-strony-firmy-b2b.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, li, link, k } from "./pt";

export const debtCollectionSeoPl = {
  lang: "pl",
  group: "debt-collection-seo",
  slug: "pozycjonowanie-strony-firmy-windykacyjnej",
  title: "Pozycjonowanie strony firmy windykacyjnej",
  heading: "Pozycjonowanie strony firmy windykacyjnej: windykacja należności B2B i konsumenckich w Google i AI",
  excerpt:
    "Zajmuję się pozycjonowaniem stron firm i kancelarii windykacyjnych: treści na moment, gdy faktura jest przeterminowana, prowizja na stronie, windykacja B2B i konsumencka osobno oraz widoczność w odpowiedziach AI — mierzone w zleceniach.",
  seo: {
    metaTitle: "Pozycjonowanie firmy windykacyjnej — strona, Google i AI",
    metaDescription:
      "SEO dla firm windykacyjnych: frazy „kontrahent nie płaci”, windykacja należności B2B, prowizja na stronie, ton, który uspokaja klienta, AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Windykacja B2B i konsumencka", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Kontrahent nie płaci", "Windykacja faktur", "Prowizja od sukcesu", "Proces krok po kroku"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO firmy windykacyjnej: strona, treści, ton i odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony procesu, usług i branż, prowizja, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony firmy windykacyjnej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony firmy windykacyjnej?",
      answer: "Pozycjonowanie strony firmy windykacyjnej obejmuje treści na wyszukiwania w rodzaju „kontrahent nie płaci za fakturę”, opis procesu tonem, który uspokaja klienta, prowizję z warunkami na stronie, osobne podstrony windykacji B2B i konsumenckiej oraz branż z zatorami płatniczymi, a także fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "file-text", title: "Treści na „kontrahent nie płaci”", text: "Wezwanie do zapłaty, odsetki, rekompensata" },
        { _key: k("o"), iconName: "message-circle", title: "Ton, który uspokaja klienta", text: "Chodzi o jego relację z kontrahentem" },
        { _key: k("o"), iconName: "credit-card", title: "Prowizja i warunki na stronie", text: "Porównanie, które robi każdy klient" },
        { _key: k("o"), iconName: "users", title: "Windykacja B2B i konsumencka osobno", text: "Inni klienci, inne przepisy" },
        { _key: k("o"), iconName: "layers", title: "Podstrony branż z zatorami płatniczymi", text: "Budownictwo, transport, agencje pracy" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Proces i prowizja do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO firmy windykacyjnej", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie firmy windykacyjnej", value: "od 3500 zł / mies.", note: "treści, podstrony, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony usług profesjonalnych, w których o zapytaniu decyduje zaufanie",
      subtitle:
        "Co łączy je z firmą windykacyjną: usługa kupowana pod presją, klient, który ocenia rozsądek wykonawcy bardziej niż cenę, i ograniczenia w tym, co wolno opublikować. Strona psychoterapeuty we Włoszech, strona konsultantki, przebudowa strony biura architektonicznego, firma remontowo-inwestycyjna i agencja edukacyjna rozwinięta z jednego kraju na dziesięć.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "psychotherapist-website-milan",
        "consultant-website-design-retail-analytics",
        "architecture-website-rebuild-and-seo-scan",
        "renovation-and-investment-website-with-premium-design",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony firmy windykacyjnej",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i jak jej ton czyta ostrożny klient — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakie należności odzyskujecie?", options: ["Tylko faktury firmowe (B2B)", "Tylko długi konsumenckie", "Jedne i drugie", "Także za granicą"] },
        { _key: k("z"), question: "Skąd dziś przychodzą zlecenia?", options: ["Z poleceń biur rachunkowych", "Z poleceń klientów", "Ze sprzedaży bezpośredniej", "Trochę z Google"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron firm windykacyjnych i kancelarii, które odzyskują należności: audyt, poprawki w kodzie i w tekstach, raport w zleceniach. Strona firmy windykacyjnej nie jest katalogiem usług. Odpowiada na pytanie, które klient zadaje sobie, zanim zapyta o cenę: czy windykator nie zniszczy mu relacji z kontrahentem."),

        h2("Pozycjonowanie firmy windykacyjnej: obawa klienta decyduje o każdej podstronie"),
        p("Firma, która przekazuje przeterminowaną fakturę, rzadko pyta tylko o to, czy pieniądze da się odzyskać. Boi się, że windykator działający w jej imieniu potraktuje zbyt ostro kontrahenta, z którym chce dalej pracować, albo osobę, której sytuacji nie zna — i że skutki wrócą do niej. Język, którym branża często się reklamuje — „bezwzględnie”, „do skutku”, „żaden dłużnik nam nie ucieknie” — odstrasza właśnie tych klientów."),
        p("Zlecenia przynoszą podstrony, które opisują proces po kolei i zwykłymi słowami:"),
        li("kolejne etapy windykacji polubownej i czas każdego z nich"),
        li("jak wygląda pierwszy kontakt z dłużnikiem i w jakim tonie"),
        li("kiedy klient zatwierdza kolejny krok, zanim sprawa trafi do sądu"),
        li("czego nie robicie i co się dzieje, gdy dłużnik naprawdę nie może zapłacić"),
        li("jak i jak często klient dostaje informację o sprawie"),
        p("Strona, która opisuje umiar i moment konsultacji z klientem, wygląda na kompetentną. Strona, która obiecuje bezwzględność, wygląda na ryzyko."),

        h2("Windykacja należności: frazy, którymi szuka przedsiębiorca z niezapłaconą fakturą"),
        p("Nikt nie szuka firmy windykacyjnej z wyprzedzeniem. Przedsiębiorca ma fakturę przeterminowaną o trzy miesiące i kontrahenta, który nie odbiera telefonu, więc wpisuje problem, a nie nazwę usługi:"),
        li("„kontrahent nie płaci za fakturę co robić”, „jak odzyskać pieniądze od firmy”"),
        li("„wezwanie do zapłaty”, „przedsądowe wezwanie do zapłaty wzór”"),
        li("„odsetki za opóźnienie w transakcjach handlowych”, „rekompensata 40 euro”"),
        li("„windykacja faktur”, „windykacja należności”, „firma windykacyjna [miasto]”"),
        p("Podstrony, które rzeczowo odpowiadają na te pytania — łącznie z odpowiedzią „najpierw wyślijcie wezwanie sami” — zdobywają zaufanie wcześniej niż oferta konkurencji, i to do nich przedsiębiorca wraca, gdy wezwania nie działają. Sprawdzam te frazy w danych wyszukiwania i wybieram te, które Wasza strona realnie może wygrać."),

        h2("Windykacja B2B i windykacja konsumencka: osobne podstrony, inne przepisy"),
        p("Odzyskiwanie pieniędzy od firmy i od osoby prywatnej to dwie różne usługi z różnymi obowiązkami. Przy długach konsumenckich obowiązują przepisy o ochronie konsumentów, a praktyki windykatorów ocenia także UOKiK. Jedna podstrona o obu nie mówi niczego konkretnego żadnemu klientowi."),
        p("Jeśli zajmujecie się obiema, każda dostaje własną podstronę pisaną dla innego czytelnika. Jeśli tylko B2B, napiszcie to wyraźnie na górze strony: odpadną zapytania, których i tak nie przyjmiecie, a klient firmowy zobaczy, że Wasza praktyka jest zbudowana dla jego sytuacji."),

        h2("Prowizja od odzyskanej kwoty na stronie: porównanie, które robi każdy klient"),
        p("Klient porównujący firmy windykacyjne patrzy na dwie rzeczy: czy płaci, jeśli nic nie zostanie odzyskane, i jaki procent oddaje, jeśli się uda. Ukrycie obu nie chroni marży, tylko wyłącza Was z porównania — klient przyjmuje najwyższą liczbę, jaką widział gdzie indziej."),
        p("Lepiej działają widełki z warunkami: prowizja dla świeżych faktur i dla starszych, minimalna opłata, co zmienia sprzeciw dłużnika albo dłużnik za granicą. Liczby zapisane tekstem mogą też zacytować wyszukiwarka i asystent AI."),

        h2("Windykacja polubowna, sądowa i zagraniczna: zakres usług na osobnych podstronach"),
        p("Windykacja polubowna, wsparcie w postępowaniu sądowym i egzekucyjnym, monitoring należności, wpis do biura informacji gospodarczej, windykacja zagraniczna, skup wierzytelności — to osobne wyszukiwania i osobne decyzje klienta. Każda usługa, którą naprawdę świadczycie, dostaje podstronę z opisem procesu, czasu i warunków."),
        p(
          "Część sądową opisujcie razem z tym, kto ją prowadzi: jeśli sprawy w sądzie prowadzi współpracujący adwokat albo radca prawny, napiszcie to. Pozycjonowanie samej kancelarii opisuję na stronie ",
          link("SEO dla kancelarii prawnych", "/pl/seo-dla-kancelarii-prawnych"),
          ".",
        ),

        h2("Podstrony branż z zatorami płatniczymi: budownictwo, transport, agencje pracy"),
        p("Opóźnienia w płatnościach nie rozkładają się równo. W budownictwie są łańcuchy podwykonawców i kaucje gwarancyjne, w transporcie długie terminy płatności i spory o dostawę, agencje pracy wypłacają wynagrodzenia, zanim dostaną zapłatę od klienta. Każda z tych branż ma swój typowy scenariusz."),
        p("Podstrona branżowa, napisana jej językiem, trafia do przedsiębiorcy, który rozpoznaje swoją sytuację w pierwszym akapicie. To także jedne z najłatwiejszych do wygrania wyszukiwań w tej branży, bo konkurencja pisze o windykacji ogólnie."),

        h2("Treści prawne na stronie firmy windykacyjnej: proces tak, porady nie"),
        p("Tam, gdzie odpowiedź zależy od przepisów — przedawnienie, odsetki, rekompensata za koszty odzyskiwania należności — strona opisuje Wasz proces i kieruje do porady prawnej dla konkretnej sprawy. Nie jestem prawnikiem; treści na granicy porady powinien przejrzeć prawnik przed publikacją."),
        p("Jeśli należycie do związku branżowego i stosujecie jego zasady dobrych praktyk, napiszcie to na stronie z odnośnikiem: to jeden z niewielu sygnałów zaufania, które klient może sam sprawdzić."),

        h2("Firma windykacyjna w Warszawie, Krakowie czy Poznaniu: pozycjonowanie lokalne"),
        p(
          "Część przedsiębiorców szuka windykatora w swoim mieście, bo chce spotkać się z kimś osobiście. Wizytówka Google działa wtedy, gdy macie tam prawdziwe biuro; podstrony miast mają sens tylko tam, gdzie naprawdę pracujecie — powielone strony z podmienioną nazwą miasta Google rozpoznaje i pomija. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Firma windykacyjna w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Przedsiębiorcy coraz częściej pytają ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „kontrahent nie zapłacił faktury od 90 dni, co mogę zrobić i kto się tym zajmuje”. Asystent odpowiada w dwóch krokach: najpierw opisuje możliwości, potem wskazuje firmy. Do drugiego kroku trafia ten, kto dobrze opisał pierwszy. Dla firmy windykacyjnej optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("proces windykacji polubownej opisany krok po kroku tekstem"),
        li("prowizję, minimalną opłatę i rodzaj przyjmowanych należności zapisane tekstem"),
        li("dane strukturalne firmy i jej usług"),
        li("te same dane firmy na stronie, w wizytówce i w katalogach firm"),
        p(
          "Sprawdzam, jak asystenci opisują firmę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony firmy windykacyjnej"),
        li("Audyt SEO strony, treści, tonu i odpowiedzi AI: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony procesu, usług i branż, prowizja z warunkami, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie firmy windykacyjnej — nowe treści i podstrony, widoczność w AI i raporty w zleceniach: od 3500 zł miesięcznie."),
        p(
          "W tej branży stała praca zwykle się opłaca, bo treści odpowiadające na pytania przedsiębiorców z czasem się sumują. Firmy B2B z innych branż mają osobną stronę: ",
          link("pozycjonowanie strony firmy B2B", "/pl/pozycjonowanie-strony-firmy-b2b"),
          ". Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony firmy windykacyjnej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony firmy windykacyjnej?", "Audyt kosztuje od 1000 zł, jednorazowe prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Cenę podnosi liczba usług i branż oraz to, czy stronę trzeba przebudować; stałą kwotę podaję po krótkim opisie."],
          ["Czy strona firmy windykacyjnej powinna brzmieć stanowczo?", "Moim zdaniem odwrotnie. Klient mniej boi się tego, że pieniądze nie wrócą, niż tego, że windykator zaszkodzi jego relacji z kontrahentem albo źle potraktuje osobę prywatną w jego imieniu. Strona, która opisuje umiar i moment konsultacji z klientem, wygląda na kompetentną."],
          ["Czy publikować prowizję na stronie?", "Widełki z warunkami — tak. Czy jest opłata, gdy nic nie zostanie odzyskane, i jaki procent dotyczy świeżych, a jaki starszych faktur. Klient i tak porównuje, tylko bez Was."],
          ["Czy pisać o odsetkach, rekompensacie i przedawnieniu?", "Opisujcie swój proces i kierujcie do porady prawnej dla konkretnej sprawy. Treści, które czyta się jak poradę prawną, są ryzykiem dla firmy, która je publikuje; graniczne fragmenty powinien przejrzeć prawnik."],
          ["Czy windykacja B2B i konsumencka potrzebują osobnych podstron?", "Tak, jeśli zajmujecie się obiema. To inne usługi z innymi obowiązkami, a jedna podstrona o obu nie jest konkretna dla nikogo. Jeśli przyjmujecie tylko faktury firmowe, napiszcie to wyraźnie."],
          ["Od której podstrony zacząć?", "Od podstrony branży, z której dostajecie najwięcej zleceń, napisanej jej językiem, i od opisu procesu, który pokazuje, co dostaje dłużnik. Te dwie trafiają do klienta w chwili frustracji i od razu odpowiadają na jego obawę."],
          ["Czy przedsiębiorcy znajdą firmę windykacyjną przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: proces, prowizja, rodzaj należności i obszar działania zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Ile trwa pozycjonowanie firmy windykacyjnej?", "Pierwsze efekty zwykle po około półtora miesiąca, wzrost w horyzoncie trzech do sześciu miesięcy. Treści objaśniające w tej branży przynoszą zapytania latami, bo problem niezapłaconych faktur nie znika."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony firmy windykacyjnej: co mi wysłać"),
        p(
          "Wyślijcie stronę, napiszcie, czy odzyskujecie faktury firmowe, długi konsumenckie czy jedne i drugie, i z jakich branż przychodzi najwięcej zleceń. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
