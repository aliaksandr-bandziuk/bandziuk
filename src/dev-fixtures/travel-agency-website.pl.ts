// Landing page fixture: Strona dla biura podróży (PL), group «travel-agency».
// Rewrite of the existing old-template page on the landing template, same
// address. Same structure and facts as the EN fixture; old links kept:
// /pl/pozycjonowanie-strony-biura-podrozy, /pl/strona-katalogowa-z-filtrami.
import { p, h2, li, link, k } from "./pt";

export const travelAgencyWebsitePl = {
  lang: "pl",
  group: "travel-agency",
  slug: "strona-dla-biura-podrozy",
  title: "Tworzenie strony dla biura podróży",
  heading: "Tworzenie strony internetowej dla biura podróży",
  excerpt:
    "Tworzę strony dla biur podróży i organizatorów turystyki: podstrony kierunków, które docierają do ludzi, zanim zaczną szukać biura, oferty filtrowane po terminach i budżecie, zabezpieczenia finansowe pokazane tam, gdzie zapada decyzja, kompletne zapytania, zaliczki online i wersje językowe dla klientów z zagranicy.",
  seo: {
    metaTitle: "Strona dla biura podróży z filtrami ofert | Bandziuk",
    metaDescription:
      "Strona biura podróży: podstrony kierunków, oferty z filtrami terminów i budżetu, gwarancje, kompletne zapytania, zaliczki, języki, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Wyjazdy wiosenne", "Filtr: termin i budżet", "Każda wpłata zabezpieczona", "Zaliczka online"],
  heroVisual: "site",
  heroSite: {
    tone: "sand",
    brand: "Saltway Podróże",
    domain: "saltway-podroze.example",
    nav: ["Kierunki", "Wyjazdy", "O nas"],
    navCta: "Zapytaj",
    title: "Wyjazdy w małych grupach na Maderę, Azory i do Portugalii",
    subline: "Wyjazdy filtrowane po terminie i budżecie. Organizator turystyki z wpisem do rejestru i gwarancją.",
    phoneLine: "Wyjazdy wiosenne",
    primary: "Wyjazdy",
    secondary: "WhatsApp",
    banner: "Twoje pieniądze bezpieczne",
    bannerNote: "Wpis do rejestru i gwarancja",
    rows: ["Madera pieszo | 7 nocy", "Azory, kilka wysp | 10 nocy"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona biura podróży z podstronami kierunków i ofert, zabezpieczeniami finansowymi i formularzem zapytania, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona biura podróży z ofertami filtrowanymi po terminach i budżecie, treściami o kierunkach, zaliczkami online i kilkoma językami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona biura podróży?",
      answer: "Strona biura podróży potrzebuje podstron o kierunkach, które znacie, ofert filtrowanych po kierunku, terminie, budżecie, długości i rodzaju wyjazdu z osobną podstroną każdej ważnej imprezy, wpisu do rejestru, gwarancji i ubezpieczenia pokazanych tam, gdzie ludzie decydują, zapytania, które w jednym kroku zbiera terminy, liczbę osób i budżet, zaliczek płaconych online i wersji językowych dla klientów z zagranicy. Mniejsza strona kosztuje 3000–6000 zł, strona z filtrami ofert, kierunkami, zaliczkami i językami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "map-pin", title: "Podstrony kierunków", text: "Docierają do ludzi, zanim wybiorą, dokąd jechać" },
        { _key: k("o"), iconName: "list-checks", title: "Oferty do porównania", text: "Kierunek, termin, budżet, długość, rodzaj" },
        { _key: k("o"), iconName: "shield-check", title: "Zabezpieczenia na widoku", text: "Rejestr, gwarancja i ubezpieczenie tam, gdzie liczą się" },
        { _key: k("o"), iconName: "file-text", title: "Kompletne zapytania", text: "Terminy, liczba osób, budżet i preferencje od razu" },
        { _key: k("o"), iconName: "credit-card", title: "Zaliczki online", text: "Karta, BLIK albo przelew, z potwierdzeniem" },
        { _key: k("o"), iconName: "languages", title: "Języki klientów", text: "Klienci z zagranicy i społeczności emigrantów" },
      ],
      prices: [
        { _key: k("r"), label: "Strona biura podróży", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Filtry ofert, kierunki, zaliczki, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony sprzedające decyzję podejmowaną z wyprzedzeniem",
      subtitle:
        "Co łączy te strony z biurem podróży: kupujący sprawdza przez tygodnie, w kilku językach, porównuje Was z dużymi platformami i potrzebuje liczb i źródeł, zanim komukolwiek zaufa. Przewodnik po rezydencji porównuje dwanaście krajów na podstawie ponad 450 źródeł i przynosi zapytania z wyszukiwania AI. Platforma nieruchomości na Cyprze działa w pięciu językach z ofertami zasilanymi codziennie od deweloperów. Agencja edukacyjna urosła z jednego kraju do dziesięciu, a jej zespół publikuje sam. Strona kursu przyjmuje płatności Stripe i BLIK z unikalnym linkiem dostępu po zakupie, ze sprzedażą powyżej 100 sztuk.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "residency-by-investment-guide-with-sourced-figures",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "seo-case-study-education-agency",
        "full-multilingual-website-development-and-seo-for-student-services",
        "e-commerce-landing-page-with-secured-video-access",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla biura podróży",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję struktury kierunków i ofert, opis zapytań i zaliczek oraz stałą cenę.",
      contextLabel: "Nazwa biura lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co głównie sprzedajecie?", options: ["Wycieczki pakietowe", "Wyjazdy szyte na miarę", "Wyjazdy grupowe i szkolne", "Podróże firmowe"] },
        { _key: k("z"), question: "Na czym zależy Wam najbardziej?", options: ["Więcej bezpośrednich zapytań", "Oferty do porównania", "Zaliczki na stronie", "Klienci z zagranicy"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony dla biur podróży, organizatorów turystyki, specjalistów od wyjazdów szytych na miarę i firm organizujących wyjazdy grupowe, szkolne i firmowe. Sam planuję strukturę, projektuję i programuję stronę, buduję katalog ofert i podstrony kierunków, podłączam zapytania i zaliczki, a potem oddaję panel, w którym zespół zarządza wyjazdami i treściami, za cenę ustaloną przed startem prac."),

        h2("Strona internetowa dla biura podróży: pytanie, które zadaje sobie każdy odwiedzający"),
        p("Biura podróży działają w warunkach, których nie zna większość firm: klient mógłby w zasadzie zrobić wszystko sam. Loty i noclegi są jedną kartę przeglądarki dalej i każdy o tym wie. Każdy odwiedzający przychodzi więc z niewypowiedzianym pytaniem: co dostanę od Was, czego nie dostanę, rezerwując sam? Odpowiedzi istnieją, ale trzeba je napisać wprost: znajomość kierunku, której nie ma w wynikach wyszukiwania, programy z tyloma elementami, że trudno złożyć je samemu, ktoś odpowiedzialny, gdy coś pójdzie nie tak. Strona, która tego nie mówi, konkuruje ceną z platformami, z którymi ceną nie wygra."),

        h2("Podstrony kierunków, które docierają do ludzi, zanim zaczną szukać biura"),
        p("Ludzie szukają miejsc dużo wcześniej niż biur: co oznacza wyjazd w dane miejsce, kiedy jechać, ile to kosztuje, czy to dobre dla rodziny albo kogoś podróżującego samotnie. Biuro, którego strona nic nie mówi o znanych mu kierunkach, nie istnieje w żadnym z tych wyszukiwań i pojawia się tylko u osób, które już porównują biura. Podstrony o miejscach, które naprawdę znacie — co obejmuje wyjazd, najlepsze miesiące, realny budżet, typowe błędy — łapią odwiedzających, kiedy jeszcze wybierają kierunek, a każda prowadzi do Waszych wyjazdów w to miejsce."),

        h2("Oferty wyjazdów z filtrami: kierunek, termin, budżet i rodzaj"),
        p(
          "Wycieczki pokazane jako statyczne bloki albo PDF do pobrania nie dają się porównać, a odwiedzający, który nie porówna oferty u Was, porówna ją tam, gdzie się da. Oferty są filtrowane po kierunku, terminie, budżecie, długości i rodzaju — aktywne, rodzinne, city break, rejsy — a każda ważna impreza ma własną podstronę z programem, świadczeniami, terminami wyjazdów, ceną i wolnymi miejscami. Filtry służą osobie, która już jest na stronie; podstrony za nimi pokazuje wyszukiwarka. Podejście opisuję na stronie ",
          link("strona katalogowa z filtrami", "/pl/strona-katalogowa-z-filtrami"),
          ".",
        ),

        h2("Zabezpieczenia finansowe, wpis do rejestru i gwarancje tam, gdzie zapada decyzja"),
        p("Zapłacić dziś sporą kwotę za coś, co wydarzy się za pół roku, to akt zaufania, nad którym ludzie słusznie się zastanawiają. Wpis do rejestru organizatorów turystyki, gwarancja ubezpieczeniowa, Turystyczny Fundusz Gwarancyjny i to, co dzieje się z pieniędzmi klienta, gdy wyjazd zostanie odwołany, to argument, a nie drobny druk. Większość stron biur chowa je w stopce. Ich miejsce jest obok ceny i przycisku rezerwacji na każdej podstronie wyjazdu, zwykłymi słowami, z osobną podstroną dla tych, którzy chcą szczegółów."),

        h2("Zapytania o wyjazd, które przychodzą kompletne"),
        p("Zapytanie „proszę o oferty” zaczyna rundę pytań. Zapytanie prosi o termin albo przedział dat, liczbę dorosłych i dzieci, budżet, kierunek lub rodzaj wyjazdu i preferencje — dostępność, rodzaj pokoju, szczególną okazję — w jednym uporządkowanym kroku. Pierwsza odpowiedź może więc być propozycją. Każde zapytanie zapisuje się na serwerze przed wysłaniem powiadomień, a spam jest zatrzymywany bez CAPTCHA."),

        h2("Zaliczki i płatności za wyjazdy na stronie biura podróży"),
        p("Jeśli chcecie, klient płaci na stronie zaliczkę albo całość kartą, BLIK-iem lub przelewem, dostaje potwierdzenie i harmonogram dopłat, a zespół widzi rezerwację ze statusem płatności. Przy wyjazdach szytych na miarę link do płatności można wysłać po akceptacji propozycji. Na stronie kursu z portfolio płatność Stripe i BLIK z unikalnym linkiem po zakupie obsłużyła ponad 100 sprzedaży."),

        h2("Strona biura podróży w kilku językach"),
        p(
          "Biura obsługujące klientów z zagranicy, społeczności emigrantów albo turystów przyjazdowych potrzebują wersji językowych, a strona techniczna znaczy tu tyle samo co tłumaczenie: każda wersja z własnymi adresami i hreflang, cenami i kontaktem dla swojego rynku oraz treściami o kierunkach pisanymi dla swoich czytelników. Biuro działające wyłącznie w kraju może ich nie potrzebować. Metodę opisuję na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Pozycjonowanie biura podróży: podstrony kierunków i wyjazdów"),
        p(
          "Wyjazdy według kierunków, zapytania o atrakcje, opinie w Google i Tripadvisorze oraz to, jak platformy w rodzaju Viatora czy GetYourGuide mają się do rezerwacji bezpośrednich, opisuję na stronie ",
          link("pozycjonowanie strony biura podróży", "/pl/pozycjonowanie-strony-biura-podrozy"),
          ". Dla biura najpierw liczy się struktura: podstrona każdego sprzedawanego kierunku, podstrona każdej ważnej imprezy i dane biura w danych strukturalnych, żeby wyszukiwarki mogły pokazać każdą z nich osobno.",
        ),

        h2("Strona biura podróży, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Podróżni pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „wyjazd w małej grupie na Maderę w kwietniu” albo „rodzinny wyjazd na Azory z organizatorem z gwarancją”. Asystent odpowiada z tego, co może przeczytać: kierunki, programy, terminy, ceny, świadczenia i wpis do rejestru napisane tekstem, z danymi strukturalnymi biura i wyjazdów. Katalog w PDF albo oferta na obrazku nie dają mu nic do zacytowania. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie biura przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla biura podróży"),
        li("Strona biura podróży z podstronami kierunków i ofert, zabezpieczeniami finansowymi i formularzem zapytania: 3000–6000 zł."),
        li("Strona biura podróży z ofertami filtrowanymi po terminach i budżecie, treściami o kierunkach, zaliczkami online i kilkoma językami: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Na cenę wpływają przede wszystkim liczba ofert do filtrowania, ilość treści o kierunkach, płatności online i liczba języków. Po starcie płacicie za hosting, domenę i prowizje operatora płatności, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona dla biura podróży: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla biura podróży?", "3000–6000 zł za stronę z podstronami kierunków i ofert, zabezpieczeniami finansowymi i formularzem zapytania; od 8500 zł z ofertami filtrowanymi po terminach i budżecie, treściami o kierunkach, zaliczkami online i językami. Projekt jest w cenie. Opiszcie swoje biuro, a podam stałą cenę."],
          ["Czy treści o kierunkach nie pomagają ludziom rezerwować bez nas?", "Częściowo tak. Ale ludzie szukają kierunków dużo wcześniej niż biur, a biuro niewidoczne na tym etapie spotyka tylko klientów, którzy już porównują biura. Dobre podstrony kierunków pokazują też, co wnosicie, a to jest argument za rezerwacją u Was."],
          ["Czy klienci mogą wpłacić zaliczkę na stronie?", "Tak. Płatność kartą, BLIK-iem lub przelewem obsługuje zaliczki albo całość, zależnie od tego, jak sprzedajecie. Skoro za wyjazd płaci się z wielomiesięcznym wyprzedzeniem, jasny harmonogram dopłat i potwierdzenie liczą się tak samo jak sama płatność."],
          ["Czy wpis do rejestru i gwarancje pokazywać na widoku?", "Tak, i bardziej na widoku, niż robi to większość biur. Klient przelewa znaczną kwotę za coś, co wydarzy się za kilka miesięcy; rejestr, gwarancje i ubezpieczenie to rozstrzygający powód, by zarezerwować u Was, a nie przypis."],
          ["Jak uporządkować oferty wyjazdów?", "Filtrami według tego, o czym klienci naprawdę decydują — kierunek, termin, budżet, długość, rodzaj — z osobną podstroną każdej ważnej oferty. Filtry służą osobie na stronie, podstrony przyprowadzają ludzi z wyszukiwarki."],
          ["Czy potrzebujemy wersji językowych?", "To zależy, komu sprzedajecie. Biura obsługujące klientów z zagranicy albo społeczności emigrantów zwykle tak; biuro działające wyłącznie w kraju może ich nie potrzebować. Jeśli tak, strona techniczna liczy się tak samo jak tłumaczenie."],
          ["Czy zespół sam doda wyjazdy i terminy?", "Tak. Wyjazdy, programy, terminy, ceny i wolne miejsca edytuje się w panelu bez programisty albo przychodzą z Waszego systemu rezerwacji, jeśli ma eksport lub API."],
          ["Czy podróżni znajdą biuro przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: kierunki, programy, terminy, ceny i wpis do rejestru napisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać na Waszych podstronach, a nie to, co leży w katalogu PDF."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla biura podróży: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony, kierunki i rodzaje wyjazdów, które sprzedajecie, przybliżoną liczbę ofert w sezonie, miejsce, gdzie dziś są wyjazdy i ceny, to, jak klienci pytają i płacą, Wasz wpis do rejestru i gwarancje oraz języki, w których czytają klienci. Odpowiem propozycją struktury kierunków i ofert oraz stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
