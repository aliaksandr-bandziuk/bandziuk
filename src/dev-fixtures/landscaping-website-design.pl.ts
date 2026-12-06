// Landing page fixture: strona internetowa dla firmy ogrodniczej (PL), group
// «landscaping-website-design». Stage 3 of the GSC marked-queries plan
// (06.12.2026): EN /landscaping-website-design listed «create PL, RU»; no PL
// phrase in the export. Owner's decision 06.12: one PL/RU website page per
// trade, attached to the EN «website design» page. This page covers both the
// build and the design.
//
// Format follows /pl/strona-internetowa-dla-zlotej-raczki: «Ty» voice, prices
// from /pl/cennik (prosta 3000–6000 zł, pełna od 8500 zł, projekt w cenie).
// Polish specifics: projekt / zakładanie vs pielęgnacja (umowy sezonowe),
// a first screen that follows the season, wizja lokalna, plan działki or mapa
// do celów projektowych in the form, wspólnoty i firmy as a separate path.
// Pair: SEO → /pl/pozycjonowanie-strony-firmy-ogrodniczej.
// Owner's rules: never say there are no clients from the visitor's segment;
// every page covers AI search.
import { p, h2, li, ol, link, k } from "./pt";

export const landscapingWebsiteDesignPl = {
  lang: "pl",
  group: "landscaping-website-design",
  slug: "strona-internetowa-dla-firmy-ogrodniczej",
  title: "Tworzenie strony internetowej dla firmy ogrodniczej",
  heading: "Tworzenie strony internetowej dla firmy ogrodniczej: projektowanie, zakładanie i pielęgnacja ogrodów",
  excerpt:
    "Projektuję i buduję strony internetowe dla firm ogrodniczych: duże zdjęcia ogrodów przed i po, osobna droga dla zakładania ogrodu i dla stałej pielęgnacji, pierwszy ekran, który zmienia się z sezonem, i formularz z planem działki — projekt w cenie.",
  seo: {
    metaTitle: "Tworzenie strony dla firmy ogrodniczej — od 3000 zł",
    metaDescription:
      "Strona dla firmy ogrodniczej: realizacje przed i po, zakładanie i pielęgnacja ogrodów, sezonowy pierwszy ekran, formularz z planem działki, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Widoczność w ChatGPT i AI", "Od 3000 zł", "Projektowanie, zakładanie, pielęgnacja"],
  heroPhonePoints: ["Realizacje przed i po", "Zakładanie ogrodu — wycena", "Pielęgnacja w sezonie", "Plan działki → oferta"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Prosta strona internetowa dla firmy ogrodniczej, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona firmy ogrodniczej z galerią realizacji, podstronami usług, sezonowym pierwszym ekranem, formularzem z planem działki i pozycjonowaniem lokalnym na start, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa dla firmy ogrodniczej?",
      answer: "Strona internetowa firmy ogrodniczej potrzebuje dużych zdjęć realizacji przed i po, osobnych dróg dla zakładania ogrodu i dla stałej pielęgnacji, pierwszego ekranu, który zmienia się z sezonem, formularza z planem działki i zdjęciami oraz informacji o tym, jak wygląda wizja lokalna. Prosta strona kosztuje 3000–6000 zł, wersja z galerią, podstronami usług i SEO lokalnym od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "image", title: "Realizacje przed i po", text: "Od projektu do gotowego ogrodu" },
        { _key: k("o"), iconName: "layers", title: "Zakładanie i pielęgnacja", text: "Dwie drogi od pierwszego ekranu" },
        { _key: k("o"), iconName: "calendar", title: "Pierwszy ekran zmienia się z sezonem", text: "Wiosna, lato, jesień, zima" },
        { _key: k("o"), iconName: "map-pin", title: "Formularz z planem działki", text: "Metraż, zdjęcia, plan lub szkic" },
        { _key: k("o"), iconName: "shield-check", title: "Wizja lokalna i gwarancja", text: "Co klient dostaje przed umową" },
        { _key: k("o"), iconName: "sparkles", title: "Usługi i ceny czytelne dla ChatGPT", text: "Tekst i dane strukturalne zamiast grafik" },
      ],
      prices: [
        { _key: k("r"), label: "Prosta strona firmy ogrodniczej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Galeria realizacji, podstrony usług, sezonowy pierwszy ekran, SEO lokalne", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Strony firm projektowych i usługowych, które zaprojektowałem i zbudowałem",
      subtitle:
        "Przebudowa strony biura architektonicznego, firma remontowo-inwestycyjna, pracownia renowacji felg, warsztat samochodowy i przechowalnia opon. Ze stroną firmy ogrodniczej łączy je to samo: duże zdjęcia prawdziwej pracy, usługi z cenami i krótka droga do zapytania.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "renovation-and-investment-website-with-premium-design",
        "felgilab-wordpress-rebuild",
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla firmy ogrodniczej",
      subtitle: "Odpowiadam w ciągu jednego dnia roboczego: proponuję układ strony i galerii oraz podaję stałą cenę.",
      contextLabel: "Nazwa firmy, wizytówka Google lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakich zleceń chcesz więcej?", options: ["Projekty ogrodów", "Zakładanie ogrodów i trawników", "Pielęgnacja w sezonie", "Wspólnoty i firmy"] },
        { _key: k("z"), question: "Czy masz dziś stronę?", options: ["Nie mam", "Mam starą", "Tylko wizytówka Google", "Profil w mediach społecznościowych"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Projektuję i buduję strony internetowe dla firm ogrodniczych od początku do końca sam — układ, grafikę, teksty i uruchomienie — więc rozmawiasz z jedną osobą i znasz cenę z góry. Strona firmy ogrodniczej sprzedaje coś, czego klient jeszcze nie widzi: ogród, który powstanie na jego działce. Dlatego pracuje przede wszystkim zdjęciami Twoich realizacji."),

        h2("Tworzenie strony internetowej dla firmy ogrodniczej: ogród sprzedany przed wizją lokalną"),
        p("Klient, który planuje ogród, ogląda kilka firm wieczorem na telefonie i do jednej z nich pisze. Wybiera tę, której realizacje wyglądają jak ogród, jakiego chce, i której ceny rozumie. Strona prowadzi go od zdjęć, przez zakres prac i widełki cen, do formularza, a wizja lokalna jest już rozmową z kimś, kto wie, czego się spodziewać."),

        h2("Zakładanie ogrodu i stała pielęgnacja: dwie drogi na stronie firmy ogrodniczej"),
        p("Na stronę trafiają dwie różne osoby. Pierwsza buduje dom i potrzebuje projektu, trawnika, nasadzeń i nawadniania — raz, ale za dużą kwotę. Druga ma gotowy ogród i szuka kogoś, kto co tydzień skosi trawę, przytnie żywopłot i zrobi jesienne porządki."),
        li("zakładanie: podstrony usług, realizacje, widełki cen, formularz z planem działki"),
        li("pielęgnacja: pakiety na sezon porównane obok siebie, co obejmują, jak często i ile kosztują miesięcznie"),
        p("Wspólnoty mieszkaniowe i firmy, które zlecają utrzymanie terenów zieleni, dostają osobną podstronę: faktura, harmonogram prac, jedna osoba do kontaktu."),

        h2("Zdjęcia ogrodów przed i po: od projektu do gotowego ogrodu"),
        p("Ogród najlepiej sprzedają zdjęcia. Każda realizacja dostaje kilka zdań — miejscowość, powierzchnia, zakres prac, czas — i serię zdjęć: działka przed, projekt albo wizualizacja, prace w toku, gotowy ogród, a najlepiej ten sam ogród rok później. Galeria jest uporządkowana według rodzaju pracy, żeby klient szukający trawnika nie przewijał oczek wodnych."),

        h2("Pierwszy ekran strony firmy ogrodniczej, który zmienia się z sezonem"),
        p("Wiosną klienci szukają zakładania ogrodów i trawników, latem nawadniania i pielęgnacji, jesienią nasadzeń i porządków, zimą planują ogród na kolejny rok. Pierwszy ekran pokazuje to, czego ludzie szukają w danym miesiącu, z realnym terminem wolnych prac, a zmieniasz go sam jednym kliknięciem w panelu."),

        h2("Formularz z planem działki, zdjęciami i metrażem na stronie firmy ogrodniczej"),
        p("Ogród można wstępnie wycenić po kilku informacjach. Formularz jest zbudowany wokół nich:"),
        li("Klient wybiera rodzaj pracy: projekt, zakładanie, trawnik, nawadnianie, pielęgnacja."),
        li("Wpisuje miejscowość i przybliżony metraż, a formularz od razu mówi, czy tam pracujesz."),
        li("Dodaje zdjęcia działki z telefonu i, jeśli ma, plan, szkic albo mapę do celów projektowych."),
        li("Zaznacza, kiedy chciałby zacząć."),
        p("Zgłoszenie przychodzi mailem i SMS-em albo na WhatsApp. Przy formularzu jest krótka klauzula RODO, bo zdjęcia domu i adres to dane osobowe. Obok formularza strona mówi, jak wygląda wizja lokalna, czy jest płatna i kiedy klient dostaje ofertę."),

        h2("Zaufanie na stronie firmy ogrodniczej: gwarancja na rośliny, ubezpieczenie i opinie"),
        p("Ogród to wydatek na lata, więc klient szuka powodów, żeby zaufać. Te powody stoją obok przycisków, a nie w stopce:"),
        li("gwarancja na przyjęcie roślin i na wykonane prace, opisana zwykłymi słowami"),
        li("ubezpieczenie OC działalności"),
        li("kwalifikacje: wykształcenie ogrodnicze, projektant w zespole, certyfikaty producentów systemów nawadniania, jeśli je masz"),
        li("opinie z wizytówki Google, które wymieniają pracę i miejscowość"),
        li("zdjęcia ekipy przy pracy zamiast zdjęć z banku"),

        h2("Duże zdjęcia ogrodów, które na telefonie ładują się szybko"),
        p("Strona firmy ogrodniczej ma więcej zdjęć niż większość stron firmowych i łatwo staje się ciężka. Każde zdjęcie jest zmniejszane do rozmiaru ekranu, na którym jest oglądane, galeria doładowuje się przy przewijaniu, a pierwsze zdjęcie pojawia się od razu. Na telefonie strona otwiera się szybko mimo kilkuset fotografii."),

        h2("Szablon czy projekt indywidualny strony dla firmy ogrodniczej"),
        p("Gotowy szablon da się uruchomić szybko, ale zwykle nie ma dwóch dróg, sezonowego pierwszego ekranu ani galerii, która udźwignie setki zdjęć. Projektuję stronę pod Twoje usługi i realizacje, a ceny, pakiety i galerię zmieniasz sam w prostym panelu, także z telefonu."),

        h2("Strona firmy ogrodniczej, którą ChatGPT i Google AI Overviews potrafią przeczytać"),
        p(
          "Część klientów pyta ChatGPT, Perplexity, Gemini albo podsumowania AI w Google, ile kosztuje założenie ogrodu albo kto w okolicy zajmie się pielęgnacją przez cały sezon. Asystent poleca firmy, o których może coś przeczytać. Usługi, ceny, obszar i realizacje zapisane tekstem, z danymi strukturalnymi, sprawiają, że ma co zacytować. Obecność w odpowiedziach asystentów ma dwie nazwy: generative engine optimization (GEO) i answer engine optimization (AEO). Dalszą pracę opisuję na stronie ",
          link("pozycjonowanie w AI i ChatGPT", "/pl/oferty/pozycjonowanie-w-ai-i-chatgpt"),
          ".",
        ),

        h2("Pozycjonowanie strony firmy ogrodniczej po uruchomieniu"),
        p(
          "Strona jest od początku przygotowana do wyszukiwarki: podstrony projektowania, zakładania, trawników, nawadniania i pielęgnacji, realizacje z miejscowościami, spójne dane z wizytówką Google. Stałą pracę nad widocznością i przygotowanie sezonu opisuję na stronie ",
          link("pozycjonowanie strony firmy ogrodniczej", "/pl/pozycjonowanie-strony-firmy-ogrodniczej"),
          ".",
        ),

        h2("Jak powstaje strona internetowa dla firmy ogrodniczej"),
        ol("Brief. Przesyłasz listę usług, orientacyjne ceny, pakiety pielęgnacji, obszar pracy i zdjęcia realizacji. Wiadomość głosowa też wystarczy."),
        ol("Projekt na telefon. Galerię, dwie drogi i sezonowy pierwszy ekran uzgadniamy na ekranie telefonu."),
        ol("Wykonanie. Strona jest szybka mimo wielu zdjęć, a ceny, pakiety i realizacje zmieniasz sam w prostym panelu."),
        ol("Uruchomienie. Formularz, powiadomienia, analityka i wizytówka Google są połączone; dostajesz krótką instrukcję."),
        p(
          "Ogólnie o tym, jak buduję strony, piszę na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ".",
        ),

        h2("Ile kosztuje stworzenie strony internetowej dla firmy ogrodniczej"),
        p("Cena obejmuje projekt graficzny i wykonanie:"),
        li("Prosta strona — strona główna, usługi z cenami, realizacje, o firmie, formularz: od 3000 do 6000 zł."),
        li("Pełna strona z galerią realizacji, podstronami usług, pakietami pielęgnacji, sezonowym pierwszym ekranem, formularzem z planem działki i pozycjonowaniem lokalnym na start: od 8500 zł."),
        p(
          "Po uruchomieniu płacisz za hosting i domenę, a mnie tylko za zmiany, o które poprosisz. Widełki są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Tworzenie strony internetowej dla firmy ogrodniczej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje stworzenie strony internetowej dla firmy ogrodniczej?", "Od 3000 do 6000 zł za prostą stronę i od 8500 zł za pełną z galerią realizacji, podstronami usług, sezonowym pierwszym ekranem i pozycjonowaniem lokalnym na start. Projekt jest w cenie, a po krótkim opisie firmy podaję stałą cenę."],
          ["Czy podawać ceny założenia ogrodu na stronie?", "Tak, jako widełki za metr lub za typowy zakres z informacją, od czego zależy cena. Klient, który zna widełki, chętniej wysyła plan działki i rzadziej rezygnuje po wizji lokalnej."],
          ["Mam setki zdjęć ogrodów. Czy strona nie będzie wolna?", "Nie. Zdjęcia są zmniejszane do rozmiaru ekranu, a galeria doładowuje się przy przewijaniu, więc strona otwiera się szybko także na telefonie."],
          ["Czy sam mogę zmieniać pierwszy ekran na sezon?", "Tak. Pierwszy ekran, ceny, pakiety pielęgnacji i realizacje edytujesz w prostym panelu, także z telefonu."],
          ["Gdzie trafiają plany i zdjęcia z formularza?", "Na Twój e-mail i telefon, SMS-em albo na WhatsApp. Widzisz działkę, zanim oddzwonisz, więc szybciej przygotowujesz wstępną ofertę albo umawiasz wizję lokalną."],
          ["Czy strona pomoże mi pojawić się w Mapach Google?", "Strona jest do tego przygotowana: podstrony usług, realizacje z miejscowościami i spójne dane z wizytówką. Wynik w mapach zależy też od wizytówki i opinii — mogę je skonfigurować i dalej prowadzić."],
          ["Czy ChatGPT i inni asystenci wymienią moją firmę?", "To zależy od tego, co strona mówi wprost. ChatGPT, Perplexity i Gemini wymieniają firmy, których usługi, ceny, obszar i realizacje stoją tekstem i zgadzają się z wizytówką Google."],
          ["Czy współpraca może być zdalna, jeśli działam poza Warszawą?", "Tak. Pracuję zdalnie z Warszawy, po polsku, z firmami z całej Polski. Brief możesz przesłać jako wiadomość głosową, a projekt oglądasz na telefonie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę internetową dla firmy ogrodniczej: co mi wysłać"),
        p(
          "Wyślij nazwę firmy, link do wizytówki Google albo obecnej strony, listę usług, pakiety pielęgnacji, obszar pracy i kilka zdjęć realizacji. Odpowiem z propozycją układu i stałą ceną. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
