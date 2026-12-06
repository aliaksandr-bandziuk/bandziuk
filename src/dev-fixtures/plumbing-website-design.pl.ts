// Landing page fixture: strona internetowa dla hydraulika (PL), group
// «plumbing-website-design». Stage 3 of the GSC marked-queries plan
// (06.12.2026): EN /plumbing-website-design listed «create PL, RU»; no PL
// phrase in the export. Owner's decision 06.12: one PL/RU website page per
// trade, attached to the EN «website design» page; /website-for-plumbers
// stays EN-only. This page covers both the build and the design.
//
// Format follows /pl/strona-internetowa-dla-zlotej-raczki: «Ty» voice, prices
// from /pl/cennik (prosta 3000–6000 zł, pełna od 8500 zł, projekt w cenie).
// Polish specifics: awaria (zalanie, zatkana kanalizacja) vs planned work
// (biały montaż, wymiana pionów, instalacja w remoncie), wspólnoty i
// zarządcy, OC przy zalaniu, uprawnienia gazowe only «jeśli», dopłata nocna.
// Pair: SEO → /pl/pozycjonowanie-strony-hydraulika.
// Owner's rules: never say there are no clients from the visitor's segment;
// every page covers AI search.
import { p, h2, li, ol, link, k } from "./pt";

