// Landing page fixture: Tworzenie strony dla firmy sprzątającej (PL), group
// «cleaning-company». Rewrite of the existing old-template page on the
// landing template, same address /pl/strona-dla-firmy-sprzatajacej.
// Phrases: strona dla firmy sprzątającej, strona internetowa firmy
// sprzątającej, kalkulator sprzątania (H1, title, H2, FAQ); carpet cleaning
// H2 kept («strona internetowa dla firmy prania dywanów»).
// Kept from the old page: calculator, homes vs firms, trust, photo quotes,
// regular cleaning, areas; all 6 old FAQ questions; every internal link.
// Portfolio facts as in the EN fixture.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const cleaningCompanyWebsitePl = {
  lang: "pl",
  group: "cleaning-company",
  slug: "strona-dla-firmy-sprzatajacej",
  title: "Tworzenie strony dla firmy sprzątającej",
  heading: "Tworzenie strony internetowej dla firmy sprzątającej",
  excerpt:
    "Tworzę strony dla firm sprzątających: kalkulator, który pokazuje cenę, zanim ktokolwiek zadzwoni, osobne ścieżki dla mieszkań i firm, wycena ze zdjęć przy sprzątaniu po remoncie, jasne odpowiedzi o kluczach i ubezpieczeniu, stałe sprzątanie zamawiane online i podstrona dla każdej dzielnicy, którą obsługujecie.",
  seo: {
    metaTitle: "Strona dla firmy sprzątającej z kalkulatorem | Bandziuk",
    metaDescription:
      "Strona firmy sprzątającej: kalkulator ceny, mieszkania i biura, wycena ze zdjęć, sprawdzony i ubezpieczony personel, stałe sprzątanie, Mapy i AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Cena od razu", "Mieszkania · Biura", "Wycena ze zdjęć", "Sprzątanie co tydzień"],
  heroVisual: "site",
  heroSite: {
    tone: "teal",
    brand: "Lśniąco",
    domain: "lsniaco.example",
    nav: ["Mieszkania", "Biura", "Cennik"],
    navCta: "Sprawdź cenę",
    title: "Sprzątanie mieszkań i biur w Krakowie",
    subline: "Cena w minutę. Sprawdzone, ubezpieczone osoby, które przychodzą co tydzień.",
    phoneLine: "Wolne terminy w tym tygodniu",
    primary: "Sprawdź cenę",
    secondary: "WhatsApp",
    banner: "Sprzątanie po remoncie",
    bannerNote: "Wyślij zdjęcia, dostaniesz dokładną wycenę",
    rows: ["Sprzątanie stałe | co tydzień", "Gruntowne | jednorazowo"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona firmy sprzątającej z usługami, cennikiem, obszarem działania i formularzem wyceny, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona firmy sprzątającej z kalkulatorem ceny, wyceną ze zdjęć, stałym sprzątaniem online i osobnymi sekcjami dla mieszkań i firm, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona firmy sprzątającej?",
      answer: "Strona firmy sprzątającej potrzebuje kalkulatora, który od razu pokazuje cenę, osobnych ścieżek dla mieszkań i firm, wyceny ze zdjęć przy trudniejszych zleceniach, jasnych odpowiedzi o sprawdzonym i ubezpieczonym personelu i kluczach, stałego sprzątania zamawianego online oraz podstrony dla każdej dzielnicy z danymi dla Map Google. Mniejsza strona kosztuje 3000–6000 zł, strona z kalkulatorem, wyceną ze zdjęć, stałym sprzątaniem i dwiema sekcjami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "target", title: "Kalkulator ceny", text: "Metraż, pokoje, częstotliwość i rodzaj prac — cena od razu" },
        { _key: k("o"), iconName: "users", title: "Mieszkania i firmy osobno", text: "Dwie ścieżki, dwa zestawy pytań i odpowiedzi" },
        { _key: k("o"), iconName: "camera", title: "Wycena ze zdjęć", text: "Sprzątanie po remoncie bez oględzin na miejscu" },
        { _key: k("o"), iconName: "shield-check", title: "Zaufanie wprost", text: "Sprawdzeni, ubezpieczeni ludzie, klucze i szkody na piśmie" },
        { _key: k("o"), iconName: "refresh-cw", title: "Stałe sprzątanie online", text: "Co tydzień albo co dwa tygodnie, z płatnością" },
        { _key: k("o"), iconName: "map-pin", title: "Podstrona każdej dzielnicy", text: "Dane zgodne z wizytówką Google" },
      ],
      prices: [
        { _key: k("r"), label: "Strona firmy sprzątającej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Kalkulator, zdjęcia, stałe sprzątanie, dwie sekcje", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony lokalnych firm usługowych, które przyjmują zlecenia przez stronę",
      subtitle:
        "Te strony robią to, co strona firmy sprzątającej: podają cenę albo wycenę bez telefonu i przyjmują zlecenie na telefonie. Warszawska pracownia felg dostaje większość zapytań ze zdjęciami przez formularz, który zwraca cenę i termin, i ten formularz zrobił dla liczby zapytań więcej niż cokolwiek innego na stronie. Platforma edukacji inwestycyjnej ma kalkulator, który z kilku danych robi konkretną liczbę. Stronę przechowalni opon pod sezonowe reklamy właściciel edytuje sam, a każde zgłoszenie zapisuje się przed wysłaniem powiadomień. Landi Room przyjmuje płatności kartą i BLIK-iem, a strona nieruchomości pozbyła się spamu z formularzy bez CAPTCHA.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "felgilab-wordpress-rebuild",
        "investment-platform-with-ai-guided-learning",
        "tyre-storage-landing-page-with-editable-seo",
        "e-commerce-landing-page-with-secured-video-access",
        "anti-spam-protection-for-website-forms",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony dla firmy sprzątającej",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję podstron, opis tego, jak zadziała kalkulator dla Waszych usług, i stałą cenę.",
      contextLabel: "Nazwa firmy lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Kim są Wasi klienci?", options: ["Mieszkania i domy", "Biura i firmy", "Jedni i drudzy", "Mieszkania na wynajem krótkoterminowy"] },
        { _key: k("z"), question: "Co strona ma robić najpierw?", options: ["Pokazywać cenę od razu", "Wyceniać duże zlecenia ze zdjęć", "Zapisywać na stałe sprzątanie", "Zdobywać umowy z firmami"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony internetowe dla firm sprzątających: sam projektuję i programuję stronę, buduję kalkulator ceny i rezerwacje i oddaję panel, z którego korzysta biuro, za cenę ustaloną przed startem prac. Ktoś, kto szuka firmy sprzątającej, przychodzi z dwoma pytaniami — ile to będzie kosztować i czy mogę wpuścić tych ludzi do domu — a prawie każda strona w branży na pierwsze odpowiada „skontaktuj się z nami”, a na drugie wcale."),

        h2("Strona dla firmy sprzątającej: decydują cena i zaufanie, a większość stron nie odpowiada na żadne"),
        p("Brak ceny dziwi najbardziej, bo sprzątanie naprawdę da się policzyć. Metraż, liczba pokoi i łazienek, częstotliwość, sprzątanie stałe czy gruntowne, okna, piekarnik, balkon — kilka danych daje rzetelnie wyliczoną kwotę. Kalkulator, który pokazuje liczbę od razu, zamienia osobę, która tylko porównywała, w zamówienie, bo zwykle wygrywa pierwsza firma, która odpowie na to pytanie. Zaufanie to drugie pytanie i to, które konkurencja zostawia bez odpowiedzi: prosicie o dostęp do czyjegoś domu albo biura, często z kluczami i bez nikogo na miejscu."),

        h2("Kalkulator ceny sprzątania na stronie firmy"),
        p("Kalkulator jest zbudowany wokół tego, jak naprawdę liczycie:"),
        li("rodzaj sprzątania: stałe, gruntowne, po najmie, po remoncie, biuro"),
        li("wielkość: metraż albo pokoje i łazienki, zależnie od tego, czego używa zespół"),
        li("częstotliwość, z rabatem za wizyty co tydzień albo co dwa tygodnie pokazanym obok ceny jednorazowej"),
        li("dodatki: okna, piekarnik, lodówka, prasowanie, balkon"),
        p("Ceny i zasady są w panelu, więc zmiana stawek to jedna edycja. Wynik prowadzi prosto do wyboru terminu albo wysłania zapytania z już wypełnionymi opcjami."),

        h2("Osobne podstrony: sprzątanie mieszkań i sprzątanie biur"),
        p("Osoba, która zamawia sprzątanie mieszkania, i administrator, który podpisuje umowę na sprzątanie biura, to różni klienci. Gospodarstwo domowe decyduje o cenie i wygodzie w jedno popołudnie; firma podpisuje umowę, potrzebuje faktury VAT, referencji, zastępstwa, gdy ktoś choruje, i stałego zespołu, i decyduje tygodniami. Każdy dostaje własne podstrony, własne pytania i własny formularz: kalkulator dla mieszkań, prośbę o oględziny i ofertę dla biur. Jedna podstrona dla obu nie przekonuje nikogo."),

        h2("Wycena ze zdjęć przy sprzątaniu po remoncie i gruntownym"),
        p("Sprzątania po remoncie i mocno zabrudzonych pomieszczeń nie da się wycenić z opisu, a zwykłą odpowiedzią są oględziny, które kosztują czas obu stron. Gdy klient dołącza zdjęcia do zapytania, dostaje dokładną wycenę bez wychodzenia z biura. Dokładnie taki formularz zbudowałem dla warszawskiej pracowni felg: klienci wysyłają zdjęcia i dostają cenę i termin, a ten jeden formularz zrobił dla liczby zapytań więcej niż cokolwiek innego na stronie."),

        h2("Sprawdzony i ubezpieczony personel: zaufanie na stronie firmy sprzątającej"),
        p("Kim są Wasi ludzie, jak ich sprawdzacie, czy firma ma ubezpieczenie OC, jak przekazujecie i przechowujecie klucze i co się dzieje, gdy coś się zniszczy — te odpowiedzi to najmocniejszy wyróżnik, jaki macie, właśnie dlatego, że konkurencja ich nie daje. Strona podaje je wprost na osobnej podstronie i przy każdym przycisku zamówienia: prawdziwe zdjęcia zespołu, jeśli ludzie się zgadzają, krótki opis rekrutacji, ubezpieczenie, zasady dotyczące kluczy i procedurę przy szkodzie, na piśmie."),

        h2("Stałe sprzątanie zamawiane online"),
        p(
          "Biznes jest w stałym sprzątaniu; zlecenia jednorazowe to wejście. Strona sprawia, że zapis na sprzątanie co tydzień albo co dwa tygodnie jest tak samo prosty jak jednorazowe zamówienie: wybór dnia, częstotliwości i okna godzinowego, płatność kartą albo BLIK-iem, przypomnienia i przesunięcie wizyty jednym kliknięciem. Płatność może być za wizytę albo miesięcznie. Ogólnie o zapisach piszę na stronie ",
          link("strona z rezerwacją online", "/pl/strona-z-rezerwacja-online"),
          ".",
        ),

        h2("Strona internetowa dla firmy prania dywanów: cena za pokój i rozmiar dywanu, zdjęcia i rezerwacja"),
        p(
          "Firmy prania dywanów i tapicerki potrzebują tych samych dwóch odpowiedzi, tylko z własnymi danymi: liczba pokoi, rozmiar dywanu, rodzaj tkaniny, plamy, na przykład po zwierzętach. Dobra strona pokazuje cenę za pokój albo za metr kwadratowy, przyjmuje zdjęcie plamy razem z zapytaniem i rezerwuje termin. Widoczność w Google dla takich firm opisuję na stronie ",
          link("pozycjonowanie strony firmy prania dywanów", "/pl/pozycjonowanie-strony-firmy-prania-dywanow"),
          ", a mycie elewacji i kostki na stronie ",
          link("strona dla firmy mycia ciśnieniowego", "/pl/strona-internetowa-dla-firmy-mycia-cisnieniowego"),
          ".",
        ),

        h2("Firma sprzątająca w Mapach Google: podstrona każdej dzielnicy"),
        p(
          "Sprzątanie kupuje się po dzielnicach i osiedlach. Strona dostaje podstronę dla każdej okolicy, którą naprawdę obsługujecie, z czymś konkretnym o niej — zabudowa, parkowanie, czas dojazdu — oraz dane strukturalne LocalBusiness z obszarem działania, zgodne z wizytówką Google. Stała praca nad pozycją w mapach i opiniami jest opisana na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ", a dla firm z Warszawy na stronie ",
          link("pozycjonowanie strony firmy sprzątającej w Warszawie", "/pl/oferty/pozycjonowanie-strony-firmy-sprzatajacej-warszawa"),
          ".",
        ),

        h2("Strona firmy sprzątającej, którą czytają ChatGPT, Perplexity i Gemini"),
        p(
          "Ludzie pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „ubezpieczoną firmę sprzątającą w pobliżu, która sprząta po najmie” czy „firmę sprzątającą biura wieczorem”. Asystent odpowiada z tego, co może przeczytać. Dlatego usługi, ceny, dzielnice, ubezpieczenie i sposób sprawdzania personelu trafiają do HTML jako tekst, a nie tylko do skryptu kalkulatora, z danymi strukturalnymi, które je nazywają. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie firmy przez asystentów generatywnych to GEO. Utrzymanie się w tych odpowiedziach opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Kreator stron czy strona firmy sprzątającej na zamówienie"),
        p(
          "Szablon z kreatora postawi firmę sprzątającą w sieci w jeden dzień i dla jednoosobowej działalności to rozsądny start. Ograniczenia widać przy prawdziwym kalkulatorze, przesyłaniu zdjęć, stałych rezerwacjach, dwóch ścieżkach klientów i podstronach dzielnic. Strona na zamówienie powstaje na WordPressie albo Next.js wokół tego, jak liczycie i przyjmujecie zlecenia, a domena, kod i lista klientów zostają u Was. Więcej w tekście ",
          link("kreator stron czy strona na zamówienie", "/pl/blog/kreator-stron-czy-strona-na-zamowienie"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla firmy sprzątającej"),
        li("Strona firmy sprzątającej z usługami, cennikiem, obszarem działania i formularzem wyceny: 3000–6000 zł."),
        li("Strona z kalkulatorem ceny, wyceną ze zdjęć, stałym sprzątaniem online i osobnymi sekcjami dla mieszkań i firm: od 8500 zł."),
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
      title: "Strona dla firmy sprzątającej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla firmy sprzątającej?", "3000–6000 zł za stronę z usługami, cennikiem, obszarem działania i formularzem wyceny; od 8500 zł z kalkulatorem ceny, wyceną ze zdjęć, stałym sprzątaniem i osobnymi sekcjami dla mieszkań i firm. Projekt jest w cenie. Opiszcie firmę, a podam stałą cenę."],
          ["Czy strona może liczyć cenę automatycznie?", "Tak, i w tej branży to najcenniejsza funkcja. Metraż, pokoje, częstotliwość i rodzaj usługi dają wycenę od razu, przed jakimkolwiek kontaktem. Ceny i zasady zmienia się w panelu."],
          ["A zlecenia, których nie da się wycenić z formularza?", "Większość z nich rozwiązują zdjęcia. Przy sprzątaniu po remoncie albo mocnym zabrudzeniu klient dołącza zdjęcia do zapytania, a Wy wyceniacie bez oględzin. Taki formularz zbudowałem dla warszawskiej pracowni i przyniósł więcej zapytań niż jakakolwiek inna zmiana."],
          ["Czy klienci prywatni i firmowi powinni mieć osobne sekcje?", "Tak, jeśli obsługujecie jednych i drugich. Gospodarstwo domowe decyduje o cenie i wygodzie w jeden dzień, firma o umowie, fakturze i referencjach przez tygodnie. Jedna podstrona dla obu nie przekonuje nikogo."],
          ["Czy klienci mogą ustawić stałe sprzątanie przez stronę?", "Tak. Sprzątanie co tydzień albo co dwa tygodnie ustawia się online, z płatnością za wizytę albo miesięczną, przypomnieniem przed każdą wizytą i możliwością przesunięcia jednym kliknięciem."],
          ["Czy pojawimy się w wynikach dla naszej okolicy?", "Strona to wspiera: dane strukturalne LocalBusiness, poprawny obszar działania i podstrona każdej dzielnicy. Pozycja w mapach zależy też od wizytówki Google i opinii."],
          ["Jak pisać na stronie o kluczach i ubezpieczeniu?", "Wszystko, wprost: jak sprawdzacie ludzi, jakie macie ubezpieczenie, jak przekazujecie i przechowujecie klucze i co się dzieje przy szkodzie. Konkurencja zwykle milczy, więc właśnie tu się wyróżniacie."],
          ["Czy klienci znajdą nas przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: usługi, ceny, dzielnice i ubezpieczenie zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać, więc ceny ukryte tylko w kalkulatorze są dla nich niewidoczne."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla firmy sprzątającej: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony albo wizytówki Google, listę usług i sposób ich wyceny, dzielnice, które obsługujecie, informację, czy pracujecie dla mieszkań, firm czy obu, i opis tego, jak klienci zamawiają dziś. Odpowiem propozycją podstron, opisem działania kalkulatora i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
