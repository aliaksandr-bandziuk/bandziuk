// Landing page fixture: Strona dla fotografa (PL), group «photographer».
// Rewrite of the existing old-template page on the landing template, same
// address. Same structure and facts as the EN fixture; old links kept:
// /pl/pozycjonowanie-strony-fotografa, /pl/strona-internetowa-dla-artysty,
// /pl/strona-internetowa-dla-pisarza, /pl/strona-internetowa-dla-zespolu-muzycznego.
import { p, h2, li, link, k } from "./pt";

export const photographerWebsitePl = {
  lang: "pl",
  group: "photographer",
  slug: "strona-dla-fotografa",
  title: "Tworzenie strony dla fotografa",
  heading: "Tworzenie strony internetowej dla fotografa",
  excerpt:
    "Tworzę strony dla fotografów: portfolio rozdzielone według gatunków, galerie, które ładują się szybko bez obniżania jakości zdjęć, pakiety z cenami, zapytania o termin, zaliczki płacone online i prywatne galerie do przekazywania zdjęć klientom.",
  seo: {
    metaTitle: "Strona dla fotografa z galeriami i rezerwacją | Bandziuk",
    metaDescription:
      "Strona fotografa: portfolio według gatunków, szybkie galerie, pakiety i ceny, zapytania o termin, zaliczki, prywatne galerie, widoczność w AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Wolne terminy na 2027", "Pakiety z cenami", "Sprawdź swój termin", "Prywatne galerie"],
  heroVisual: "site",
  heroSite: {
    tone: "rose",
    brand: "Ola Wren Foto",
    domain: "olawren.example",
    nav: ["Śluby", "Portrety", "Cennik"],
    navCta: "Kontakt",
    title: "Fotograf ślubny i portretowy w Warszawie",
    subline: "Naturalne światło i bez godzin pozowania. Pakiety z cenami, termin sprawdzisz w jednym kroku.",
    phoneLine: "Wolne terminy na 2027",
    primary: "Termin",
    secondary: "Galeria",
    banner: "Galerie klientów",
    bannerNote: "Twoje zdjęcia online, gotowe do pobrania",
    rows: ["Ślub, cały dzień | pakiet", "Sesja rodzinna | 1 godzina"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona portfolio fotografa z galeriami, pakietami i formularzem, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona fotografa z portfolio według gatunków, pakietami z cenami, zapytaniami o termin, zaliczkami online i prywatnymi galeriami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona fotografa?",
      answer: "Strona fotografa potrzebuje portfolio dla każdego fotografowanego gatunku, galerii, które szybko pojawiają się na telefonie bez kompromisów w jakości zdjęć, pakietów z cenami albo przynajmniej ceną startową, zapytania, które najpierw pyta o termin, zaliczek płaconych online, prywatnych galerii do przekazywania zdjęć i podstron pod zapytania o gatunek i miasto. Strona portfolio kosztuje 3000–6000 zł, strona z gatunkami, pakietami, terminami, zaliczkami i galeriami klientów od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "grid", title: "Portfolio według gatunków", text: "Śluby, rodziny, portrety biznesowe, produkty" },
        { _key: k("o"), iconName: "gauge", title: "Szybkie galerie", text: "Pełna jakość w rozmiarze, jakiego potrzebuje ekran" },
        { _key: k("o"), iconName: "tag", title: "Pakiety i ceny", text: "Odpowiedź na pytanie z niemal każdego zapytania" },
        { _key: k("o"), iconName: "calendar-check", title: "Zapytania o termin", text: "Najpierw data, więc odpowiedź jest konkretna" },
        { _key: k("o"), iconName: "credit-card", title: "Zaliczki online", text: "Termin zarezerwowany, gdy wpłynie zaliczka" },
        { _key: k("o"), iconName: "file-lock", title: "Prywatne galerie klientów", text: "Zdjęcia na Twojej stronie, a nie w wygasającym linku" },
      ],
      prices: [
        { _key: k("r"), label: "Strona portfolio fotografa", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Gatunki, pakiety, terminy, zaliczki, galerie", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: marki osobiste, w których portfolio jest produktem",
      subtitle:
        "Co łączy te strony z fotografem: odwiedzający decyduje na podstawie samej strony, zdjęcia muszą być ostre i nie spowalniać strony, a nazwisko musi dać się znaleźć samo. Strona DJ-a i producenta ładuje się w niecałą sekundę i przyjmuje rezerwacje przez formularz. Moja własna strona ma ponad tysiąc podstron w trzech językach i cytuje ją Bing Copilot. Strona konsultanta ma 153 podstrony i 100 we wszystkich czterech kategoriach PageSpeed. Galeria 118 realizacji warszawskiej pracowni jest filtrowana po marce auta i kolorze, a strona kursu przyjmuje płatności Stripe i BLIK, ze sprzedażą powyżej 100 sztuk.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "official-website-for-dj-and-producer-sasha-dith",
        "develop-and-optimize-a-personal-website-with-seo",
        "consultant-website-design-retail-analytics",
        "felgilab-wordpress-rebuild",
        "e-commerce-landing-page-with-secured-video-access",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla fotografa",
      subtitle: "W ciągu dnia roboczego dostajesz propozycję struktury dla Twoich gatunków, opis pakietów i zapytań o termin oraz stałą cenę.",
      contextLabel: "Imię i nazwisko lub obecna strona",
      contextPlaceholder: "Link, Instagram lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co głównie fotografujesz?", options: ["Śluby", "Portrety i rodziny", "Biznes i produkty", "Kilka gatunków"] },
        { _key: k("z"), question: "Na czym zależy Ci najbardziej?", options: ["Więcej zapytań z mojego miasta", "Mniej pytań o cenę", "Przekazywanie zdjęć klientom", "Szybsza galeria"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony dla fotografów ślubnych, portretowych, rodzinnych, biznesowych i produktowych oraz małych studiów fotograficznych. Sam planuję strukturę, projektuję i programuję stronę, przygotowuję galerie tak, żeby były ostre i szybkie, podłączam zapytania o termin, zaliczki i galerie klientów, a potem oddaję panel, w którym sam publikujesz nowe sesje, za cenę ustaloną przed startem prac."),

        h2("Strona internetowa dla fotografa: styl ocenia się w kilka sekund, a gatunki się nie mieszają"),
        p("Wybór fotografa nie przypomina wyboru większości usług. Nie ma specyfikacji do porównania i niewiele do sprawdzenia: decyzję podejmuje się patrząc, szybko, i pytając, czy te zdjęcia wyglądają tak, jak chcę. Para planująca ślub przewija zdjęcia produktów i firmowe portrety, a firma szukająca portretów pracowników przewija śluby. Obie strony wychodzą mniej przekonane, niż przyszły. Stronę buduję tak, żeby każdy w jednym kliknięciu trafiał do spójnego zbioru zdjęć w stylu, po który przyszedł."),

        h2("Galerie portfolio rozdzielone według gatunków"),
        p("Śluby, sesje rodzinne, portrety biznesowe i fotografia produktowa mają własne sekcje z własnym wyborem zdjęć, opisem i wezwaniem do działania, a nie jeden wymieszany strumień. W obrębie gatunku galerie są ułożone według historii — cały dzień ślubu, sesja w parku — bo klienci chcą zobaczyć, jak pracujesz przez całe wydarzenie, a nie tylko dwadzieścia najlepszych kadrów roku. Nowe sesje dodajesz w panelu ze zdjęciami, krótkim opisem i gatunkiem, bez programisty, bo portfolio, które trudno zaktualizować, przestaje być aktualizowane."),

        h2("Szybkie galerie zdjęć bez obniżania jakości"),
        p("W fotografii zdjęcie jest produktem, więc naturalnym odruchem są pliki bez kompromisów, a naturalnym skutkiem galeria, która na telefonie pojawia się po dziesięciu sekundach. Zdjęcia, które widzi odwiedzający, zostają bez kompromisów; zmienia się sposób ich dostarczania. Każde zdjęcie trafia na ekran w nowoczesnym formacie i w rozmiarze, jakiego ekran potrzebuje, pierwsze ładują się od razu, kolejne podczas przewijania, a plik w pełnej rozdzielczości nigdy nie leci na telefon, który i tak go nie pokaże. Na tych samych zasadach strona DJ-a z portfolio ładuje się w niecałą sekundę."),

        h2("Pakiety i ceny na stronie fotografa"),
        p("Dwa pytania przychodzą z niemal każdym zapytaniem: ile to kosztuje i czy masz wolny ten termin. Brak odpowiedzi na stronie oznacza odpowiadanie na oba mailem, w kółko, także osobom, które i tak by nie zarezerwowały. Pakiety pokazują, co zawierają — godziny reportażu, liczbę obrobionych zdjęć, czas oddania, album albo odbitki — i ile kosztują, a przynajmniej od jakiej kwoty. To odsiewa zapytania do osób, którym cena już pasuje."),

        h2("Zapytania o wolny termin na śluby i wydarzenia"),
        p("Przy pracy zależnej od daty zapytanie najpierw pyta o termin, potem o miejsce, interesujący pakiet i to, skąd para Cię zna. Pierwsza odpowiedź może więc być konkretem — wolne albo zajęte i co dalej — a nie pytaniem. Jeśli chcesz, zajęte daty mogą być widoczne na stronie, żeby nikt nie pisał o dzień, którego już nie ma. Każde zapytanie zapisuje się na serwerze przed wysłaniem powiadomienia, więc zgubiony mail nigdy nie kosztuje Cię ślubu."),

        h2("Zaliczki za sesje płacone online"),
        p("Termin jest zarezerwowany, gdy wpłynie zaliczka. Płatność kartą lub BLIK-iem przez Stripe albo polskiego operatora przyjmuje zaliczkę na końcu zapytania albo z linku wysłanego po rozmowie, z potwierdzeniem dla klienta i zapisem dla Ciebie. Na stronie kursu z portfolio płatność Stripe i BLIK z unikalnym linkiem po zakupie obsłużyła ponad 100 sprzedaży."),

        h2("Prywatne galerie klientów do przekazywania zdjęć"),
        p("Gotowe zdjęcia wysłane wygasającym linkiem, a potem prośby o ponowne wgranie po kilku miesiącach — to ostatnie wrażenie klienta ze współpracy z Tobą i zwykle psuje wszystko, co było wcześniej. Prywatne galerie na Twojej stronie, każda pod własnym linkiem albo hasłem, pozwalają klientom oglądać, udostępniać i pobierać zdjęcia, kiedy chcą. Przekazanie staje się częścią doświadczenia, a galeria sprowadza klientów z powrotem na Twoją stronę, gdzie zaczyna się kolejna rezerwacja."),

        h2("Podstrony gatunków i miast pod wyszukiwanie fotografa"),
        p(
          "Ludzie szukają „fotograf ślubny Warszawa”, „sesja rodzinna Wilanów”, „zdjęcia biznesowe Warszawa”. Każdy gatunek dostaje podstronę dla miast, w których pracujesz, z nazwą, adresem i obszarem działania w danych strukturalnych, żeby pojawiać się tam, gdzie zaczynają się te decyzje. Jak fotograf jest znajdowany w wyszukiwarce — podstrony gatunków i miast, opinie w Google i odpowiedzi AI — opisuję na stronie ",
          link("pozycjonowanie strony fotografa", "/pl/pozycjonowanie-strony-fotografa"),
          ". Strony dla innych twórców są na stronach ",
          link("strona internetowa dla artysty", "/pl/strona-internetowa-dla-artysty"),
          ", ",
          link("strona dla zespołu muzycznego", "/pl/strona-internetowa-dla-zespolu-muzycznego"),
          " i ",
          link("strona dla pisarza", "/pl/strona-internetowa-dla-pisarza"),
          ".",
        ),

        h2("Strona fotografa, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Pary i firmy pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „reportażowego fotografa ślubnego w Warszawie” albo „fotografa do zdjęć biznesowych w Warszawie do 2000 zł”. Asystent nie oceni Twoich zdjęć; odpowiada z tekstu. Dlatego gatunki, styl opisany zwykłymi słowami, obsługiwane miasta, pakiety i ceny są napisane na podstronach, każda galeria ma krótki opis, a firma ma dane strukturalne. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie fotografa przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla fotografa"),
        li("Strona portfolio fotografa z galeriami, pakietami i formularzem: 3000–6000 zł."),
        li("Strona fotografa z portfolio według gatunków, pakietami z cenami, zapytaniami o termin, zaliczkami online i prywatnymi galeriami klientów: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Po starcie płacisz za hosting, domenę i prowizje operatora od zaliczek, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona dla fotografa: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla fotografa?", "Strona portfolio z galeriami, pakietami i formularzem kosztuje 3000–6000 zł. Strona z portfolio według gatunków, pakietami z cenami, zapytaniami o termin, zaliczkami i prywatnymi galeriami — od 8500 zł. Projekt jest w cenie. Opisz swoją pracę, a podam stałą cenę."],
          ["Czy da się zachować pełną jakość zdjęć bez wolnej strony?", "Tak, i właśnie po to jest porządne wdrożenie. Nowoczesne formaty, rozmiary dla każdego urządzenia i ładowanie, które stawia widoczne zdjęcia na pierwszym miejscu, sprawiają, że galerie są szybkie bez obniżania jakości, którą widzi odwiedzający."],
          ["Czy powinienem rozdzielić gatunki?", "Jeśli poważnie fotografujesz więcej niż jeden, tak. Para szukająca fotografa ślubnego i firma szukająca portretów pracowników nie przeglądają tego samego zbioru, a wspólny strumień zdjęć nie przekona żadnej z nich."],
          ["Czy klienci mogą odebrać zdjęcia przez stronę?", "Tak. Prywatne galerie pozwalają przekazywać gotowe zdjęcia przez własną stronę zamiast wygasających linków. Klienci mogą do nich wracać, udostępniać je i pobierać po miesiącach bez proszenia o ponowne wgranie."],
          ["Czy mogę przyjmować zaliczki online?", "Tak. Płatność kartą lub BLIK-iem obsługuje zaliczki albo całe kwoty, zależnie od tego, jak pracujesz. Przy pracy zależnej od daty to zaliczka naprawdę rezerwuje termin, więc naturalnie pasuje na koniec zapytania."],
          ["Czy mogę sam dodawać nowe sesje?", "Tak. Publikacja nowych sesji — zdjęcia, opis, gatunek — odbywa się w panelu bez programisty, co ma znaczenie, bo portfolio, które trudno zaktualizować, przestaje być aktualizowane."],
          ["Czy fotograf powinien pokazywać ceny na stronie?", "Zwykle tak, albo przynajmniej cenę startową każdego pakietu. To najczęstszy powód, dla którego ludzie piszą, a odpowiedź na stronie zostawia Ci zapytania od osób, którym cena już pasuje."],
          ["Czy klienci znajdą fotografa przez ChatGPT?", "Coraz częściej, jeśli jest tekst do zacytowania: gatunki, styl opisany słowami, miasta, pakiety i ceny. ChatGPT, Perplexity i Gemini nie widzą Twoich zdjęć, więc powtarzają to, co jest napisane na podstronach."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla fotografa: co mi wysłać"),
        p(
          "Wyślij link do obecnej strony albo Instagrama, gatunki, które fotografujesz, i te, których chcesz więcej, miasta, w których pracujesz, pakiety i ceny, to, jak dziś przychodzą zapytania, i jak przekazujesz zdjęcia. Odpowiem propozycją struktury dla Twoich gatunków, pakietów i zapytań o termin oraz stałą ceną. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