export const plumbingWebsiteDesignPl = {
  lang: "pl",
  group: "plumbing-website-design",
  slug: "strona-internetowa-dla-hydraulika",
  title: "Tworzenie strony internetowej dla hydraulika",
  heading: "Tworzenie strony internetowej dla hydraulika i firmy hydraulicznej",
  excerpt:
    "Projektuję i buduję strony internetowe dla hydraulików: osobna droga dla awarii i dla zaplanowanych prac, przycisk telefonu na każdym ekranie, ceny przyjazdu i za punkt, oferta dla wspólnot, formularz ze zdjęciem wycieku i ubezpieczenie przy przyciskach — projekt w cenie.",
  seo: {
    metaTitle: "Tworzenie strony internetowej dla hydraulika — od 3000 zł",
    metaDescription:
      "Strona dla hydraulika: awarie i zaplanowane prace, telefon na każdym ekranie, ceny przyjazdu i za punkt, wspólnoty, formularz ze zdjęciem, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Widoczność w ChatGPT i AI", "Od 3000 zł", "Dla hydraulików i firm hydraulicznych"],
  heroPhonePoints: ["Zadzwoń · Awaria", "Cena przyjazdu", "Zdjęcie wycieku → wycena", "OC i gwarancja"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Prosta strona internetowa dla hydraulika, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona hydraulika z podstronami usług, ofertą dla wspólnot, formularzem ze zdjęciami i pozycjonowaniem lokalnym na start, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa dla hydraulika?",
      answer: "Strona internetowa hydraulika potrzebuje dwóch dróg — dla awarii i dla zaplanowanych prac — przycisku telefonu na każdym ekranie, ceny przyjazdu i widełek za punkt, osobnej oferty dla wspólnot i zarządców, formularza ze zdjęciem wycieku oraz ubezpieczenia i gwarancji przy przyciskach. Prosta strona kosztuje 3000–6000 zł, wersja z podstronami usług, ofertą dla wspólnot i SEO lokalnym od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "phone", title: "Awaria i zaplanowane prace", text: "Dwie drogi od pierwszego ekranu" },
        { _key: k("o"), iconName: "credit-card", title: "Cena przyjazdu i za punkt", text: "Widełki z informacją, co obejmują" },
        { _key: k("o"), iconName: "users", title: "Oferta dla wspólnot i zarządców", text: "Piony, przeglądy, stała obsługa" },
        { _key: k("o"), iconName: "camera", title: "Formularz ze zdjęciem wycieku", text: "Widzisz problem, zanim oddzwonisz" },
        { _key: k("o"), iconName: "shield-check", title: "OC i gwarancja przy przyciskach", text: "Zalanie sąsiada, gwarancja na pracę" },
        { _key: k("o"), iconName: "sparkles", title: "Usługi i ceny czytelne dla ChatGPT", text: "Tekst i dane strukturalne zamiast grafik" },
      ],
      prices: [
        { _key: k("r"), label: "Prosta strona hydraulika", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Podstrony usług, oferta dla wspólnot, formularz ze zdjęciami, SEO lokalne", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Strony lokalnych firm usługowych, które zaprojektowałem i zbudowałem",
      subtitle:
        "Warsztat samochodowy, pracownia renowacji felg, przechowalnia opon, firma remontowo-inwestycyjna i przebudowa strony biura architektonicznego. Ze stroną hydraulika łączy je to samo: krótka droga do telefonu, ceny widoczne od razu i zdjęcia prawdziwej pracy.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
        "renovation-and-investment-website-with-premium-design",
        "architecture-website-rebuild-and-seo-scan",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla hydraulika",
      subtitle: "Odpowiadam w ciągu jednego dnia roboczego: proponuję układ strony i formularza oraz podaję stałą cenę.",
      contextLabel: "Nazwa firmy, wizytówka Google lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakich zleceń chcesz więcej?", options: ["Awarie i udrażnianie", "Łazienki i biały montaż", "Instalacje w remontach", "Wspólnoty i zarządcy"] },
        { _key: k("z"), question: "Kto jeździ na zlecenia?", options: ["Tylko ja", "Ja i pomocnik", "Kilka ekip"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Projektuję i buduję strony internetowe dla hydraulików od początku do końca sam — układ, grafikę, teksty i uruchomienie — więc rozmawiasz z jedną osobą i znasz cenę z góry. Strona hydraulika musi odebrać telefon od kogoś, komu właśnie cieknie spod zlewu, i jednocześnie przekonać kogoś, kto planuje łazienkę na wiosnę."),

        h2("Tworzenie strony internetowej dla hydraulika: droga dla awarii i droga dla zaplanowanych prac"),
        p("Na stronę hydraulika trafiają dwie różne osoby. Pierwsza stoi w wodzie albo ma zatkaną kanalizację i chce, żeby ktoś przyjechał w ciągu godziny. Druga remontuje łazienkę, potrzebuje białego montażu albo nowej instalacji i spokojnie porównuje wykonawców."),
        li("awaria: duży przycisk telefonu, godziny i obszar dojazdu, cena przyjazdu i dopłata za noc, co zrobić przed przyjazdem — gdzie zakręcić wodę"),
        li("zaplanowane prace: podstrony usług, ceny za punkt, realizacje, formularz ze zdjęciami"),
        p("Obie drogi zaczynają się na pierwszym ekranie, a pasek z telefonem zostaje na dole ekranu przy przewijaniu."),

        h2("Przycisk telefonu na stronie hydraulika: co obiecuje i kiedy działa"),
        p("Napis na przycisku jest tak samo ważny jak jego miejsce. „Dzwoń, odbieramy całą dobę” pasuje tylko wtedy, gdy ktoś naprawdę odbiera o trzeciej w nocy. Jeśli po godzinach telefon milczy, przycisk mówi, kiedy oddzwonisz. Obietnica, której telefon nie dotrzyma, kosztuje więcej niż przynosi."),

        h2("Cena przyjazdu i ceny za punkt hydrauliczny na stronie"),
        p("Klient w stresie chce wiedzieć jedno: ile zapłaci za sam przyjazd. Strona podaje cenę przyjazdu, dopłatę nocną i weekendową oraz widełki za typowe prace — udrażnianie, wymianę baterii, podłączenie pralki, punkt wodno-kanalizacyjny w remoncie — z informacją, co obejmują. Zasada w jednym zdaniu: cenę ustalamy przed rozpoczęciem pracy."),

        h2("Oferta dla wspólnot mieszkaniowych i zarządców na stronie hydraulika"),
        p("Wspólnoty i zarządcy zlecają wymianę pionów, przeglądy instalacji i stałą obsługę budynków. To inni klienci niż właściciel mieszkania: potrzebują faktury, terminu, informacji o tym, jak uprzedzasz mieszkańców o zakręceniu wody, i jednej osoby do kontaktu. Osobna podstrona z tymi informacjami i referencjami od zarządców prowadzi do zleceń, które powtarzają się co roku."),

        h2("Formularz ze zdjęciem wycieku i instalacji na stronie hydraulika"),
        p("Wiele prac da się wstępnie ocenić po zdjęciu: wyciek pod zlewem, stary pion, miejsce na nową wannę."),
        li("Klient wybiera rodzaj pracy: awaria, udrażnianie, biały montaż, instalacja, wspólnota."),
        li("Wpisuje dzielnicę lub miejscowość, a formularz od razu mówi, czy tam dojeżdżasz."),
        li("Dodaje zdjęcia z telefonu i jedno zdanie opisu."),
        p("Zgłoszenie przychodzi mailem i SMS-em albo na WhatsApp. Zdjęcia wnętrza domu to dane osobowe w rozumieniu RODO, więc przy formularzu jest krótka klauzula, a zdjęcia są przechowywane tylko tak długo, jak są potrzebne do zlecenia."),

        h2("Ubezpieczenie, gwarancja i uprawnienia na stronie hydraulika"),
        p("Hydraulik wchodzi do domu, czasem gdy nikogo innego nie ma, a klient od razu myśli o tym, kto zapłaci, jeśli zaleje sąsiada. Te informacje stoją obok przycisków, a nie w stopce:"),
        li("ubezpieczenie OC działalności, opisane zwykłymi słowami"),
        li("gwarancja na wykonaną pracę i na zamontowane części"),
        li("świadectwo kwalifikacyjne do instalacji gazowych, jeśli je wykonujesz"),
        li("faktura i sposoby płatności: gotówka, karta, BLIK"),
        li("opinie z wizytówki Google, które wymieniają pracę i dzielnicę"),

        h2("Zdjęcia Twojego auta i ekipy zamiast zdjęć z banku"),
        p("Zdjęcie z banku z hydraulikiem w nowym kombinezonie klienci rozpoznają od razu. Twoje auto, Twoja ekipa i Twoje realizacje — łazienka przed i po, nowy pion, uporządkowana kotłownia — budują zaufanie i pomagają rozpoznać firmę, gdy auto stoi pod sąsiednim blokiem."),

        h2("Kolory, kontrast i wielkość tekstu strony hydraulika dla klienta w stresie"),
        p("Ktoś z awarią czyta stronę jedną ręką, w ciemnej łazience, czasem z mokrym telefonem. Projekt ma wysoki kontrast, duży tekst i duże przyciski, a numer telefonu da się przeczytać bez powiększania. Kolory są spójne z autem i odzieżą ekipy, żeby klient rozpoznał firmę."),

        h2("Szablon czy projekt indywidualny strony dla hydraulika"),
        p("Gotowy szablon da się uruchomić szybko, ale zwykle nie ma dwóch dróg, ceny przyjazdu ani formularza ze zdjęciem, a wygląda jak strona każdej innej firmy. Projektuję stronę pod Twoje usługi i zdjęcia, a ceny, usługi i realizacje zmieniasz sam w prostym panelu, także z telefonu."),

        h2("Strona hydraulika, którą ChatGPT i Google AI Overviews potrafią przeczytać"),
        p(
          "Część klientów pyta ChatGPT, Perplexity, Gemini albo podsumowania AI w Google, ile kosztuje hydraulik na awarię albo kto w okolicy wymieni piony w bloku. Asystent poleca firmy, o których może coś przeczytać. Usługi, ceny, obszar i godziny pracy zapisane tekstem, z danymi strukturalnymi, sprawiają, że ma co zacytować. Obecność w odpowiedziach asystentów ma dwie nazwy: generative engine optimization (GEO) i answer engine optimization (AEO). Dalszą pracę opisuję na stronie ",
          link("pozycjonowanie w AI i ChatGPT", "/pl/oferty/pozycjonowanie-w-ai-i-chatgpt"),
          ".",
        ),

        h2("Pozycjonowanie strony hydraulika po uruchomieniu"),
        p(
          "Strona jest od początku przygotowana do wyszukiwarki: podstrony usług, realizacje z dzielnicami, spójne dane z wizytówką Google. Stałą pracę nad widocznością opisuję na stronie ",
          link("pozycjonowanie strony hydraulika", "/pl/pozycjonowanie-strony-hydraulika"),
          ".",
        ),

        h2("Jak powstaje strona internetowa dla hydraulika"),
        ol("Brief. Przesyłasz listę usług, orientacyjne ceny, obszar dojazdu, godziny pogotowia i zdjęcia realizacji. Wiadomość głosowa też wystarczy."),
        ol("Projekt na telefon. Pierwszy ekran, dwie drogi i formularz uzgadniamy na ekranie telefonu."),
        ol("Wykonanie. Strona jest szybka, a ceny i realizacje zmieniasz sam w prostym panelu."),
        ol("Uruchomienie. Formularz, powiadomienia, analityka i wizytówka Google są połączone; dostajesz krótką instrukcję."),
        p(
          "Ogólnie o tym, jak buduję strony, piszę na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ".",
        ),

        h2("Ile kosztuje stworzenie strony internetowej dla hydraulika"),
        p("Cena obejmuje projekt graficzny i wykonanie:"),
        li("Prosta strona — strona główna, usługi z cenami, realizacje, o firmie, obszar dojazdu, formularz: od 3000 do 6000 zł."),
        li("Pełna strona z podstronami usług, ofertą dla wspólnot, formularzem ze zdjęciami i pozycjonowaniem lokalnym na start: od 8500 zł."),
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
      title: "Tworzenie strony internetowej dla hydraulika: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje stworzenie strony internetowej dla hydraulika?", "Od 3000 do 6000 zł za prostą stronę i od 8500 zł za pełną z podstronami usług, ofertą dla wspólnot, formularzem ze zdjęciami i pozycjonowaniem lokalnym na start. Projekt jest w cenie, a po krótkim opisie firmy podaję stałą cenę."],
          ["Czy podawać cenę przyjazdu na stronie?", "Tak. Klient z awarią najpierw pyta o koszt przyjazdu, a ten, który go zna, dzwoni spokojniej i rzadziej rezygnuje przy drzwiach."],
          ["Po co hydraulikowi strona, skoro zlecenia przychodzą z poleceń?", "Klient z polecenia i tak sprawdza firmę w internecie. Strona z cenami, realizacjami i ubezpieczeniem potwierdza polecenie, a klient z Map Google od razu widzi, czym się zajmujesz i ile to kosztuje."],
          ["Gdzie trafiają zdjęcia z formularza?", "Na Twój e-mail i telefon, SMS-em albo na WhatsApp. Widzisz wyciek albo instalację, zanim oddzwonisz, więc wiesz, jakie części zabrać."],
          ["Czy sam mogę zmieniać ceny i dodawać realizacje?", "Tak. Ceny, usługi, godziny pogotowia i realizacje edytujesz w prostym panelu, także z telefonu."],
          ["Czy strona pomoże mi pojawić się w Mapach Google?", "Strona jest do tego przygotowana: podstrony usług, obszar dojazdu i spójne dane z wizytówką. Wynik w mapach zależy też od wizytówki i opinii — mogę je skonfigurować i dalej prowadzić."],
          ["Czy ChatGPT i inni asystenci wymienią moją firmę?", "To zależy od tego, co strona mówi wprost. ChatGPT, Perplexity i Gemini wymieniają firmy, których usługi, ceny, obszar i godziny pracy stoją tekstem i zgadzają się z wizytówką Google."],
          ["Czy współpraca może być zdalna, jeśli działam poza Warszawą?", "Tak. Pracuję zdalnie z Warszawy, po polsku, z firmami z całej Polski. Brief możesz przesłać jako wiadomość głosową, a projekt oglądasz na telefonie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę internetową dla hydraulika: co mi wysłać"),
        p(
          "Wyślij nazwę firmy, link do wizytówki Google albo obecnej strony, listę usług, obszar dojazdu, godziny pogotowia i kilka zdjęć realizacji. Odpowiem z propozycją układu i stałą ceną. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
