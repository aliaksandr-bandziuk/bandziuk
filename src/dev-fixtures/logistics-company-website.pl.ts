// Landing page fixture: Strona dla firmy transportowej (PL), group
// «logistics-company». Rewrite of the existing old-template page on the
// landing template, same address. Same structure and facts as the EN fixture;
// old links kept: multilingual service, Felgilab case.
import { p, h2, li, link, k } from "./pt";

export const logisticsCompanyWebsitePl = {
  lang: "pl",
  group: "logistics-company",
  slug: "strona-dla-firmy-transportowej",
  title: "Tworzenie strony dla firmy transportowej",
  heading: "Tworzenie strony internetowej dla firmy transportowej i logistycznej",
  excerpt:
    "Tworzę strony dla firm transportowych i logistycznych: zapytanie o wycenę, które w jednym kroku zbiera trasę, ładunek, wagę i terminy, podstrona każdego rodzaju transportu, sprawdzanie statusu przesyłki dla klientów, licencje i ubezpieczenie na widoku, sekcja rekrutacji kierowców i wersje językowe dla rynków, na które jeździcie.",
  seo: {
    metaTitle: "Strona dla firmy transportowej z wyceną online | Bandziuk",
    metaDescription:
      "Strona firmy transportowej i logistycznej: formularz wyceny, rodzaje transportu, status przesyłki, licencje, praca dla kierowców, języki, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Wycena w jednym formularzu", "Chłodnie i ADR", "Status przesyłki", "Szukamy kierowców"],
  heroVisual: "site",
  heroSite: {
    tone: "navy",
    brand: "Northline Cargo",
    domain: "northline-cargo.example",
    nav: ["Usługi", "Śledzenie", "Kariera"],
    navCta: "Kontakt",
    title: "Transport drogowy z Polski do Niemiec i Beneluksu",
    subline: "Ładunki całopojazdowe i drobnicowe, chłodnie i ADR. Podaj trasę, ładunek i terminy, a cenę dostaniesz tego samego dnia.",
    phoneLine: "Wycena w jednym formularzu",
    primary: "Wycena",
    secondary: "Śledź",
    banner: "Szukamy kierowców",
    bannerNote: "Trasy, auta i wynagrodzenie bez ogólników",
    rows: ["Chłodnia | PL → DE", "Drobnica | PL → NL"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona firmy transportowej z podstronami usług, formularzem wyceny i licencjami, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona firmy logistycznej z podstronami rodzajów transportu, statusem przesyłki, rekrutacją kierowców i kilkoma językami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona firmy transportowej?",
      answer: "Strona firmy transportowej lub logistycznej potrzebuje zapytania o wycenę, które w jednym kroku zbiera trasę, ładunek, wagę, wymiary i terminy, podstrony każdego rodzaju transportu, sprawdzania statusu przesyłki dla stałych klientów, jasno podanych licencji, ubezpieczenia i floty, sekcji rekrutacji pisanej dla kierowców oraz wersji językowych dla obsługiwanych rynków. Mniejsza strona kosztuje 3000–6000 zł, strona z rodzajami transportu, statusem, rekrutacją i językami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "file-text", title: "Pełne zapytanie o wycenę", text: "Trasa, ładunek, waga i terminy w jednym kroku" },
        { _key: k("o"), iconName: "layers", title: "Podstrony rodzajów transportu", text: "Chłodnie, ADR, ponadgabaryty, drobnica" },
        { _key: k("o"), iconName: "search", title: "Status przesyłki", text: "Klient sprawdza bez telefonu do dyspozytora" },
        { _key: k("o"), iconName: "shield-check", title: "Licencje i ubezpieczenie", text: "OCP, zezwolenia i flota na widoku" },
        { _key: k("o"), iconName: "users", title: "Rekrutacja kierowców", text: "Trasy, auta, wynagrodzenie i zjazdy do domu" },
        { _key: k("o"), iconName: "languages", title: "Rynki i języki", text: "Każda wersja działa we własnym kraju" },
      ],
      prices: [
        { _key: k("r"), label: "Strona firmy transportowej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Rodzaje transportu, status, rekrutacja, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: formularze wyceny, sprawdzanie statusu i kilka języków",
      subtitle:
        "Te strony radzą sobie z tym, z czym strona firmy transportowej: zapytania, które muszą dotrzeć kompletne, klienci, którzy chcą znać status bez dzwonienia, i odbiorcy w kilku językach. Strona warszawskiej pracowni pozwala sprawdzić status zlecenia po numerze telefonu i działa w czterech językach, w tym po ukraińsku. Przed tą przebudową audyt starej strony tej samej pracowni podniósł wynik PageSpeed z około 40 do ponad 90, naprawił dzwonienie jednym dotknięciem na iPhone’ach i dodał około 10% ruchu organicznego. Platforma na Cyprze działa w pięciu językach, formularz przechowalni opon zapisuje każde zgłoszenie nawet bez JavaScriptu, a spam z formularzy na stronie nieruchomości spadł o 98% bez CAPTCHA.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "felgilab-wordpress-rebuild",
        "auto-repair-seo-and-ux-boost",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "tyre-storage-landing-page-with-editable-seo",
        "anti-spam-protection-for-website-forms",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla firmy transportowej",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję struktury, listę pól formularza wyceny i stałą cenę.",
      contextLabel: "Nazwa firmy lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jak dziś trafiają do Was zapytania o transport?", options: ["Telefonicznie", "Mailem", "Przez giełdy transportowe", "Przez formularz na stronie"] },
        { _key: k("z"), question: "Na czym zależy Wam najbardziej?", options: ["Więcej zapytań od nadawców", "Zatrudnianie kierowców", "Mniej telefonów o status", "Klienci z zagranicy"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony dla przewoźników, spedycji, firm kurierskich i przeprowadzkowych, magazynów i operatorów logistycznych. Sam planuję strukturę, projektuję i programuję stronę, buduję formularz wyceny wokół tego, czego potrzebują Wasi dyspozytorzy, i oddaję panel do usług, ofert pracy i aktualności, za cenę ustaloną przed startem prac."),

        h2("Strona internetowa dla firmy transportowej: osobne ścieżki dla nadawców i kierowców"),
        p("Strona firmy transportowej mówi do dwóch grup, które nie mają ze sobą nic wspólnego. Nadawcy — kierownik produkcji, dział zakupów, właściciel sklepu internetowego — chcą wiedzieć, czy obsługujecie ich trasę i ładunek, jak szybko odpowiadacie, jakie macie ubezpieczenie i skąd będą wiedzieć, gdzie jest towar. Kierowcy chcą znać trasy, auta, wynagrodzenie, system pracy i zjazdy do domu. Większość stron transportowych nie obsługuje żadnej z tych grup: zdjęcie floty, lista krajów i numer telefonu. Każda grupa dostaje własną ścieżkę ze strony głównej, z własnymi podstronami, językiem i wezwaniem do działania."),

        h2("Formularz wyceny transportu: trasa, ładunek, waga i terminy"),
        p("Formularz „imię, e-mail, wiadomość” daje zapytania, których dyspozytor nie wyceni bez trzech telefonów. Zapytanie o wycenę pyta o to, od czego naprawdę zależy cena: miejsca załadunku i rozładunku, terminy, rodzaj ładunku, wagę, wymiary albo liczbę palet, temperaturę lub klasę ADR i to, czy ładunek jest całopojazdowy, czy drobnicowy. Na telefonie to kilka krótkich kroków z paskiem postępu, a nie jedna długa strona. Każde zgłoszenie zapisuje się na serwerze przed wysłaniem powiadomień, więc nic nie ginie, gdy mail nie dojdzie, a spam jest filtrowany bez CAPTCHA. Przy usługach standardowych formularz może pokazać orientacyjną cenę; złożony transport wycenia człowiek."),

        h2("Podstrony rodzajów transportu: chłodnie, ADR, ponadgabaryty, drobnica"),
        p("Ktoś, kto szuka transportu chłodniczego, i ktoś, kto przewozi ponadgabarytową maszynę, to różni klienci z różnymi zapytaniami. Jedna podstrona „usługi” nie walczy o żadne z nich. Każdy rodzaj transportu dostaje własną podstronę ze sprzętem, trasami, typowymi ładunkami, potrzebnymi dokumentami i własnym przyciskiem wyceny, który od razu wypełnia rodzaj. Trasy z realnym popytem — Polska–Niemcy, Polska–Skandynawia — też mogą mieć swoje podstrony, bo to je wyszukiwarka pokazuje osobom szukającym przewoźnika na danym kierunku."),

        h2("Sprawdzanie statusu przesyłki dla stałych klientów"),
        p(
          "Duża część telefonów do dyspozytorni to jedno pytanie: gdzie jest mój towar. Sprawdzanie statusu na stronie — po numerze zlecenia, numerze telefonu albo innym identyfikatorze, którego już używacie — odpowiada na nie bez telefonu. Status może przychodzić z Waszego systemu TMS albo być aktualizowany przez dyspozytora w panelu. Sprawdzanie statusu zlecenia po numerze telefonu zbudowałem na ",
          link("stronie Felgilab", "/pl/portfolio/przebudowa-strony-felgilab-wordpress"),
          " z portfolio; u przewoźnika ten sam schemat działa z numerem przesyłki.",
        ),

        h2("Licencje, ubezpieczenie i flota na stronie firmy transportowej"),
        p("Oddanie ładunku to oddanie odpowiedzialności, a nadawcy sprawdzają przewoźnika, zanim to zrobią. Ubezpieczenie OCP przewoźnika, licencja na transport międzynarodowy, uprawnienia ADR, certyfikaty jakości i bezpieczeństwa oraz flota — liczba aut, typy, wiek, telematyka — należą na stronę jako tekst, a nie PDF za formularzem kontaktowym. Odpowiadają na pytania, które dział zakupów zadaje przed dodaniem nowego przewoźnika, i odróżniają Was od pośrednika z telefonem."),

        h2("Rekrutacja kierowców w językach, w których czytają kierowcy"),
        p(
          "Kierowcy porównują pracodawców po trasach, autach, systemie wynagrodzenia, rotacji i zjazdach do domu — i robią to na telefonie. Sekcja rekrutacji z tymi informacjami, podstrona każdej oferty z danymi JobPosting i aplikacja tak krótka, że da się ją wysłać z kabiny, przyciągają kierowców, których nie przyciągnie ogłoszenie na portalu. Wielu kierowców w Polsce czyta łatwiej po ukraińsku, rosyjsku lub białorusku niż po polsku, więc podstrony rekrutacji są w ich językach. Jak buduje się strony rekrutacyjne, opisuję na stronie ",
          link("strona dla agencji rekrutacyjnej", "/pl/strona-dla-agencji-rekrutacyjnej"),
          ".",
        ),

        h2("Trasy międzynarodowe: wersje językowe dla każdego rynku"),
        p(
          "Nadawca w Niemczech szuka po niemiecku, w Holandii po niderlandzku albo angielsku. Wersje językowe z poprawną strukturą techniczną — własne adresy, hreflang, lokalne dane kontaktowe i trasy ważne na danym rynku — sprawiają, że strona jest tam do znalezienia, zamiast jednej przetłumaczonej podstrony konkurującej sama ze sobą. Metodę opisuję na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Strona firmy logistycznej, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Kupcy pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „przewoźnika z chłodnią z Polski do Holandii” albo „transport ADR w okolicach Łodzi”. Asystent odpowiada z tego, co może przeczytać: rodzaje transportu, trasy, sprzęt, ubezpieczenie i certyfikaty napisane tekstem, z danymi strukturalnymi firmy, usług i ofert pracy. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie firmy przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla firmy transportowej"),
        li("Strona firmy transportowej z podstronami usług, formularzem wyceny, licencjami i flotą: 3000–6000 zł."),
        li("Strona firmy logistycznej z podstronami rodzajów transportu i tras, statusem przesyłki, rekrutacją kierowców i kilkoma językami: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Na cenę wpływają przede wszystkim złożoność formularza wyceny, połączenie statusu z Waszym systemem i liczba języków. Po starcie płacicie za hosting i domenę, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona dla firmy transportowej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla firmy transportowej?", "3000–6000 zł za stronę z podstronami usług, formularzem wyceny, licencjami i flotą; od 8500 zł z podstronami rodzajów transportu, statusem przesyłki, rekrutacją kierowców i językami. Projekt jest w cenie. Opiszcie swoje usługi, a podam stałą cenę."],
          ["Czy klienci mogą sprawdzić, gdzie jest ich ładunek?", "Tak. Sprawdzanie statusu po numerze zlecenia, numerze telefonu albo innym identyfikatorze, którego już używacie, pozwala klientom sprawdzić bez dzwonienia. Status przychodzi z Waszego systemu albo aktualizuje go dyspozytor w panelu."],
          ["Czy strona może wyliczać cenę transportu?", "Przy usługach standardowych często tak: trasa, waga i rodzaj ładunku dają orientacyjną kwotę. Złożonego transportu zwykle nie wyceni formularz — powinien go wycenić człowiek na podstawie kompletnego zapytania."],
          ["Czy każdy rodzaj transportu powinien mieć własną podstronę?", "Tak, bo to osobne zapytania osobnych klientów. Ktoś, kto szuka chłodni, i ktoś, kto przewozi ponadgabaryt, nie mają nic wspólnego, a jedna podstrona usług nie pozycjonuje się na żadne z tych zapytań."],
          ["Czy możemy rekrutować kierowców przez stronę?", "Tak, i warto zrobić z tego prawdziwą sekcję, a nie link w stopce. Kierowcy porównują pracodawców po trasach, autach, wynagrodzeniu i zjazdach do domu i aplikują tam, gdzie te informacje są napisane."],
          ["Czy znajdą nas klienci na trasach międzynarodowych?", "Umożliwiają to wersje językowe z poprawną strukturą techniczną: każda działa na własnym rynku, z własnymi adresami i hreflang, zamiast konkurować z pozostałymi."],
          ["Czy strona połączy się z naszym systemem TMS?", "W większości przypadków tak, przez API systemu albo eksport, więc statusy przesyłek lub oferty pracy pojawiają się na stronie bez wpisywania ich dwa razy."],
          ["Czy nadawcy znajdą nas przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: rodzaje transportu, trasy, sprzęt, ubezpieczenie i certyfikaty napisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać na Waszych podstronach."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla firmy transportowej: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony, rodzaje transportu i trasy, które obsługujecie, to, czego dyspozytor potrzebuje do wyceny, jak dziś klienci pytają o status przesyłki, czy szukacie kierowców oraz jakie rynki i języki są ważne. Odpowiem propozycją struktury, listą pól formularza wyceny i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
