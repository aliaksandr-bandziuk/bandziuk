// Landing page fixture: strona internetowa dla firmy dekarskiej (PL), group
// «roofing-website-design». Stage 3 of the GSC marked-queries plan
// (06.12.2026): marked PL phrase «strona internetowa dla firmy dekarskiej».
// Owner's decision 06.12: one PL/RU website page per trade, attached to the EN
// «website design» page (the EN «websites» page stays EN-only); this page
// covers both the build and the design.
//
// Format follows /pl/strona-internetowa-dla-zlotej-raczki: «Ty» voice, prices
// from /pl/cennik (prosta 3000–6000 zł, pełna od 8500 zł, projekt w cenie).
// Polish specifics: two visitors (pilna naprawa po wichurze / planowana
// wymiana), price per m², eternit with municipal co-financing (general form,
// as on the SEO page), photos from the roof and drone, gwarancja and
// certyfikaty producentów, RODO for photos sent through the form.
// Pair: SEO → /pl/pozycjonowanie-strony-firmy-dekarskiej (linked both ways
// later in stage 4).
// Owner's rules: never say there are no clients from the visitor's segment;
// every page covers AI search.
import { p, h2, h3, li, ol, link, k } from "./pt";

export const roofingWebsiteDesignPl = {
  lang: "pl",
  group: "roofing-website-design",
  slug: "strona-internetowa-dla-firmy-dekarskiej",
  title: "Tworzenie strony internetowej dla firmy dekarskiej",
  heading: "Tworzenie strony internetowej dla firmy dekarskiej i dekarza",
  excerpt:
    "Projektuję i buduję strony internetowe dla firm dekarskich: osobna droga dla pilnej naprawy i dla planowanej wymiany dachu, zdjęcia dachów przed i po, ceny za metr, formularz wyceny ze zdjęciami i wszystko, czego inwestor potrzebuje, żeby powierzyć Ci dach.",
  seo: {
    metaTitle: "Tworzenie strony dla firmy dekarskiej — od 3000 zł",
    metaDescription:
      "Strona dla dekarza: pilne naprawy i wymiana dachu, zdjęcia przed i po, ceny za m², formularz wyceny ze zdjęciami, eternit, AI. Projekt w cenie, od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Widoczność w ChatGPT i AI", "Od 3000 zł", "Dla firm dekarskich"],
  heroPhonePoints: ["Zadzwoń · Pilna naprawa", "Wycena dachu ze zdjęć", "Cena za m²", "Gwarancja · Certyfikaty"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Prosta strona internetowa dla firmy dekarskiej, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona firmy dekarskiej z podstronami usług i pokryć, realizacjami, formularzem wyceny ze zdjęciami i pozycjonowaniem lokalnym na start, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa dla firmy dekarskiej?",
      answer: "Strona internetowa firmy dekarskiej potrzebuje dwóch dróg — dla pilnej naprawy i dla planowanej wymiany dachu — zdjęć dachów przed i po, cen za metr, formularza wyceny ze zdjęciami, gwarancji i certyfikatów przy przyciskach oraz telefonu na każdym ekranie. Prosta strona kosztuje 3000–6000 zł, wersja z podstronami pokryć, realizacjami i SEO lokalnym od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "phone", title: "Pilna naprawa i planowana wymiana", text: "Dwie drogi od pierwszego ekranu" },
        { _key: k("o"), iconName: "image", title: "Zdjęcia dachów przed i po", text: "Z dachu, z drona, z miejscowością" },
        { _key: k("o"), iconName: "file-text", title: "Ceny za metr i podstrony pokryć", text: "Blachodachówka, dachówka, papa, membrana" },
        { _key: k("o"), iconName: "layers", title: "Formularz wyceny ze zdjęciami", text: "Wymiary, zdjęcia, rodzaj dachu" },
        { _key: k("o"), iconName: "shield-check", title: "Gwarancja, OC i certyfikaty", text: "Obok przycisków, nie w stopce" },
        { _key: k("o"), iconName: "sparkles", title: "Usługi i ceny czytelne dla ChatGPT", text: "Tekst i dane strukturalne zamiast grafik" },
      ],
      prices: [
        { _key: k("r"), label: "Prosta strona firmy dekarskiej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Podstrony pokryć, realizacje, formularz wyceny, SEO lokalne", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Strony firm budowlanych i usługowych, które zaprojektowałem i zbudowałem",
      subtitle:
        "Firma remontowo-inwestycyjna, przebudowa strony biura architektonicznego, pracownia renowacji felg, warsztat samochodowy i przechowalnia opon. Ze stroną firmy dekarskiej łączy je to samo: zdjęcia prawdziwej pracy, ceny widoczne od razu i krótka droga do telefonu.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "renovation-and-investment-website-with-premium-design",
        "architecture-website-rebuild-and-seo-scan",
        "felgilab-wordpress-rebuild",
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla firmy dekarskiej",
      subtitle: "Odpowiadam w ciągu jednego dnia roboczego: proponuję układ strony i formularza wyceny oraz podaję stałą cenę.",
      contextLabel: "Nazwa firmy, wizytówka Google lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakich zleceń chcesz więcej?", options: ["Wymiana pokrycia", "Naprawy i serwis", "Eternit", "Dachy płaskie i hale"] },
        { _key: k("z"), question: "Czy masz dziś stronę?", options: ["Nie mam", "Mam starą", "Tylko wizytówka Google", "Profil w mediach społecznościowych"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Projektuję i buduję strony internetowe dla firm dekarskich od początku do końca sam — układ, grafikę, teksty i uruchomienie — więc rozmawiasz z jedną osobą i znasz cenę z góry. Strona dekarza ma dwa zadania naraz: odebrać pilny telefon po wichurze i przekonać inwestora, który przez kilka miesięcy wybiera wykonawcę nowego dachu."),

        h2("Tworzenie strony internetowej dla firmy dekarskiej: pilna naprawa i planowana wymiana dachu"),
        p("Na stronę dekarza trafiają dwie zupełnie różne osoby. Pierwsza ma przeciekający albo zerwany dach i chce, żeby ktoś przyjechał dziś. Druga planuje wymianę pokrycia na wiosnę, porównuje trzy firmy i czyta wszystko."),
        li("pilna naprawa: duży przycisk telefonu, informacja, w jakim czasie zabezpieczasz dach, krótka instrukcja, co zrobić przed przyjazdem"),
        li("planowana wymiana: podstrony pokryć, ceny za metr, realizacje z okolicy, formularz wyceny ze zdjęciami"),
        p("Obie drogi zaczynają się na pierwszym ekranie, żeby żadna z tych osób nie musiała szukać swojej."),

        h2("Pierwszy ekran strony dekarza na telefonie: telefon, wycena i zdjęcie dachu"),
        p("Większość klientów ogląda stronę dekarza na telefonie, często stojąc pod własnym dachem. Pierwszy ekran pokazuje zdjęcie Twojej realizacji, nazwę usługi i regionu, przycisk telefonu i przycisk wyceny. Pasek z tymi przyciskami zostaje na dole ekranu przy przewijaniu."),

        h2("Zdjęcia dachów przed i po, z drona i z budowy na stronie firmy dekarskiej"),
        p("Dach widać dopiero z góry, więc zdjęcia z drona i z rusztowania robią więcej niż jakikolwiek tekst. Każda realizacja dostaje krótki opis: miejscowość, rodzaj pokrycia, powierzchnia, czas pracy i zdjęcia przed i po. Galeria jest uporządkowana według rodzaju pracy, a zdjęcia mają rozmiary dobrane tak, żeby strona ładowała się szybko mimo wielu fotografii."),

        h2("Ceny za metr i podstrony pokryć: blachodachówka, dachówka, papa i membrana"),
        p("Inwestor porównuje cenę za metr kwadratowy. Strona podaje widełki z informacją, co obejmują — demontaż, więźbę, obróbki blacharskie, rynny, wywóz — i od czego zależy cena. Każde pokrycie, które montujesz, dostaje własną podstronę ze zdjęciami Twoich realizacji."),
        h3("Wymiana eternitu i dofinansowanie z gminy na stronie dekarza"),
        p("Jeśli wymieniasz eternit, osobna podstrona wyjaśnia, jak wygląda demontaż i utylizacja, jakie dokumenty dostaje właściciel i jak zwykle wygląda wniosek o dofinansowanie w gminie — bez obiecywania kwot, bo warunki zależą od gminy."),

        h2("Formularz wyceny dachu ze zdjęciami i wymiarami"),
        p("Dach można wstępnie wycenić po zdjęciach, rzucie i wymiarach. Formularz jest zbudowany wokół tego:"),
        ol("Klient wybiera rodzaj pracy: wymiana, naprawa, eternit, dach płaski."),
        ol("Wpisuje miejscowość, a formularz od razu mówi, czy tam pracujesz."),
        ol("Dodaje zdjęcia dachu z telefonu i, jeśli ma, rzut albo wymiary."),
        ol("Zaznacza termin, w którym chciałby rozpocząć prace."),
        p("Zgłoszenie przychodzi mailem i SMS-em albo na WhatsApp. Zdjęcia domu to dane osobowe w rozumieniu RODO, więc przy formularzu jest krótka klauzula, a zdjęcia są przechowywane tylko tak długo, jak są potrzebne do wyceny."),

        h2("Zaufanie na stronie firmy dekarskiej: gwarancja, ubezpieczenie i certyfikaty producentów"),
        p("Nowy dach to jeden z największych wydatków na dom, więc inwestor szuka powodów, żeby zaufać. Te powody stoją obok przycisków, a nie w stopce:"),
        li("gwarancja na wykonanie i na materiał, opisana zwykłymi słowami"),
        li("ubezpieczenie OC działalności"),
        li("certyfikaty i autoryzacje producentów pokryć, jeśli je masz"),
        li("opinie z wizytówki Google, które wymieniają pracę i miejscowość"),
        li("zdjęcia ekipy przy pracy zamiast zdjęć z banku"),

        h2("Szablon czy projekt indywidualny strony dla firmy dekarskiej"),
        p("Gotowy szablon da się uruchomić szybko, ale zwykle wygląda jak strona każdej innej firmy i nie ma dwóch dróg ani formularza wyceny ze zdjęciami. Projektuję stronę pod Twoje usługi i Twoje zdjęcia, a ceny, realizacje i usługi zmieniasz sam w prostym panelu, także z telefonu."),

        h2("Strona firmy dekarskiej, którą ChatGPT i Google AI Overviews potrafią przeczytać"),
        p(
          "Część klientów pyta ChatGPT, Perplexity, Gemini albo podsumowania AI w Google, ile kosztuje wymiana dachu i kto robi to w okolicy. Asystent poleca firmy, o których może coś przeczytać. Pokrycia, ceny, obszar i realizacje zapisane tekstem, z danymi strukturalnymi firmy i usług, sprawiają, że asystent ma co zacytować. Obecność w odpowiedziach asystentów ma dwie nazwy: generative engine optimization (GEO) i answer engine optimization (AEO). Dalszą pracę opisuję na stronie ",
          link("pozycjonowanie w AI i ChatGPT", "/pl/oferty/pozycjonowanie-w-ai-i-chatgpt"),
          ".",
        ),

        h2("Pozycjonowanie strony firmy dekarskiej po uruchomieniu"),
        p(
          "Strona jest od początku przygotowana do wyszukiwarki: podstrony pokryć i usług, realizacje z miejscowościami, spójne dane z wizytówką Google. Stałą pracę nad widocznością — frazy, sezon, wizytówka, opinie — opisuję na stronie ",
          link("pozycjonowanie strony firmy dekarskiej", "/pl/pozycjonowanie-strony-firmy-dekarskiej"),
          ".",
        ),

        h2("Jak powstaje strona internetowa dla firmy dekarskiej"),
        ol("Brief. Przesyłasz listę usług i pokryć, orientacyjne ceny, region pracy i zdjęcia realizacji. Wiadomość głosowa też wystarczy."),
        ol("Projekt na telefon. Pierwszy ekran, dwie drogi i formularz wyceny uzgadniamy na ekranie telefonu."),
        ol("Wykonanie. Strona jest szybka mimo wielu zdjęć, a ceny i realizacje zmieniasz sam w prostym panelu."),
        ol("Uruchomienie. Formularz, powiadomienia, analityka i wizytówka Google są połączone; dostajesz krótką instrukcję."),
        p(
          "Ogólnie o tym, jak buduję strony, piszę na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ".",
        ),

        h2("Ile kosztuje stworzenie strony internetowej dla firmy dekarskiej"),
        p("Cena obejmuje projekt graficzny i wykonanie:"),
        li("Prosta strona — strona główna, usługi z cenami za metr, realizacje, o firmie, formularz: od 3000 do 6000 zł."),
        li("Pełna strona z podstronami pokryć i usług, realizacjami z opisami, formularzem wyceny ze zdjęciami i pozycjonowaniem lokalnym na start: od 8500 zł."),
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
      title: "Tworzenie strony internetowej dla firmy dekarskiej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje stworzenie strony internetowej dla firmy dekarskiej?", "Od 3000 do 6000 zł za prostą stronę i od 8500 zł za pełną z podstronami pokryć, realizacjami, formularzem wyceny ze zdjęciami i pozycjonowaniem lokalnym na start. Projekt jest w cenie, a po krótkim opisie firmy podaję stałą cenę."],
          ["Czy podawać ceny za metr dachu na stronie?", "Tak, jako widełki z informacją, co obejmują. Inwestor i tak porównuje cenę za metr, a klient, który zna widełki, chętniej wysyła zdjęcia do wyceny."],
          ["Gdzie trafiają zdjęcia z formularza wyceny?", "Na Twój e-mail i telefon, SMS-em albo na WhatsApp. Widzisz dach, zanim oddzwonisz, więc szybciej wyceniasz albo umawiasz oględziny."],
          ["Czy sam mogę dodawać realizacje i zmieniać ceny?", "Tak. Realizacje, zdjęcia, ceny i usługi edytujesz w prostym panelu, także z telefonu."],
          ["Czy strona pokaże zdjęcia z drona?", "Tak, i to często najlepsze zdjęcia na stronie dekarza. Są zmniejszane do właściwych rozmiarów, żeby strona ładowała się szybko na telefonie."],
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
        h2("Zamów stronę internetową dla firmy dekarskiej: co mi wysłać"),
        p(
          "Wyślij nazwę firmy, link do wizytówki Google albo obecnej strony, listę usług i pokryć, region pracy i kilka zdjęć realizacji. Odpowiem z propozycją układu i stałą ceną. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
