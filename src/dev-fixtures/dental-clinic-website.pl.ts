// Landing page fixture: Strona dla gabinetu stomatologicznego (PL), group
// «dental-clinic-website». Rewrite of the existing old-template page on the
// landing template, same address /pl/strona-dla-gabinetu-stomatologicznego.
// Semantic core: the PL demand is small (research/pseo/page-core/
// dental-medical.csv: strona www dla lekarza 50, strona internetowa dla lekarza
// 40 — those belong to /pl/strona-internetowa-dla-lekarza, linked once). The
// page keeps its own phrase «strona dla gabinetu stomatologicznego» (H1, title,
// several H2, FAQ); intent check: its SERP is dental marketing agencies and
// clinic sites → owners comparing what a clinic site should do.
// PL angles: NFZ and private visits, ZnanyLekarz next to own booking, RODO in
// forms, information instead of advertising (rules for dentists), raty.
// There is no PL design sibling, so the calm look gets one short H2 here.
// Kept from the old page: two patients, booking with care for patient data,
// a page per treatment, trust, local markup, rules and consent, languages;
// all 7 old FAQ questions.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const dentalClinicWebsitePl = {
  lang: "pl",
  group: "dental-clinic-website",
  slug: "strona-dla-gabinetu-stomatologicznego",
  title: "Tworzenie strony dla gabinetu stomatologicznego",
  heading: "Tworzenie strony internetowej dla gabinetu stomatologicznego",
  excerpt:
    "Tworzę strony dla gabinetów i klinik stomatologicznych: rejestracja online dopasowana do pracy recepcji, osobna podstrona dla każdego zabiegu, profile lekarzy, cennik z informacją o NFZ i ratach, dane do Map Google i fakty, które ChatGPT i Google mogą zacytować.",
  seo: {
    metaTitle: "Strona dla gabinetu stomatologicznego od 3000 zł | Bandziuk",
    metaDescription:
      "Strona gabinetu stomatologicznego: rejestracja online, podstrona każdego zabiegu, lekarze, cennik, Mapy Google i odpowiedzi AI. Projekt w cenie.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Przyjmujemy nowych pacjentów", "Rejestracja online", "Implanty · Higienizacja", "Zadzwoń"],
  heroVisual: "site",
  heroSite: {
    tone: "teal",
    brand: "Stomatologia Klon",
    domain: "stomatologia-klon.example",
    nav: ["Zabiegi", "Lekarze", "Cennik"],
    navCta: "Umów wizytę",
    title: "Stomatologia rodzinna i implanty na Jeżycach",
    subline: "Przyjmujemy nowych pacjentów. Wizyty bólowe tego samego dnia.",
    phoneLine: "Dziś otwarte 8:00–19:00",
    primary: "Umów się online",
    secondary: "Zadzwoń do gabinetu",
    banner: "Boli ząb?",
    bannerNote: "Zadzwoń rano, zostawiamy terminy dla pacjentów z bólem",
    rows: ["Higienizacja | w tym tygodniu", "Konsultacja implantologiczna | w przyszłym tygodniu"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona gabinetu stomatologicznego z zabiegami, lekarzami, godzinami i prośbą o wizytę, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona kliniki stomatologicznej z integracją rejestracji, podstroną każdego zabiegu, kilkoma językami lub placówkami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona gabinetu stomatologicznego?",
      answer: "Strona gabinetu stomatologicznego potrzebuje rejestracji online dopasowanej do recepcji, osobnej podstrony dla każdego zabiegu, profili lekarzy, cennika z informacją o NFZ i ratach, adresu, godzin i mapy z danymi dla Google oraz faktów zapisanych tekstem dla asystentów AI. Mniejsza strona kosztuje 3000–6000 zł, strona z integracją rejestracji, podstronami zabiegów i językami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "calendar-check", title: "Rejestracja online", text: "Wasz system, kalendarz albo krótki formularz prośby o wizytę" },
        { _key: k("o"), iconName: "file-text", title: "Podstrona każdego zabiegu", text: "Implanty, ortodoncja, higienizacja, wizyty bólowe" },
        { _key: k("o"), iconName: "users", title: "Lekarze i pierwsza wizyta", text: "Kwalifikacje, języki, sprzęt, przebieg pierwszej wizyty" },
        { _key: k("o"), iconName: "credit-card", title: "Cennik, NFZ i raty", text: "Widełki cen, co na NFZ, co prywatnie, jak działają raty" },
        { _key: k("o"), iconName: "map-pin", title: "Adres, godziny i dane dla Map", text: "Dane strukturalne zgodne z wizytówką Google" },
        { _key: k("o"), iconName: "sparkles", title: "Fakty, które AI może zacytować", text: "Zabiegi, godziny i języki zapisane tekstem" },
      ],
      prices: [
        { _key: k("r"), label: "Strona gabinetu stomatologicznego", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Rejestracja, podstrony zabiegów, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony firm usługowych zbudowane wokół rezerwacji i zapytania",
      subtitle:
        "Te strony robią to, czego potrzebuje gabinet: pacjent najpierw wybiera człowieka, a dopiero potem cenę, każda usługa ma swoją podstronę, a wysłanie prośby jest proste. Psychoterapeuta z Mediolanu ma dwujęzyczną stronę na Next.js i Sanity, na której zachowałem wszystkie 468 wpisów, a jej nowe podstrony pojawiają się w odpowiedziach ChatGPT. Warszawska pracownia felg ma stronę na WordPressie z 68 podstronami usług, formularzem wyceny ze zdjęciem i wynikiem PageSpeed 92 na telefonie. Firma remontowa ma stronę premium zbudowaną na systemie projektowym, agencja edukacyjna wielojęzyczną stronę, którą zespół edytuje sam, a przechowalnia opon stronę w trzech językach, której teksty właściciel zmienia samodzielnie.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "psychotherapist-website-milan",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla gabinetu stomatologicznego",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję podstron, krótki opis tego, jak rejestracja zadziała z Waszą recepcją, oraz stałą cenę.",
      contextLabel: "Nazwa gabinetu lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co macie teraz?", options: ["Jeszcze nie mamy strony", "Stronę z kreatora lub szablonu", "Starszą stronę na WordPressie", "Otwieramy drugą placówkę"] },
        { _key: k("z"), question: "Co strona ma robić najpierw?", options: ["Przyjmować rejestracje online", "Przyciągać pacjentów na implanty lub ortodoncję", "Pokazywać lekarzy, cennik i raty", "Obsługiwać pacjentów w kilku językach"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony internetowe dla gabinetów i klinik stomatologicznych: sam planuję strukturę, projektuję i programuję stronę, podłączam rejestrację i oddaję panel, z którego korzysta recepcja, za cenę ustaloną przed startem prac. Pacjent otwiera stronę gabinetu, żeby sprawdzić kilka rzeczy: czy przyjmą go szybko, kto będzie go leczył, ile to kosztuje i jak się zapisać. Strona działa, kiedy te odpowiedzi są na miejscu, a zapis zajmuje minutę."),

        h2("Strona dla gabinetu stomatologicznego: dwóch różnych pacjentów"),
        p("Wybór dentysty to decyzja podejmowana pod dwiema różnymi presjami. Pacjent z bólem zęba chce wizyty dziś. Pacjent, który myśli o implantach lub aparacie, czyta tygodniami, zanim zadzwoni. Ta sama strona musi obsłużyć obu, i to wyznacza jej układ:"),
        li("dla pacjenta w pilnej sytuacji: telefon, dzisiejsze godziny, adres i przycisk zapisu na każdej podstronie oraz jasna informacja o wizytach bólowych, na stronie, która ładuje się w sekundę na telefonie"),
        li("dla pacjenta, który się zastanawia: szczegóły — kto wykonuje zabieg i z jakim przygotowaniem, jak przebiegają wizyty, ile to trwa, ile kosztuje i jak można zapłacić"),
        li("dla obu: strach przed leczeniem. Strona, która wyjaśnia, co się wydarzy, traci mniej niezdecydowanych pacjentów, często tych, którzy potrzebują najwięcej leczenia"),

        h2("Rejestracja online na stronie gabinetu: system, kalendarz albo formularz"),
        p("Rejestracja musi pasować do tego, jak naprawdę pracuje recepcja, inaczej przybywa telefonów zamiast ich ubywać. Są trzy sposoby:"),
        li("rejestracja online z programu do prowadzenia gabinetu, osadzona na stronie, żeby pacjent widział prawdziwe wolne terminy"),
        li("kalendarz z rodzajami wizyt — przegląd, higienizacja, konsultacja, wizyta bólowa — każda z własną długością"),
        li("krótki formularz prośby o wizytę albo link do komunikatora, jeśli recepcja woli oddzwonić i ustalić termin"),
        p(
          "Jeśli korzystacie z ZnanyLekarz, profil zostaje: przynosi pacjentów, którzy Was jeszcze nie znają. Własna rejestracja na stronie obsługuje tych, którzy już Was wybrali. Formularz pyta tylko o to, czego potrzebuje recepcja: imię, telefon, powód wizyty z krótkiej listy i dogodny termin. Nie zbiera historii choroby, a zgody i klauzula RODO są napisane prostym językiem. Ogólnie o rezerwacjach piszę na stronie ",
          link("strona z rezerwacją online", "/pl/strona-z-rezerwacja-online"),
          ".",
        ),

        h2("Podstrony zabiegów na stronie gabinetu: implanty, ortodoncja, higienizacja, ból"),
        p("Jedna podstrona „Usługi” nie zostanie znaleziona jednocześnie na implanty, ortodoncję, wybielanie i higienizację, i nie odpowie na pytania stojące za żadnym z nich. Każdy zabieg to osobne wyszukiwanie innego pacjenta, więc każdy dostaje własną podstronę:"),
        li("czym jest zabieg i dla kogo jest, prostymi słowami"),
        li("ile wizyt trwa leczenie, co dzieje się na każdej i jak wygląda gojenie"),
        li("który lekarz go wykonuje i z jakim przygotowaniem"),
        li("widełki ceny albo cena „od”, informacja, czy zabieg jest na NFZ, i dostępne raty"),
        li("pytania, które pacjenci zadają na fotelu, z odpowiedziami, i przycisk zapisu na ten zabieg"),
        p("Taka struktura sprawia też, że gabinet jest czytelny dla wyszukiwarek i asystentów AI: podstrona o implantach, która odpowiada na pytania o implanty, to podstrona, którą mogą pokazać."),

        h2("Profile lekarzy, sprzęt i pierwsza wizyta na stronie kliniki stomatologicznej"),
        p("Pacjent wybiera człowieka, zanim wybierze cenę. Każdy lekarz ma profil z kwalifikacjami, specjalizacjami, językami i prawdziwym zdjęciem. Obok są rzeczy, które odpowiadają na niewypowiedziane obawy:"),
        li("sprzęt i technologie, których naprawdę używacie, opisane tym, co zmieniają dla pacjenta"),
        li("przebieg pierwszej wizyty krok po kroku"),
        li("jak gabinet pracuje z pacjentami, którzy się boją, i z dziećmi, jeśli je przyjmujecie"),
        li("standardy higieny i sterylizacji, krótko i rzeczowo"),

        h2("Cennik, NFZ i raty na stronie gabinetu stomatologicznego"),
        p("Brak ceny sprawia, że pacjent dzwoni do gabinetu, który ją pokazuje. Dokładna cena przed badaniem często nie jest możliwa, ale widełki i ceny „od” już tak. Na stronie każdy zabieg ma swoje widełki, jest jasno napisane, co robicie w ramach NFZ, a co prywatnie, a raty są opisane w dwóch zdaniach z warunkami. Cennik jest w panelu, więc zmiana to jedna edycja, a nie zadanie dla programisty."),

        h2("Spokojny wygląd strony stomatologicznej dla pacjentów, którzy się boją"),
        p("Strona gabinetu nie musi wyglądać klinicznie. Jasne, ciepłe kolory, prawdziwe zdjęcia zespołu i gabinetów zamiast zdjęć z banku, proste słowa w nagłówkach i nic, co na pierwszym ekranie przypomina wiertło. Zdjęcia „przed i po” pojawiają się tylko tam, gdzie macie udokumentowaną zgodę pacjenta, i nigdy na pierwszym ekranie."),

        h2("Gabinet stomatologiczny w Mapach Google: adres, godziny i dane strukturalne"),
        p("Większość pacjentów zaczyna od wyszukania dentysty w pobliżu, a wielu decyduje z mapy. Strona wspiera to przez:"),
        li("dane strukturalne Dentist z nazwą gabinetu, adresem, telefonem i godzinami, zgodne słowo w słowo z wizytówką Google"),
        li("osobną podstronę każdej placówki, jeśli macie kilka, z własnym adresem, godzinami, zespołem i dojazdem"),
        li("odpowiedzi na lokalne pytania: parking, komunikacja, dostęp dla wózków, języki w recepcji"),
        p(
          "Stała praca nad pozycją w mapach, opiniami i wizytówką to osobna usługa, opisana na stronie ",
          link("pozycjonowanie strony gabinetu stomatologicznego", "/pl/pozycjonowanie-strony-gabinetu-stomatologicznego"),
          ".",
        ),

        h2("Strona gabinetu stomatologicznego w granicach zasad informacji o usługach"),
        p("Lekarz dentysta w Polsce może informować o swoich usługach, ale nie może ich reklamować. Strona gabinetu przekonuje więc w tych granicach: rzeczowo opisuje zabiegi, ludzi i ceny, bez obietnic efektów, bez „najlepszego dentysty w mieście” i bez zachęt w stylu promocji. Dobrze zrobione, to nie jest ograniczenie: konkretna informacja buduje więcej zaufania niż reklamowy język. Teksty piszę tak, żeby informowały, a zdjęcia, które wymagają zgody pacjenta, są oznaczone."),

        h2("Strona kliniki stomatologicznej w kilku językach"),
        p(
          "Gabinety w dużych miastach i kliniki, które leczą pacjentów z zagranicy, często potrzebują dwóch lub trzech języków. Każdy język ma własne adresy, przetłumaczone nazwy podstron i znaczniki hreflang, więc każda wersja trafia do swoich pacjentów, zamiast konkurować z pozostałymi. Teksty są pisane dla każdej grupy, a nie przepuszczane przez tłumacza maszynowego. Metoda jest opisana na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Strona gabinetu stomatologicznego, którą czytają ChatGPT, Perplexity i Gemini"),
        p("Pacjenci pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o rzeczy w rodzaju „dentysta na Jeżycach, który robi implanty” czy „stomatolog czynny w sobotę”. Asystent odpowiada z tego, co może przeczytać. Dlatego fakty trafiają do HTML jako tekst: zabiegi i ich podstrony, lekarze i ich języki, godziny i wizyty bólowe, NFZ, raty i okolica, z której przyjmujecie. Gabinet dostaje dane strukturalne Dentist, które to wszystko nazywają. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie gabinetu przez asystentów generatywnych to GEO. Tak zbudowałem stronę psychoterapeuty z Mediolanu i jej nowe podstrony pojawiają się już w odpowiedziach ChatGPT."),
        p(
          "Utrzymanie się w tych odpowiedziach miesiąc po miesiącu opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Szablon strony dla dentysty czy strona gabinetu robiona na miarę"),
        p(
          "Szablony i kreatory obiecują stronę gabinetu w jeden dzień, i strona główna często wygląda dobrze. Praca zaczyna się później: podstrona każdego zabiegu z własnymi pytaniami, rejestracja pasująca do recepcji, zmieniający się cennik, kilku lekarzy i placówek, dane strukturalne. Szablon wystarczy nowemu gabinetowi z jednym fotelem, który musi szybko pojawić się w sieci. Strona na miarę powstaje na WordPressie albo Next.js wokół Waszych zabiegów i rejestracji, a domena, kod i treści zostają u Was. Jeśli szukacie strony dla innej specjalizacji lekarskiej, zajrzyjcie na stronę ",
          link("strona internetowa dla lekarza", "/pl/strona-internetowa-dla-lekarza"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla gabinetu stomatologicznego"),
        li("Strona gabinetu z głównymi zabiegami, lekarzami, godzinami, dojazdem i prośbą o wizytę: 3000–6000 zł."),
        li("Strona kliniki z integracją rejestracji, podstroną każdego zabiegu, kilkoma językami lub placówkami: od 8500 zł."),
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
      title: "Strona dla gabinetu stomatologicznego: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla gabinetu stomatologicznego?", "3000–6000 zł za stronę z głównymi zabiegami, lekarzami, godzinami i prośbą o wizytę; od 8500 zł z integracją rejestracji, podstroną każdego zabiegu i kilkoma językami lub placówkami. Projekt jest w cenie. Cenę ustalam po zobaczeniu listy zabiegów i tego, jak recepcja zapisuje pacjentów."],
          ["Czy pacjenci mogą rezerwować online?", "Tak. Strona osadza rejestrację z programu gabinetu, kalendarz wizyt albo krótki formularz, zależnie od pracy recepcji. Formularz pyta tylko o dane potrzebne do zapisu i nigdy o historię choroby."],
          ["Czy każdy zabieg potrzebuje osobnej podstrony?", "Każdy zabieg, na który chcecie przyciągać pacjentów, tak. Implanty, ortodoncja i higienizacja to osobne wyszukiwania różnych pacjentów z różnymi pytaniami; jedna wspólna podstrona nie zostanie znaleziona na wszystkie i na żadne dobrze nie odpowie."],
          ["Jakie ograniczenia reklamy świadczeń medycznych dotyczą strony gabinetu?", "Dentysta może informować o usługach, ale nie reklamować ich. Strona informuje rzeczowo w tych granicach, co w tej branży buduje więcej zaufania niż reklamowy język. Zdjęcia pacjentów pojawiają się tylko z udokumentowaną zgodą."],
          ["Czy gabinet pojawi się w wynikach map?", "Strona to wspiera: dane strukturalne Dentist, prawidłowy adres, telefon i godziny oraz odpowiedzi na lokalne pytania. Pozycja w mapach zależy też od wizytówki Google i opinii; tę stałą pracę opisuję na stronie o pozycjonowaniu gabinetu stomatologicznego."],
          ["Czy będziemy mogli sami zarządzać stroną?", "Tak. W panelu zmieniacie cennik, dodajecie zabiegi i lekarzy, zmieniacie godziny i dni wolne, bez kontaktu z programistą."],
          ["Czy tworzysz strony gabinetów w kilku językach?", "Tak, z każdym językiem pod własnymi adresami i znacznikami hreflang, żeby każda wersja trafiała do swoich pacjentów. To ważne w dużych miastach i w klinikach, które leczą pacjentów z zagranicy."],
          ["Czy pacjenci znajdą gabinet przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: zabiegi nazwane w tekście i opisane na podstronach, lekarze i ich języki, godziny i okolica. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać, więc fakty ukryte w obrazkach są dla nich niewidoczne."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla gabinetu stomatologicznego: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony albo wizytówki Google, listę zabiegów, na które chcecie przyciągać pacjentów, lekarzy, opis tego, jak recepcja dziś zapisuje pacjentów i z jakiego programu korzysta, oraz potrzebne języki. Odpowiem propozycją podstron i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
