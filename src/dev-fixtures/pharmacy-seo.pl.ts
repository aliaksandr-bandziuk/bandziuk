// Landing page fixture: pozycjonowanie strony apteki (PL), group «pharmacy-seo».
// Stage 3 of the GSC marked-queries plan (06.12.2026): EN /seo-for-pharmacies
// had no PL version; marked PL phrase «pozycjonowanie apteki» (demand 0).
//
// Written against the law IN FORCE, checked 06.12.2026 on the act text:
// ustawa z 22.10.2026 o zmianie ustawy — Prawo farmaceutyczne, Dz.U. 2026
// poz. 1518 (signed 13.11, published 18.11 per aptekarski.com, in force
// 14 days after publication = 03.12.2026). Art. 94a ust. 1 now DEFINES
// pharmacy advertising (encouraging use of the offer: assortment, services,
// programmes) instead of banning it; ust. 1b lists 8 prohibitions (benefit for
// purchase, comparative, minors, celebrities / medical-education image,
// pharmacist image against professional rules, health-fear, art. 16 ust. 1
// pkt 1–3 UZNK, combining with unrelated products); ust. 1c — applies to third
// parties; ust. 1d — digitally generated image or voice included. Art. 129b:
// up to 1 000 000 zł, separately for each pharmacy. Supervision: WIF.
// The act does not mention the internet; the page says so.
// Not from the act (marked in text as caution, not as rule): «free delivery
// from X zł» as a possible benefit-for-purchase. Rx: EU-wide ban on public
// advertising of prescription medicines; mail-order sale limited to OTC.
// Duty rosters set by zarząd powiatu (art. 94 Pf).
//
// The EN page /seo-for-pharmacies still describes the pre-03.12 regime —
// flagged to the owner on 06.12.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, li, link, k } from "./pt";

