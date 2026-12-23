// Landing page fixture: Strona dla szkoły językowej (PL), group
// «language-school». Rewrite of the existing old-template page on the landing
// template, same address. Same structure and facts as the EN fixture; old
// links kept: /pl/pozycjonowanie-strony-szkoly-jazdy,
// /pl/strona-internetowa-dla-przedszkola, /pl/strona-z-rezerwacja-online.
import { p, h2, li, link, k } from "./pt";

export const languageSchoolWebsitePl = {
  lang: "pl",
  group: "language-school",
  slug: "strona-dla-szkoly-jezykowej",
  title: "Tworzenie strony dla szkoły językowej",
  heading: "Tworzenie strony internetowej dla szkoły językowej",
  excerpt:
    "Tworzę strony dla szkół językowych: podstrona każdego kursu według języka, poziomu i formy, zapisy i płatność na stronie, test poziomujący, który kieruje do właściwej grupy, grafik aktualizowany przez Wasz zespół, osobne ścieżki dla dorosłych, dzieci i firm oraz strona w językach, w których czytają kursanci.",
  seo: {
    metaTitle: "Strona dla szkoły językowej z zapisami online | Bandziuk",
    metaDescription:
      "Strona szkoły językowej: podstrony kursów, zapisy i płatność online, test poziomujący, grafik, kursy dla firm, języki, widoczność w AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Test poziomu w 10 minut", "Grupy wieczorowe i weekendowe", "Zapis i płatność online", "Kursy dla firm"],
  heroVisual: "site",
  heroSite: {
    tone: "warm",
    brand: "Kestrel Języki",
    domain: "kestrel-jezyki.example",
    nav: ["Kursy", "Test", "Cennik"],
    navCta: "Zapisy",
    title: "Kursy angielskiego i niemieckiego w Warszawie",
    subline: "Grupy według poziomu, wieczorami i w weekendy. Zrób test i zobacz, która grupa do Ciebie pasuje.",
    phoneLine: "Ruszają zapisy na wiosnę",
    primary: "Test poziomu",
    secondary: "Kursy",
    banner: "Kursy dla firm",
    bannerNote: "Szkolenia dla zespołów, faktura co miesiąc",
    rows: ["Angielski B1 | wt. i czw. 18:30", "Niemiecki A2 | sob. 10:00"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona szkoły językowej z podstronami kursów, grafikiem i formularzem, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona szkoły językowej z zapisami i płatnością online, testem poziomującym, ścieżkami dla dorosłych, dzieci i firm oraz kilkoma językami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona szkoły językowej?",
      answer: "Strona szkoły językowej potrzebuje podstrony każdego kursu według języka, poziomu i formy, zapisów i płatności na stronie, testu poziomującego, który kieruje do właściwej grupy, grafiku i cen aktualizowanych przez zespół, osobnych ścieżek dla dorosłych, dzieci i firm oraz wersji w językach kursantów. Mniejsza strona kosztuje 3000–6000 zł, strona z zapisami, płatnością, testem i językami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "book", title: "Podstrona każdego kursu", text: "Język, poziom i forma — każdy do znalezienia osobno" },
        { _key: k("o"), iconName: "credit-card", title: "Zapisy i płatność", text: "Całość, zaliczka albo raty, opłacone na stronie" },
        { _key: k("o"), iconName: "list-checks", title: "Test poziomujący", text: "Kursant widzi swoją grupę, zanim napisze" },
        { _key: k("o"), iconName: "calendar", title: "Aktualny grafik", text: "Grupy, terminy i ceny edytuje Wasz zespół" },
        { _key: k("o"), iconName: "users", title: "Dorośli, dzieci, firmy", text: "Trzy grupy odbiorców i trzy zestawy pytań" },
        { _key: k("o"), iconName: "languages", title: "Języki kursantów", text: "Obcokrajowcy czytają stronę, zanim nauczą się polskiego" },
      ],
      prices: [
        { _key: k("r"), label: "Strona szkoły językowej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Zapisy, płatność, test, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: edukacja, kursy i płatności na stronie",
      subtitle:
        "Te strony radzą sobie z tym, z czym szkoła językowa: kursanci z kilku krajów, kursy sprzedawane online i treści, które zespół aktualizuje bez programisty. Strona agencji edukacyjnej mówi do studentów z dziesięciu krajów, a zespół publikuje sam; jej wynik Performance w PageSpeed wzrósł z 61 do 91. Strona kursu przyjmuje płatności Stripe i BLIK i wysyła unikalny link dostępu, ze sprzedażą powyżej 100 sztuk. Platforma inwestycyjna prowadzi nowych użytkowników przez kursy i quiz na start, a strona przechowalni opon zapisuje każde zgłoszenie przed wysłaniem powiadomień.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "full-multilingual-website-development-and-seo-for-student-services",
        "seo-case-study-education-agency",
        "e-commerce-landing-page-with-secured-video-access",
        "investment-platform-with-ai-guided-learning",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla szkoły językowej",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję struktury kursów, opis zapisów i płatności oraz stałą cenę.",
      contextLabel: "Nazwa szkoły lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jak dziś zapisują się kursanci?", options: ["Telefonicznie lub mailem", "Przez formularz, potem oddzwaniamy", "Osobiście w szkole", "Przez system rezerwacji"] },
        { _key: k("z"), question: "Na czym zależy Wam najbardziej?", options: ["Więcej zapisów w sezonie", "Płatność na stronie", "Klienci firmowi", "Kursanci z zagranicy"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony dla szkół językowych: kursy grupowe, lekcje indywidualne, kursy dla dzieci i młodzieży, szkolenia dla firm i szkoły uczące polskiego obcokrajowców. Sam planuję strukturę, projektuję i programuję stronę, podłączam zapisy i płatność, a potem oddaję panel, w którym Wasz zespół zmienia grupy, grafik i ceny, za cenę ustaloną przed startem prac."),

        h2("Strona internetowa dla szkoły językowej: strona, która musi zadziałać w sezonie zapisów"),
        p("Rok szkoły językowej jest nierówny. Większość decyzji zapada w kilka tygodni — koniec sierpnia, styczeń, początek semestru — i strona musi zrobić swoje właśnie wtedy. Osoba porównująca we wrześniu trzy szkoły wybiera tę, która pierwsza odpowiedziała na jej pytania: jaki kurs, na jakim poziomie, w jakie dni, za ile i jak się zapisać. Grafik w pliku do pobrania, poziomy opisane wewnętrznymi skrótami i „cena na zapytanie” oddają tę osobę szkole, która napisała to wszystko na stronie. Stronę planuję pod ten moment: co ktoś musi zobaczyć, żeby zapisać się dziś wieczorem, a nie „przemyśleć”."),

        h2("Podstrony kursów według języka, poziomu i formy"),
        p("Ludzie nie szukają „szkoły językowej”, tylko „kurs angielskiego B2 wieczorowy Warszawa”, „niemiecki dla początkujących online”, „przygotowanie do IELTS”. Jedna lista wszystkiego, co oferujecie, nie walczy o żadne z tych zapytań. Każdy kurs dostaje własną podstronę z językiem i poziomem, formą (grupa, indywidualnie, online, intensywny), dniami i godzinami, liczebnością grupy, podręcznikiem, ceną i datą startu. Poziomy są opisane zwykłymi słowami obok kodu CEFR, żeby kursant wiedział, co dla niego znaczy „B1”."),

        h2("Zapisy online i płatność za kurs na stronie szkoły"),
        p(
          "Gdy zapis to formularz, odpowiedź, a potem przelew, część chętnych gubi się między krokami. Zapis odbywa się na podstronie kursu: wybór grupy, dane, płatność całości, zaliczki albo pierwszej raty kartą, BLIK-iem lub przelewem i potwierdzenie z datą startu. Szkoła widzi wszystkie zapisy na jednej liście, a pełna grupa sama się zamyka. Na stronie kursu z portfolio płatność Stripe i BLIK z unikalnym linkiem dostępu po zakupie obsłużyła ponad 100 sprzedaży. Jeśli wolicie zapisy na rozmowę, ",
          link("strona z rezerwacją online", "/pl/strona-z-rezerwacja-online"),
          " pokazuje, jak to działa przy konsultacjach.",
        ),

        h2("Test poziomujący, który kieruje do właściwego kursu"),
        p("Bez możliwości samodzielnej oceny wybór kursu to zgadywanie, a niepewność w tym momencie odsyła ludzi do „zastanowię się”. Krótki test na stronie — gramatyka, słownictwo, czytanie — daje kursantowi poziom i od razu linkuje do pasujących grup. Odpowiedzi trafiają do szkoły razem ze zgłoszeniem, więc pierwsza rozmowa zaczyna się od poziomu, a nie od „jak dobrze mówi Pan po angielsku?”. Ten sam schemat prowadzi nowych użytkowników przez kursy na platformie inwestycyjnej z portfolio."),

        h2("Grafik i cennik, które aktualizuje zespół szkoły"),
        p("Grupy się otwierają i zapełniają, zmienia się lektor, w czerwcu dochodzi kurs intensywny. Wszystko to edytuje się w panelu bez programisty: grupy, dni i godziny, wolne miejsca, ceny i daty startu. Grafik na stronie powstaje z tych samych danych, więc nigdy nie jest plikiem, który ktoś zapomniał podmienić. Najważniejsze jest to w sezonie zapisów, gdy zmiany są codziennie, a strona nie może zostawać w tyle."),

        h2("Osobne ścieżki dla dorosłych, dzieci i klientów firmowych"),
        p("Rodzic zapisujący dziesięciolatka, dorosły wybierający kurs wieczorowy i kadrowa organizująca szkolenie dla zespołu pytają o różne rzeczy. Rodzice chcą wiedzieć o lektorach, liczebności grupy, bezpieczeństwie i tym, jak raportuje się postępy. Dorośli patrzą na grafik, poziom i cenę. Firmy pytają o faktury, zajęcia dopasowane do godzin pracy, formy grupowe, test dla pracowników i raporty postępów. Każda grupa ma własną ścieżkę ze strony głównej, z własnymi podstronami i formularzem, zamiast jednej strony próbującej odpowiedzieć wszystkim."),

        h2("Strona szkoły językowej w językach, w których czytają kursanci"),
        p(
          "Szkoła ucząca języka zwykle nie powinna przedstawiać się tylko w tym języku. Szkoła ucząca polskiego obcokrajowców potrzebuje wersji angielskiej, ukraińskiej albo innych, bo jej kursanci nie czytają jeszcze języka, którego przychodzą się uczyć. Szkoła z zagranicznymi lektorami albo kursantami spoza Polski często potrzebuje angielskiego obok polskiego. Każda wersja ma własne adresy i hreflang i jest pisana dla swoich czytelników, a nie tłumaczona słowo w słowo. Metodę opisuję na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Lokalne wyszukiwanie szkoły językowej: miasto, dzielnica i Mapy Google"),
        p(
          "Większość kursantów wybiera szkołę, do której dojedzie po pracy, więc lokalne wyszukiwanie decyduje o dużej części zapisów: profil firmy w Google, opinie, adres tekstem na stronie i podstrony każdej filii, jeśli macie kilka. Godziny otwarcia, najbliższa komunikacja i parking są napisane na stronie, a nie tylko pokazane na mapie. Podobnie działa lokalne pozycjonowanie innych szkół, opisane na stronie ",
          link("pozycjonowanie strony szkoły jazdy", "/pl/pozycjonowanie-strony-szkoly-jazdy"),
          ", a szkoły pracujące z dziećmi mają wiele pytań wspólnych z przedszkolami, opisanych na stronie ",
          link("strona internetowa dla przedszkola", "/pl/strona-internetowa-dla-przedszkola"),
          ".",
        ),

        h2("Strona szkoły językowej, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Ludzie pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „wieczorowy kurs angielskiego B1 w Warszawie” albo „gdzie uczyć się polskiego online z certyfikatem”. Asystent odpowiada z tego, co może przeczytać: kursy, poziomy, formy, grafik, ceny i lokalizacje napisane tekstem, z danymi strukturalnymi szkoły i każdego kursu. Grafik w PDF albo cena „na zapytanie” nie dają mu nic do zacytowania. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie szkoły przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla szkoły językowej"),
        li("Strona szkoły językowej z podstronami kursów, grafikiem i formularzem: 3000–6000 zł."),
        li("Strona szkoły językowej z zapisami i płatnością online, testem poziomującym, ścieżkami dla dorosłych, dzieci i firm oraz kilkoma językami: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Po starcie płacicie za hosting, domenę i prowizje operatora płatności, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona dla szkoły językowej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla szkoły językowej?", "3000–6000 zł za stronę z podstronami kursów, grafikiem i formularzem; od 8500 zł z zapisami i płatnością online, testem poziomującym, ścieżkami dla dorosłych, dzieci i firm oraz językami. Projekt jest w cenie. Opiszcie swoje kursy, a podam stałą cenę."],
          ["Czy kursanci mogą zapłacić za kurs na stronie?", "Tak. Płatność kartą, BLIK-iem lub przelewem przez Stripe albo polskiego operatora obsługuje całość, zaliczkę lub raty, zależnie od tego, jak sprzedajecie. Taką płatność wdrożyłem na stronie kursu, która obsłużyła ponad 100 sprzedaży."],
          ["Czy sami zmienimy grafik zajęć?", "Tak. Grupy, dni i godziny, wolne miejsca, opisy kursów i ceny edytuje Wasz zespół w panelu, co najbardziej liczy się w sezonie zapisów, gdy zmiany są codziennie."],
          ["Czy każdy kurs potrzebuje osobnej podstrony?", "Dla wszystkiego, co ma być widoczne w wyszukiwarce, tak. Ludzie szukają konkretnego języka na konkretnym poziomie w konkretnej formie, a jedna wspólna oferta nie wypozycjonuje się na wszystkie te zapytania."],
          ["Czy strona szkoły powinna mieć kilka języków?", "Niemal na pewno, jeśli uczycie polskiego obcokrajowców: ci kursanci nie czytają jeszcze języka, którego przychodzą się uczyć. Każda wersja potrzebuje własnych adresów i hreflang, żeby dało się ją znaleźć."],
          ["Jak strona ma obsłużyć klientów firmowych?", "Osobną ścieżką. Firmy pytają o faktury, zajęcia w godzinach pracy, formy grupowe i raporty postępów, czyli o rzeczy, którym nie ma miejsca na stronie pisanej dla kursantów indywidualnych."],
          ["Czy na stronie może być test poziomujący?", "Tak. Krótki test daje kursantowi poziom i linkuje do pasujących grup, a odpowiedzi trafiają do szkoły razem ze zgłoszeniem, więc przydział zaczyna się przed pierwszym telefonem."],
          ["Czy kursanci znajdą szkołę przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: kursy, poziomy, grafik, ceny i lokalizacje napisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać na Waszych podstronach, a nie to, co leży w PDF."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla szkoły językowej: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony, języki i poziomy, których uczycie, formy zajęć (grupy, indywidualnie, online, firmy), to, jak dziś wyglądają zapisy i płatności, oraz języki, w których czytają Wasi kursanci. Odpowiem propozycją struktury kursów, opisem zapisów i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
