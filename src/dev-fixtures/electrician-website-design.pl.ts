// Landing page fixture: strona internetowa dla elektryka (PL), group
// «electrician-website-design». Stage 3 of the GSC marked-queries plan
// (06.12.2026): marked PL phrase «strona internetowa dla elektryka».
// Owner's decision 06.12: one PL/RU website page per trade, attached to the EN
// «website design» page; /website-for-electricians stays EN-only. This page
// covers both the build and the design.
//
// Format follows /pl/strona-internetowa-dla-zlotej-raczki: «Ty» voice, prices
// from /pl/cennik (prosta 3000–6000 zł, pełna od 8500 zł, projekt w cenie).
// Polish specifics: awaria vs planned work, cena za punkt, pomiary co 5 lat
// (Prawo budowlane art. 62), świadectwo kwalifikacyjne G1, wallbox, photos of
// rozdzielnice, RODO for photos of homes.
// Pair: SEO → /pl/pozycjonowanie-strony-elektryka.
// Owner's rules: never say there are no clients from the visitor's segment;
// every page covers AI search.
import { p, h2, li, ol, link, k } from "./pt";

export const electricianWebsiteDesignPl = {
  lang: "pl",
  group: "electrician-website-design",
  slug: "strona-internetowa-dla-elektryka",
  title: "Tworzenie strony internetowej dla elektryka",
  heading: "Tworzenie strony internetowej dla elektryka i firmy elektroinstalacyjnej",
  excerpt:
    "Projektuję i buduję strony internetowe dla elektryków: osobna droga dla awarii i dla zaplanowanych prac, ceny za punkt i za pomiary, zdjęcia rozdzielnic przed i po, uprawnienia przy przyciskach i formularz ze zdjęciem instalacji — projekt w cenie.",
  seo: {
    metaTitle: "Tworzenie strony internetowej dla elektryka — od 3000 zł",
    metaDescription:
      "Strona dla elektryka: awarie i zaplanowane prace, ceny za punkt, pomiary, wallbox, zdjęcia przed i po, uprawnienia, formularz ze zdjęciami, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Widoczność w ChatGPT i AI", "Od 3000 zł", "Dla elektryków i firm elektroinstalacyjnych"],
  heroPhonePoints: ["Zadzwoń · Awaria", "Cena za punkt", "Wyślij zdjęcie rozdzielnicy", "Uprawnienia · OC"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Prosta strona internetowa dla elektryka, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona elektryka z podstronami usług, cenami, realizacjami, formularzem ze zdjęciami i pozycjonowaniem lokalnym na start, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa dla elektryka?",
      answer: "Strona internetowa elektryka potrzebuje dwóch dróg — dla awarii i dla zaplanowanych prac — cen za punkt i za pomiary, zdjęć rozdzielnic i instalacji przed i po, uprawnień i ubezpieczenia przy przyciskach, formularza ze zdjęciem instalacji i telefonu na każdym ekranie. Prosta strona kosztuje 3000–6000 zł, wersja z podstronami usług, realizacjami i SEO lokalnym od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "phone", title: "Awaria i zaplanowane prace", text: "Dwie drogi od pierwszego ekranu" },
        { _key: k("o"), iconName: "file-text", title: "Ceny za punkt i za pomiary", text: "Widełki z informacją, co obejmują" },
        { _key: k("o"), iconName: "image", title: "Zdjęcia przed i po", text: "Rozdzielnice, instalacje, oświetlenie" },
        { _key: k("o"), iconName: "shield-check", title: "Uprawnienia i OC przy przyciskach", text: "Świadectwo kwalifikacyjne, gwarancja" },
        { _key: k("o"), iconName: "layers", title: "Formularz ze zdjęciem instalacji", text: "Widzisz robotę, zanim wycenisz" },
        { _key: k("o"), iconName: "sparkles", title: "Usługi i ceny czytelne dla ChatGPT", text: "Tekst i dane strukturalne zamiast grafik" },
      ],
      prices: [
        { _key: k("r"), label: "Prosta strona elektryka", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Podstrony usług, realizacje, formularz ze zdjęciami, SEO lokalne", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Strony lokalnych firm usługowych, które zaprojektowałem i zbudowałem",
      subtitle:
        "Firma remontowo-inwestycyjna, pracownia renowacji felg, warsztat samochodowy, przechowalnia opon i przebudowa strony biura architektonicznego. Ze stroną elektryka łączy je to samo: krótka droga do telefonu, ceny widoczne od razu i zdjęcia prawdziwej pracy.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "renovation-and-investment-website-with-premium-design",
        "felgilab-wordpress-rebuild",
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "architecture-website-rebuild-and-seo-scan",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla elektryka",
      subtitle: "Odpowiadam w ciągu jednego dnia roboczego: proponuję układ strony i formularza oraz podaję stałą cenę.",
      contextLabel: "Nazwa firmy, wizytówka Google lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakich zleceń chcesz więcej?", options: ["Awarie i drobne naprawy", "Instalacje w domach i mieszkaniach", "Pomiary i przeglądy", "Wallboxy i fotowoltaika"] },
        { _key: k("z"), question: "Kto jeździ na zlecenia?", options: ["Tylko ja", "Ja i pomocnik", "Kilka ekip"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Projektuję i buduję strony internetowe dla elektryków od początku do końca sam — układ, grafikę, teksty i uruchomienie — więc rozmawiasz z jedną osobą i znasz cenę z góry. Strona elektryka musi odebrać pilny telefon w sprawie awarii i jednocześnie przekonać kogoś, kto planuje wymianę instalacji w całym mieszkaniu."),

        h2("Tworzenie strony internetowej dla elektryka: droga dla awarii i droga dla zaplanowanych prac"),
        p("Na stronę elektryka trafiają dwie różne osoby. Pierwszej wybija bezpiecznik albo nie ma prądu w połowie mieszkania i chce, żeby ktoś przyjechał dziś. Druga remontuje mieszkanie, potrzebuje pomiarów do odbioru albo montażu wallboxa i porównuje wykonawców."),
        li("awaria: duży przycisk telefonu, godziny i obszar pogotowia, dopłata za noc, co zrobić przed przyjazdem"),
        li("zaplanowane prace: podstrony usług, ceny za punkt, realizacje, formularz ze zdjęciami"),
        p("Obie drogi zaczynają się na pierwszym ekranie, a pasek z telefonem i wyceną zostaje na dole ekranu przy przewijaniu."),

        h2("Ceny za punkt elektryczny i za pomiary na stronie elektryka"),
        p("Klienci szukają ceny za punkt i za wymianę instalacji w całym mieszkaniu. Strona podaje widełki z informacją, co obejmują — bruzdowanie, tynkowanie, rozdzielnicę, pomiary — i od czego zależy cena. Osobno: pomiary elektryczne, które zarządcy budynków zlecają regularnie, bo Prawo budowlane wymaga kontroli instalacji co najmniej raz na pięć lat."),

        h2("Zdjęcia rozdzielnic, instalacji i oświetlenia przed i po"),
        p("Porządnie ułożona rozdzielnica przekonuje klienta bardziej niż opis doświadczenia. Każda realizacja dostaje kilka zdań: miejscowość, rodzaj pracy, czas i zdjęcia przed i po. Zdjęcia są zmniejszane do właściwych rozmiarów, żeby strona ładowała się szybko na telefonie."),

        h2("Uprawnienia, ubezpieczenie i gwarancja na stronie elektryka"),
        p("Klient wpuszcza elektryka do domu i do rozdzielnicy, więc sprawdza, komu. Te informacje stoją obok przycisków, a nie w stopce:"),
        li("świadectwo kwalifikacyjne grupy 1 (potocznie „uprawnienia SEP”) z zakresem E i D"),
        li("ubezpieczenie OC działalności i gwarancja na wykonane prace"),
        li("faktura i sposoby płatności: gotówka, karta, BLIK"),
        li("opinie z wizytówki Google, które wymieniają pracę i dzielnicę"),
        li("Twoje zdjęcie i zdjęcia ekipy zamiast zdjęć z banku"),

        h2("Formularz ze zdjęciem instalacji na stronie elektryka"),
        p("Wiele prac da się wstępnie ocenić po zdjęciu rozdzielnicy, gniazdka czy miejsca na wallbox:"),
        ol("Klient wybiera rodzaj pracy: awaria, instalacja, pomiary, wallbox, oświetlenie."),
        ol("Wpisuje dzielnicę lub miejscowość, a formularz od razu mówi, czy tam dojeżdżasz."),
        ol("Dodaje zdjęcia z telefonu i jedno zdanie opisu."),
        p("Zgłoszenie przychodzi mailem i SMS-em albo na WhatsApp. Zdjęcia wnętrza domu to dane osobowe w rozumieniu RODO, więc przy formularzu jest krótka klauzula, a zdjęcia są przechowywane tylko tak długo, jak są potrzebne do zlecenia."),

        h2("Strona elektryka w kolorach firmy i auta, zaprojektowana na telefon"),
        p("Klient, który widział Twoje auto pod sąsiednim blokiem, powinien rozpoznać firmę na stronie. Kolory, logo i zdjęcia są spójne z autem i odzieżą ekipy, a cały projekt powstaje najpierw na ekran telefonu, bo tam strona elektryka jest oglądana najczęściej."),

        h2("Szablon czy projekt indywidualny strony dla elektryka"),
        p("Gotowy szablon da się uruchomić szybko, ale zwykle nie ma dwóch dróg, cen za punkt ani formularza ze zdjęciami, a wygląda jak strona każdej innej firmy. Projektuję stronę pod Twoje usługi i zdjęcia, a ceny, usługi i realizacje zmieniasz sam w prostym panelu, także z telefonu."),

        h2("Strona elektryka, którą ChatGPT i Google AI Overviews potrafią przeczytać"),
        p(
          "Część klientów pyta ChatGPT, Perplexity, Gemini albo podsumowania AI w Google, ile kosztuje wymiana instalacji albo kto w okolicy zamontuje wallbox. Asystent poleca firmy, o których może coś przeczytać. Usługi, ceny, obszar i uprawnienia zapisane tekstem, z danymi strukturalnymi, sprawiają, że ma co zacytować. Obecność w odpowiedziach asystentów ma dwie nazwy: generative engine optimization (GEO) i answer engine optimization (AEO). Dalszą pracę opisuję na stronie ",
          link("pozycjonowanie w AI i ChatGPT", "/pl/oferty/pozycjonowanie-w-ai-i-chatgpt"),
          ".",
        ),

        h2("Pozycjonowanie strony elektryka po uruchomieniu"),
        p(
          "Strona jest od początku przygotowana do wyszukiwarki: podstrony usług, realizacje z dzielnicami, spójne dane z wizytówką Google. Stałą pracę nad widocznością opisuję na stronie ",
          link("pozycjonowanie strony elektryka", "/pl/pozycjonowanie-strony-elektryka"),
          ".",
        ),

        h2("Jak powstaje strona internetowa dla elektryka"),
        ol("Brief. Przesyłasz listę usług, orientacyjne ceny, obszar dojazdu i zdjęcia realizacji. Wiadomość głosowa też wystarczy."),
        ol("Projekt na telefon. Pierwszy ekran, dwie drogi i formularz uzgadniamy na ekranie telefonu."),
        ol("Wykonanie. Strona jest szybka, a ceny i realizacje zmieniasz sam w prostym panelu."),
        ol("Uruchomienie. Formularz, powiadomienia, analityka i wizytówka Google są połączone; dostajesz krótką instrukcję."),
        p(
          "Ogólnie o tym, jak buduję strony, piszę na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ".",
        ),

        h2("Ile kosztuje stworzenie strony internetowej dla elektryka"),
        p("Cena obejmuje projekt graficzny i wykonanie:"),
        li("Prosta strona — strona główna, usługi z cenami, realizacje, o firmie, obszar dojazdu, formularz: od 3000 do 6000 zł."),
        li("Pełna strona z podstronami usług, realizacjami z opisami, formularzem ze zdjęciami i pozycjonowaniem lokalnym na start: od 8500 zł."),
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
      title: "Tworzenie strony internetowej dla elektryka: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje stworzenie strony internetowej dla elektryka?", "Od 3000 do 6000 zł za prostą stronę i od 8500 zł za pełną z podstronami usług, realizacjami, formularzem ze zdjęciami i pozycjonowaniem lokalnym na start. Projekt jest w cenie, a po krótkim opisie firmy podaję stałą cenę."],
          ["Czy podawać ceny za punkt na stronie?", "Tak, jako widełki z informacją, co obejmują. Mniej telefonów od osób, które liczyły na dużo niższą kwotę, a reszta chętniej wysyła zgłoszenie."],
          ["Po co elektrykowi strona, skoro zlecenia przychodzą z poleceń?", "Klient z polecenia i tak sprawdza firmę w internecie. Strona z cenami, realizacjami i uprawnieniami potwierdza polecenie, a klient z Map Google od razu widzi, czym się zajmujesz i ile to kosztuje."],
          ["Gdzie trafiają zdjęcia z formularza?", "Na Twój e-mail i telefon, SMS-em albo na WhatsApp. Widzisz instalację, zanim oddzwonisz, więc szybciej wyceniasz albo umawiasz wizytę."],
          ["Czy sam mogę zmieniać ceny i dodawać realizacje?", "Tak. Ceny, usługi, zdjęcia i realizacje edytujesz w prostym panelu, także z telefonu."],
          ["Czy strona pomoże mi pojawić się w Mapach Google?", "Strona jest do tego przygotowana: podstrony usług, obszar dojazdu i spójne dane z wizytówką. Wynik w mapach zależy też od wizytówki i opinii — mogę je skonfigurować i dalej prowadzić."],
          ["Czy ChatGPT i inni asystenci wymienią moją firmę?", "To zależy od tego, co strona mówi wprost. ChatGPT, Perplexity i Gemini wymieniają firmy, których usługi, ceny, obszar i uprawnienia stoją tekstem i zgadzają się z wizytówką Google."],
          ["Czy współpraca może być zdalna, jeśli działam poza Warszawą?", "Tak. Pracuję zdalnie z Warszawy, po polsku, z firmami z całej Polski. Brief możesz przesłać jako wiadomość głosową, a projekt oglądasz na telefonie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę internetową dla elektryka: co mi wysłać"),
        p(
          "Wyślij nazwę firmy, link do wizytówki Google albo obecnej strony, listę usług, obszar dojazdu i kilka zdjęć realizacji. Odpowiem z propozycją układu i stałą ceną. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