export const pharmacySeoPl = {
  lang: "pl",
  group: "pharmacy-seo",
  slug: "pozycjonowanie-strony-apteki",
  title: "Pozycjonowanie strony apteki",
  heading: "Pozycjonowanie strony apteki po zmianie przepisów o reklamie aptek",
  excerpt:
    "Zajmuję się pozycjonowaniem stron aptek i sieci aptek: godziny i dyżury, podstrony usług farmaceutycznych, wizytówka Google i widoczność w odpowiedziach AI — w granicach art. 94a Prawa farmaceutycznego w brzmieniu obowiązującym od 3 grudnia 2026 r.",
  seo: {
    metaTitle: "Pozycjonowanie apteki po nowelizacji art. 94a",
    metaDescription:
      "SEO dla aptek zgodne z nowym art. 94a: apteka dyżurna i całodobowa, podstrony usług, wizytówka Google, odpowiedzi AI — bez rabatów i porównań. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Zgodnie z nowym art. 94a", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Apteka dyżurna", "Otwarte w niedzielę", "Szczepienia w aptece", "Rezerwacja leku"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO apteki: strona, wizytówka, zgodność z art. 94a, odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: godziny i dyżury, podstrony usług, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie apteki lub sieci aptek", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony apteki?",
      answer: "Pozycjonowanie strony apteki obejmuje sprawdzenie każdej podstrony z zakazami z art. 94a ust. 1b, aktualne godziny i dyżury w każdym miejscu, podstrony usług — szczepień, przeglądu lekowego, pomiarów — wizytówkę Google każdej apteki i fakty, które może zacytować ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "shield-check", title: "Każda podstrona sprawdzona z art. 94a", text: "Osiem zakazów z ust. 1b przed publikacją" },
        { _key: k("o"), iconName: "map-pin", title: "Adres, godziny i dyżury", text: "Najpilniejsze wyszukiwanie w branży" },
        { _key: k("o"), iconName: "layers", title: "Podstrony usług farmaceutycznych", text: "Szczepienia, przegląd lekowy, pomiary" },
        { _key: k("o"), iconName: "grid", title: "Podstrona i wizytówka każdej apteki w sieci", text: "Adres, godziny, dyżury i usługi lokalizacji" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "„Apteka otwarta teraz” i usługi" },
        { _key: k("o"), iconName: "file-text", title: "Notatka, czego nie publikujemy", text: "I który przepis to wyklucza" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO apteki", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie apteki lub sieci", value: "od 3500 zł / mies.", note: "dyżury, usługi, mapa, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: firmy regulowane i lokalne, których widoczność prowadziłem",
      subtitle:
        "Co łączy je z apteką: przepisy, które decydują, co wolno opublikować, i klient, który szuka blisko siebie i teraz. Strona psychoterapeuty we Włoszech, przebudowa strony biura architektonicznego, warsztat samochodowy pozycjonowany na mapie, firma remontowo-inwestycyjna i agencja edukacyjna rozwinięta z jednego kraju na dziesięć.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "psychotherapist-website-milan",
        "architecture-website-rebuild-and-seo-scan",
        "auto-repair-seo-and-ux-boost",
        "renovation-and-investment-website-with-premium-design",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony apteki",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co na stronie wymaga zmiany po nowelizacji, co poprawiłbym najpierw — i za jaką stałą cenę.",
      contextLabel: "Nazwa apteki albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Ile aptek prowadzicie?", options: ["Jedną", "Dwie do pięciu", "Sieć powyżej pięciu", "Punkt apteczny"] },
        { _key: k("z"), question: "Czy prowadzicie sprzedaż internetową?", options: ["Tak, leki bez recepty i inne produkty", "Tylko rezerwację leków", "Nie"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron aptek ogólnodostępnych, punktów aptecznych i sieci aptek: godziny i dyżury, podstrony usług, wizytówka Google i widoczność w odpowiedziach AI. Od 3 grudnia 2026 r. obowiązuje nowe brzmienie art. 94a Prawa farmaceutycznego, więc każdą podstronę sprawdzam z nim przed publikacją — to część pracy, a nie dodatek."),

        h2("Pozycjonowanie apteki po nowelizacji art. 94a: co zmieniło się 3 grudnia 2026 r."),
        p("Do 2 grudnia 2026 r. reklama aptek i punktów aptecznych oraz ich działalności była zakazana w całości, a reklamą nie była tylko informacja o lokalizacji i godzinach pracy. Ustawa z 22 października 2026 r. o zmianie ustawy — Prawo farmaceutyczne (Dz.U. 2026 poz. 1518) zastąpiła ten zakaz definicją i listą zakazów. Reklamą apteki jest teraz działalność zachęcająca do skorzystania z jej oferty — asortymentu, usług i programów — i taka reklama jest dozwolona, jeśli nie łamie żadnego z ośmiu zakazów z nowego ust. 1b."),
        p("Złagodzenie przyszło razem z wyższą karą. Wojewódzki inspektor farmaceutyczny może nałożyć do 1 000 000 zł, a gdy naruszenie dotyczy kilku aptek, karę nakłada się odrębnie za każdą. Odpowiada nie tylko apteka: przepisy obejmują każdego, kto reklamę prowadzi, finansuje lub organizuje — także agencję i wykonawcę strony."),

        h2("Osiem zakazów z art. 94a ust. 1b, które sprawdzam na stronie apteki"),
        p("Reklama apteki nie może:"),
        li("oferować żadnej korzyści w zamian za zakup, skorzystanie z usługi albo okazanie dowodu zakupu — więc na stronie nie ma rabatów, punktów, kuponów ani programów lojalnościowych"),
        li("być reklamą porównawczą — bez „najtańszej apteki w mieście” i zestawień z innymi aptekami"),
        li("być kierowana do osób poniżej 18 lat ani wykorzystywać ich wizerunku lub głosu"),
        li("wykorzystywać wizerunku ani głosu osób znanych lub osób z wykształceniem medycznym albo sugerujących je, ani powoływać się na ich rekomendacje"),
        li("wykorzystywać wizerunku farmaceuty w sposób sprzeczny z zasadami wykonywania zawodu"),
        li("sugerować, że bez skorzystania z oferty zdrowie się pogorszy"),
        li("być sprzeczna z prawem lub dobrymi obyczajami, wprowadzać w błąd ani wywoływać lęku"),
        li("łączyć się w jednym przekazie z informacją o produktach lub usługach niezwiązanych z apteką — na przykład z reklamą partnera na blogu apteki"),
        p("Wizerunek wygenerowany cyfrowo, także przez AI, przepisy traktują tak samo jak wizerunek prawdziwej osoby. Ustawa nie wymienia internetu z nazwy, ale definicja reklamy nie zależy od kanału: strona, wizytówka i wpisy w mediach społecznościowych to ten sam przekaz."),
        p("Ta lista nie jest poradą prawną. Nie jestem prawnikiem, a podstrony na granicy — na przykład „darmowa dostawa od 100 zł” w aptece internetowej — warto pokazać prawnikowi albo zapytać wojewódzką inspekcję farmaceutyczną, zanim trafią na stronę."),

        h2("Apteka dyżurna, całodobowa i otwarta w niedzielę: godziny jako najważniejsza podstrona"),
        p("Najczęstsze i najpilniejsze wyszukiwania w branży to „apteka całodobowa [miasto]”, „apteka dyżurna dziś”, „apteka otwarta w niedzielę” i „apteka blisko mnie”. Rozstrzyga je mapa i to, czy godziny są prawdziwe w każdym miejscu. Apteka pełniąca dyżur według harmonogramu ustalonego przez powiat ma w te noce inne godziny niż zwykle — dokładnie wtedy, gdy ktoś jej szuka."),
        li("godziny w wizytówce, na stronie i w danych strukturalnych zgodne ze sobą"),
        li("harmonogram dyżurów na stronie, aktualizowany, a nie wklejony raz na rok"),
        li("święta, dni zamknięcia i zmiany godzin wpisane z wyprzedzeniem"),
        li("dojazd, wejście, parking i dostępność dla osób z niepełnosprawnościami"),
        p("Wszystko to było dozwolone także przed nowelizacją i wciąż przynosi aptece najwięcej wizyt."),

        h2("Podstrony usług w aptece: szczepienia, przegląd lekowy i pomiary"),
        p("Od 3 grudnia apteka może informować o swoich usługach i zachęcać do skorzystania z nich. Każda usługa, którą naprawdę świadczycie, to osobne wyszukiwanie: „szczepienie przeciw grypie w aptece [miasto]”, „pomiar ciśnienia w aptece”, „przegląd lekowy”. Podstrona usługi mówi, dla kogo jest, jak się zapisać, ile trwa i ile kosztuje — bez obietnic efektu zdrowotnego i bez modeli w kitlach ze zdjęć stockowych, które sugerują rekomendację osoby z wykształceniem medycznym."),

        h2("Apteka internetowa i rezerwacja leków: leki bez recepty, e-recepta i odbiór"),
        p("Wysyłkowa sprzedaż leków z apteki obejmuje leki wydawane bez recepty, a reklama leków na receptę do publicznej wiadomości jest zakazana w całej Unii Europejskiej — nowelizacja art. 94a tego nie zmienia. Dla strony oznacza to:"),
        li("karty leków bez recepty opisane zgodnie z przepisami o reklamie produktów leczniczych, bez obietnic działania"),
        li("rezerwację leku i odbiór leku na e-receptę opisane jako usługa apteki, a nie jako promocja leków na receptę"),
        li("wspólne logo unijne dla sprzedaży internetowej i dane apteki zgodne z rejestrem"),

        h2("Sieć aptek: podstrona i wizytówka każdej lokalizacji, kara liczona osobno"),
        p("Sieć potrzebuje podstrony każdej apteki z jej adresem, godzinami, dyżurami i usługami oraz osobnej wizytówki Google. Ten sam układ ma drugą stronę: przekaz naruszający ust. 1b, powielony na podstronach wszystkich aptek sieci, oznacza karę za każdą z nich osobno. Dlatego w sieci sprawdzam szablon, zanim powieli się na wszystkie lokalizacje."),

        h2("Treści o zdrowiu na blogu apteki: poradniki bez reklamy leków na receptę"),
        p("Poradniki — jak przechowywać leki, co zabrać do apteczki na wyjazd, kiedy iść do lekarza zamiast do apteki — przyciągają ludzi, zanim zaczną szukać apteki. Działają, gdy podpisuje je farmaceuta z imienia i nazwiska, nie straszą, nie promują leków na receptę i nie łączą się z reklamą produktów niezwiązanych z apteką."),
        p(
          "Apteka nie jest podmiotem leczniczym, więc przychodnie i gabinety podlegają innym przepisom; ich pozycjonowanie opisuję na stronie ",
          link("pozycjonowanie stron medycznych", "/pl/pozycjonowanie-stron-medycznych"),
          ".",
        ),

        h2("Apteka w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Coraz więcej osób pyta ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „która apteka w pobliżu jest teraz otwarta” albo „gdzie zaszczepię się na grypę w aptece w Gdańsku”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić w kilku miejscach. Dla apteki optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("adres, godziny i dyżury zapisane tekstem i w danych strukturalnych"),
        li("usługi z cenami i sposobem zapisu na osobnych podstronach"),
        li("te same dane apteki na stronie, w wizytówce i w rejestrze aptek"),
        p(
          "Sprawdzam, co asystenci mówią o aptece przed pracą i po niej — błędne godziny w odpowiedzi AI to ktoś pod zamkniętymi drzwiami o 23:00. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony apteki"),
        li("Audyt SEO strony i wizytówki z przeglądem zgodności z art. 94a: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — godziny i dyżury, podstrony usług, wizytówka, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie apteki albo sieci aptek — nowe podstrony usług i lokalizacji, dyżury, widoczność w AI i raporty: od 3500 zł miesięcznie."),
        p(
          "Pojedyncza apteka zwykle dostaje większość efektu z audytu i jednorazowych prac; stała praca opłaca się przede wszystkim sieciom. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony apteki: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Czy apteka może teraz reklamować się w internecie?", "Tak, od 3 grudnia 2026 r. — w granicach ośmiu zakazów z art. 94a ust. 1b Prawa farmaceutycznego. Bez korzyści za zakup, porównań, wizerunku osób znanych i lekarzy, treści dla niepełnoletnich i straszenia. Kara sięga 1 000 000 zł i jest liczona osobno dla każdej apteki."],
          ["Ile kosztuje pozycjonowanie strony apteki?", "Audyt kosztuje od 1000 zł, jednorazowe prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Dla jednej apteki zwykle wystarczy audyt z jednorazowymi pracami; stałą kwotę podaję po krótkim opisie."],
          ["Czy na stronie apteki mogą być rabaty i program lojalnościowy?", "Nie. Art. 94a ust. 1b pkt 1 zakazuje oferowania jakiejkolwiek korzyści w zamian za zakup, skorzystanie z usługi albo okazanie dowodu zakupu — bezpośrednio lub pośrednio."],
          ["Czy mogę pokazać farmaceutów na stronie apteki?", "Tak, w sposób zgodny z zasadami wykonywania zawodu farmaceuty. Zdjęcia osób, które udają lekarzy albo farmaceutów, w tym wygenerowane przez AI, lepiej usunąć."],
          ["Czy prosić pacjentów o opinie w Google?", "Tak, bez żadnej korzyści w zamian. Opinie za rabat łamią zasady Google, a rabaty w reklamie apteki ogranicza art. 94a ust. 1b pkt 1."],
          ["Jak pojawić się na „apteka dyżurna” i „apteka całodobowa”?", "Godziny i harmonogram dyżurów muszą być prawdziwe i takie same na stronie, w wizytówce i w danych strukturalnych. To najczęściej źle prowadzone pole na stronach aptek i najważniejsze dla wizyt."],
          ["Czy ludzie znajdą aptekę przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: adres, godziny, dyżury i usługi zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać, więc godziny na obrazku wyłączają aptekę z odpowiedzi."],
          ["Czy powiesz mi, jeśli czegoś nie wolno opublikować?", "Tak, w pierwszej wiadomości, a nie po fakturze. W audycie dostajecie listę tego, czego nie publikujemy, z punktem przepisu, który to wyklucza."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony apteki: co mi wysłać"),
        p(
          "Wyślijcie stronę, liczbę aptek i miasta, informację o dyżurach i usługach oraz to, czy prowadzicie sprzedaż internetową. Odpowiem, co na stronie wymaga zmiany po nowelizacji, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
