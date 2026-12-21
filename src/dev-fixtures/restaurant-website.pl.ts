// Landing page fixture: Strona dla restauracji (PL), group
// «restaurant-website». Rewrite of the existing old-template page on the
// landing template, same address /pl/strona-dla-restauracji.
// Phrases: strona internetowa dla restauracji, strona dla restauracji,
// strona www restauracji (H1, title, several H2, FAQ). No PL design sibling,
// so the look gets one short H2 here. SEO: /pl/pozycjonowanie-strony-
// restauracji and the Warsaw page, linked once; cafes and catering linked once.
// Kept from the old page: menu as pages, not a PDF; hours and live open line;
// table bookings; events as their own path; local markup; languages;
// builder vs custom; all 6 old FAQ questions.
// PL angles: Wolt, Glovo and Pyszne.pl next to own bookings, BLIK deposits,
// lunch menu (lunch dnia), menu in PL/EN/UA.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const restaurantWebsitePl = {
  lang: "pl",
  group: "restaurant",
  slug: "strona-dla-restauracji",
  title: "Tworzenie strony dla restauracji",
  heading: "Tworzenie strony internetowej dla restauracji",
  excerpt:
    "Tworzę strony internetowe dla restauracji: menu jako podstrony, które zespół zmienia tego samego dnia, godziny otwarcia zawsze aktualne, rezerwacja stolików, osobna ścieżka dla imprez i fakty, które Google, ChatGPT i inni asystenci cytują, gdy ktoś szuka, gdzie zjeść.",
  seo: {
    metaTitle: "Strona dla restauracji z menu i rezerwacją | Bandziuk",
    metaDescription:
      "Strona restauracji: menu jako podstrony, nie PDF, aktualne godziny, rezerwacja stolików, imprezy, Mapy Google i odpowiedzi AI. Projekt w cenie, od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Otwarte teraz · do 23:00", "Menu jako strona", "Zarezerwuj stolik", "Imprezy i kolacje firmowe"],
  heroVisual: "site",
  heroSite: {
    tone: "warm",
    brand: "Trattoria Odra",
    domain: "trattoria-odra.example",
    nav: ["Menu", "Imprezy", "Dojazd"],
    navCta: "Zarezerwuj stolik",
    title: "Kuchnia włoska z pieca opalanego drewnem na Nadodrzu",
    subline: "Kuchnia czynna do 22:00. Sala na urodziny i kolacje firmowe.",
    phoneLine: "Dziś otwarte 12:00–23:00",
    primary: "Zarezerwuj stolik",
    secondary: "Zobacz menu",
    banner: "Lunch w dni robocze",
    bannerNote: "Zestaw dnia, zmienia się codziennie",
    rows: ["Pizza margherita | z pieca", "Tiramisu | desery"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona restauracji z menu jako podstronami, godzinami, dojazdem i prośbą o rezerwację, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona restauracji z rezerwacją stolików, imprezami, zadatkami i wersjami językowymi, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa restauracji?",
      answer: "Strona restauracji potrzebuje menu jako podstron edytowanych przez kuchnię, godzin otwarcia z informacją „otwarte teraz”, rezerwacji stolików na stronie albo przez Wasz system, podstrony imprez z formularzem zapytania, danych dla Map Google i faktów zapisanych tekstem dla asystentów AI. Prostsza strona kosztuje 3000–6000 zł, strona z rezerwacjami, imprezami, zadatkami i językami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "utensils", title: "Menu jako podstrony, nie PDF", text: "Dania i ceny, które kuchnia zmienia tego samego dnia" },
        { _key: k("o"), iconName: "clock", title: "Godziny i „otwarte teraz”", text: "Godziny kuchni, święta i zamknięcia zawsze aktualne" },
        { _key: k("o"), iconName: "calendar-check", title: "Rezerwacja stolików", text: "Na stronie albo przez system, którego już używacie" },
        { _key: k("o"), iconName: "users", title: "Imprezy i grupy", text: "Formaty, liczba gości, formularz i zadatek przez BLIK" },
        { _key: k("o"), iconName: "map-pin", title: "Mapy Google i dane strukturalne", text: "Zgodne słowo w słowo z wizytówką Google" },
        { _key: k("o"), iconName: "sparkles", title: "Fakty, które AI może zacytować", text: "Kuchnia, dania, godziny i ceny zapisane tekstem" },
      ],
      prices: [
        { _key: k("r"), label: "Strona internetowa restauracji", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Rezerwacje, imprezy, zadatki, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony lokalnych firm, które klienci otwierają na telefonie",
      subtitle:
        "Te strony robią to, co strona restauracji: mówią, czy lokal jest otwarty, przyjmują zapytanie albo płatność w kilku kliknięciach i dają się łatwo zmieniać właścicielowi. Warszawska pracownia felg ma stronę z informacją „otwarte / zamknięte” liczoną z prawdziwych godzin, formularzem wyceny ze zdjęciem i czterema językami. Salon Landi Room z Warszawy przyjmuje płatności przez Stripe i BLIK — tak samo działa zadatek za kolację firmową. Przechowalnia opon ma stronę w trzech językach, którą właściciel edytuje sam i która ma 100 punktów PageSpeed na telefonie, a strona DJ-a z formularzem rezerwacji ładuje się w mniej niż sekundę. Robiłem też strony dla restauracji, których właściciele prosili, żeby nie pokazywać ich publicznie.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "felgilab-wordpress-rebuild",
        "e-commerce-landing-page-with-secured-video-access",
        "tyre-storage-landing-page-with-editable-seo",
        "official-website-for-dj-and-producer-sasha-dith",
        "renovation-and-investment-website-with-premium-design",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla restauracji",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję podstron, krótki opis tego, jak zadziałają rezerwacje i imprezy, oraz stałą cenę.",
      contextLabel: "Nazwa restauracji, Instagram lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co macie teraz?", options: ["Tylko Instagram i wizytówkę Google", "Stronę z kreatora z menu w PDF", "Starszą stronę na WordPressie", "Otwieramy drugi lokal"] },
        { _key: k("z"), question: "Co strona ma robić najpierw?", options: ["Pokazywać menu i godziny", "Przyjmować rezerwacje stolików", "Sprzedawać imprezy i kolacje firmowe", "Obsługiwać gości w kilku językach"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony internetowe dla właścicieli i menedżerów restauracji: sam projektuję i programuję stronę, podłączam rezerwacje i płatności i oddaję panel, z którego zespół korzysta prosto z sali, za cenę ustaloną przed startem prac. Prawie każda wizyta na stronie restauracji odpowiada na jedno z trzech pytań: co podają, czy są otwarci, czy dostanę stolik. Strona działa, gdy na telefonie odpowiada na wszystkie trzy w kilka sekund."),

        h2("Strona internetowa dla restauracji: menu jako podstrony, a nie PDF"),
        p("Najczęściej otwierana część strony restauracji zwykle ma najmniej wygodną formę. Menu w PDF trzeba powiększać palcami, wyszukiwarki go nie czytają, a nieaktualne jest od pierwszej zmiany dania, bo edycja pliku po każdej zmianie to dodatkowa praca, której nikt nie robi. Menu jako podstrony rozwiązuje wszystkie trzy problemy:"),
        li("dania pogrupowane tak, jak goście czytają kartę, z krótkim opisem, ceną i informacją o alergenach"),
        li("lunch dnia, menu degustacyjne albo sezonowe, które kuchnia włącza i wyłącza w panelu"),
        li("dopiski „dziś niedostępne” i „tylko dziś” zmieniane w kilka sekund przez osobę z sali"),
        li("dane strukturalne Menu, dzięki którym wyszukiwarki i asystenci rozumieją, co podajecie"),
        p("Ludzie częściej szukają dań i rodzaju kuchni niż nazwy restauracji. Menu zapisane tekstem pozwala im trafić do Was właśnie w ten sposób."),

        h2("Godziny otwarcia i informacja „otwarte teraz” na stronie restauracji"),
        p("Sprawdzenie, czy lokal jest otwarty, to jedna z najczęstszych rzeczy przed wyjściem z domu. Błędne godziny są gorsze niż ich brak: brak każe zadzwonić, błąd prowadzi pod zamknięte drzwi. Na stronie stałe godziny, godzina zamknięcia kuchni i wyjątki — święto, zamknięta impreza — to osobne pola, a linijka na górze mówi, czy jesteście otwarci i do której. Taki wskaźnik zbudowałem dla warszawskiej pracowni, której klienci sprawdzają godziny przed przyjazdem."),

        h2("Rezerwacja stolików na stronie restauracji"),
        p(
          "Gość, który już się zdecydował, nie powinien dzwonić w trakcie serwisu. Rezerwacja działa na stronie — data, godzina, liczba osób, uwaga o alergii albo krzesełku dla dziecka — albo przez system rezerwacji, którego już używacie, osadzony tak, żeby dostępność była w jednym miejscu. Potwierdzenie i przypomnienie wychodzą automatycznie. Ogólnie o rezerwacjach, zadatkach i przypomnieniach piszę na stronie ",
          link("strona z rezerwacją online", "/pl/strona-z-rezerwacja-online"),
          ".",
        ),

        h2("Imprezy, kolacje firmowe i grupy: własna podstrona, a nie zdanie w kontakcie"),
        p("Kolacje firmowe, urodziny, chrzciny i zamknięte wieczory to często najbardziej dochodowe dni miesiąca, a na większości stron restauracji zajmują jedno zdanie w zakładce kontakt. Z własną podstroną stają się czymś, co da się zaplanować:"),
        li("formaty, które oferujecie: osobna sala, cały lokal, menu okolicznościowe, bankiet na stojąco"),
        li("dla ilu gości jest każdy format i z jakim wyprzedzeniem pytać"),
        li("formularz, który pyta o datę, liczbę gości, budżet i diety, żebyście odpowiadali ceną, a nie serią pytań"),
        li("zadatek online przez BLIK albo kartę, tak jak w płatności, którą zbudowałem dla warszawskiego salonu"),

        h2("Restauracja w Mapach Google: adres, godziny i dane strukturalne"),
        p(
          "Większość gości znajduje restaurację na mapie. Strona to wspiera danymi strukturalnymi Restaurant — rodzaj kuchni, adres, godziny, przedział cen, link do menu, rezerwacje — zgodnymi słowo w słowo z wizytówką Google, oraz odpowiedziami na lokalne pytania: parking, najbliższy przystanek, ogródek, wejście bez schodów. Stała praca nad pozycją w mapach i opiniami jest opisana na stronie ",
          link("pozycjonowanie strony restauracji", "/pl/pozycjonowanie-strony-restauracji"),
          ", a dla lokali w stolicy na stronie ",
          link("pozycjonowanie restauracji w Warszawie", "/pl/oferty/pozycjonowanie-strony-restauracji-warszawa"),
          ".",
        ),

        h2("Dostawy przez Wolt, Glovo i Pyszne.pl obok własnej strony restauracji"),
        p("Aplikacje z dostawami przynoszą zamówienia od ludzi, którzy Was jeszcze nie znają, i biorą od każdego prowizję. Strona nie musi z nimi walczyć: ma czytelne przyciski do Waszych profili w aplikacjach, a własną ścieżkę zostawia dla tego, czego aplikacje nie robią — rezerwacji, imprez, voucherów i stałych gości, którzy wolą zamówić odbiór osobisty bezpośrednio."),

        h2("Wygląd strony restauracji, zdjęcia i wersje językowe bez wolnego ładowania"),
        p(
          "Restaurację wybiera się po zdjęciach, a zdjęcia najczęściej spowalniają stronę na telefonie. Każde zdjęcie jest w nowoczesnym formacie i w rozmiarze, którego potrzebuje ekran, więc galeria jest ostra, a menu otwiera się od razu. Projekt graficzny buduję wokół Waszych zdjęć i charakteru lokalu, nie wokół szablonu. Lokale w centrum i w miejscach turystycznych potrzebują też menu po angielsku, a często po ukraińsku: każda wersja ma własne adresy i znaczniki hreflang, a dania tłumaczy człowiek — „żurek” trzeba wyjaśnić, a nie przetłumaczyć. Metoda jest opisana na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Strona restauracji, którą czytają ChatGPT, Perplexity i Gemini"),
        p("Goście pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o rzeczy w rodzaju „spokojna włoska restauracja przy dworcu z osobną salą” czy „gdzie zjeść po 22:00 coś wegańskiego”. Asystent odpowiada z tego, co może przeczytać na Waszej stronie i w wizytówce. Dlatego fakty trafiają do HTML jako tekst: kuchnia i dania, ceny, godziny i godziny kuchni, imprezy, opcje dietetyczne, okolica. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie lokalu przez asystentów generatywnych to GEO. Tak zbudowałem stronę psychoterapeuty z Mediolanu i jej nowe podstrony pojawiają się już w odpowiedziach ChatGPT."),
        p(
          "Utrzymanie się w tych odpowiedziach miesiąc po miesiącu opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Kreator stron dla restauracji czy strona na zamówienie"),
        p(
          "Kreator stron — ogólny albo przygotowany dla gastronomii — postawi prostą stronę w jeden dzień za miesięczną opłatą. Dla małego lokalu z krótką kartą, która rzadko się zmienia, to rozsądny start. Ograniczenia pojawiają się dokładnie tam, o czym jest ta strona: menu edytowane jako podstrony, zawsze aktualne godziny, rezerwacje bez prowizji portalu, imprezy, wersje językowe i dane strukturalne. Strona na zamówienie powstaje na WordPressie albo Next.js wokół Waszego menu i rezerwacji, a domena, kod i lista gości zostają u Was. Kawiarnia potrzebuje lżejszej strony z zamówieniami na odbiór — zobaczcie ",
          link("stronę internetową dla kawiarni", "/pl/strona-internetowa-dla-kawiarni"),
          ", a firma, która gotuje na wydarzenia, ",
          link("stronę dla firmy cateringowej", "/pl/strona-internetowa-dla-firmy-cateringowej"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla restauracji"),
        li("Strona restauracji z menu jako podstronami, godzinami, dojazdem, zdjęciami i prośbą o rezerwację: 3000–6000 zł."),
        li("Strona restauracji z rezerwacją stolików, podstroną imprez z zadatkami, wersjami językowymi i integracjami: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Po starcie płacicie za hosting i domenę, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ", a wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Strona dla restauracji: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla restauracji?", "3000–6000 zł za stronę z menu jako podstronami, godzinami, dojazdem i prośbą o rezerwację; od 8500 zł z rezerwacją stolików, imprezami, zadatkami i wersjami językowymi. Projekt jest w cenie. Cenę ustalam po zobaczeniu menu i tego, jak dziś przyjmujecie rezerwacje."],
          ["Czy będziemy sami aktualizować menu?", "Tak, i właśnie po to menu nie jest w PDF. Dania, ceny i dostępność zmienia tego samego dnia osoba z sali, także z telefonu, bez programisty. Menu, które trudno zmienić, przestaje być aktualne."],
          ["Dlaczego ma znaczenie, że menu nie jest PDF-em?", "PDF trudno czytać na telefonie, na którym otwiera go większość gości; wyszukiwarki i asystenci AI go nie czytają, więc znajdują Was tylko po nazwie, a nie po daniach; i szybko się dezaktualizuje, bo zmiana pliku to dodatkowa praca."],
          ["Czy strona może pokazywać, czy jesteśmy teraz otwarci?", "Tak, z Waszych prawdziwych godzin, łącznie z kuchnią zamykaną wcześniej niż sala i wyjątkami na święta. Taki wskaźnik zbudowałem dla warszawskiej pracowni, której klienci sprawdzają godziny przed przyjazdem."],
          ["Czy goście mogą zarezerwować stolik?", "Tak, na stronie albo przez system rezerwacji, którego już używacie, żeby dostępność była w jednym miejscu. Co lepiej pasuje, zależy od tego, jak dziś prowadzicie salę; to jedna z pierwszych rzeczy, które ustalamy."],
          ["Czy potrzebujemy wersji językowych?", "Jeśli jedzą u Was goście z zagranicy albo obcokrajowcy z Waszego miasta, tak. Menu warto tłumaczyć ręcznie, a każda wersja potrzebuje własnych adresów i hreflang, żeby trafiała do swoich gości zamiast konkurować z pozostałymi."],
          ["Czy strona zastąpi Wolt, Glovo albo Pyszne.pl?", "Zwykle nie musi. Aplikacje przynoszą dostawy od nowych klientów, a strona obsługuje rezerwacje, imprezy, vouchery i stałych gości bez prowizji. Na stronie są przyciski do Waszych profili w aplikacjach."],
          ["Czy goście znajdą nas przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: dania i kuchnia nazwane w tekście, ceny, godziny i okolica. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać, więc menu w PDF albo na zdjęciu jest dla nich niewidoczne."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla restauracji: co mi wysłać"),
        p(
          "Wyślijcie link do Instagrama, wizytówki Google albo obecnej strony, menu z cenami, godziny otwarcia i kuchni, opis tego, jak dziś przyjmujecie rezerwacje, czy ważne są dla Was imprezy, i języki, w których mówią Wasi goście. Odpowiem propozycją podstron i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
