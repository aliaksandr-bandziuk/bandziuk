// Landing page fixture: pozycjonowanie strony gabinetu masażu (PL), group
// «massage-therapy-seo». Stage 3 of the GSC marked-queries plan, batch 7c
// (07.12.2026): EN /seo-for-massage-therapists listed «create PL, RU».
// How Poles search: «masaż [miasto]», «masażysta [miasto]», «masaż sportowy»,
// «masaż kręgosłupa», «masaż w ciąży», «masaż relaksacyjny», «masaż z
// dojazdem do domu», «voucher na masaż», «bon podarunkowy masaż».
// Spine as on EN: the word «masaż» also draws enquiries a professional
// practice refuses — the text and the map category filter them (written
// briefly, no description of the unwanted category); describe the session,
// not a treatment outcome; one pair of hands → rate and quiet hours, not
// volume; repeat custom (karnety, pakiety); mobile vs gabinet. Polish
// addition: gift vouchers as a seasonal search.
// Neighbours: /pl/pozycjonowanie-strony-gabinetu-fizjoterapii,
// /pl/seo-salonu-kosmetycznego,
// /pl/pozycjonowanie-strony-kliniki-medycyny-estetycznej,
// /pl/strona-internetowa-dla-spa.
// No legal claims about the masażysta profession beyond «state your
// qualifications»; no invented numbers.
import { p, h2, h3, li, link, k } from "./pt";

export const massageTherapySeoPl = {
  lang: "pl",
  group: "massage-therapy-seo",
  slug: "pozycjonowanie-strony-gabinetu-masazu",
  title: "Pozycjonowanie strony gabinetu masażu",
  heading: "Pozycjonowanie strony gabinetu masażu i masażysty: właściwi klienci, odsiane niechciane zapytania",
  excerpt:
    "Zajmuję się pozycjonowaniem stron gabinetów masażu i masażystów: podstrony rodzajów masażu i celów wizyty, kwalifikacje i cennik zapisane tekstem, wizytówka Google z właściwą kategorią, vouchery i karnety oraz widoczność w odpowiedziach AI.",
  seo: {
    metaTitle: "Pozycjonowanie strony gabinetu masażu — Google i AI",
    metaDescription:
      "SEO dla gabinetu masażu: rodzaje masażu, cennik, kwalifikacje, odsiewanie niechcianych zapytań, vouchery, wizytówka Google i AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Gabinety masażu i masażyści", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Masaż sportowy w moim mieście", "Masaż w ciąży", "Cennik za 60 i 90 minut", "Voucher na masaż"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO gabinetu masażu: strona, wizytówka Google, opisy i odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony rodzajów masażu i celów wizyty, kategoria wizytówki, vouchery, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony gabinetu masażu", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony gabinetu masażu?",
      answer: "Pozycjonowanie strony gabinetu masażu obejmuje opisy, które odsiewają niechciane zapytania, podstrony rodzajów masażu i celów wizyty, granicę między opisem sesji a obietnicą efektu, cennik i kwalifikacje zapisane tekstem, vouchery prezentowe, łatwą kolejną wizytę, wizytówkę Google i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "shield-check", title: "Opisy, które odsiewają niechciane zapytania", text: "Nazwy zawodowe, kwalifikacje, adres" },
        { _key: k("o"), iconName: "search", title: "Rodzaje masażu i cele wizyty", text: "Sportowy, w ciąży, kręgosłup, praca przy biurku" },
        { _key: k("o"), iconName: "file-text", title: "Opis sesji zamiast obietnicy efektu", text: "Bezpieczny i znajdowany tekst" },
        { _key: k("o"), iconName: "calendar-check", title: "Wolne godziny i kolejna wizyta", text: "Karnety, pakiety, ten sam masażysta" },
        { _key: k("o"), iconName: "mail", title: "Vouchery na masaż", text: "Prezent szukany przed świętami" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Rodzaje, ceny i godziny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO gabinetu masażu", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie gabinetu masażu", value: "od 3500 zł / mies.", note: "podstrony, mapa, vouchery, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony specjalistów i usług na wizyty, którymi się zajmowałem",
      subtitle:
        "Pierwsza to strona psychoterapeuty we Włoszech, gdzie zasady zawodowe ograniczają, co wolno opublikować — najbliższy przypadek gabinetu, który musi uważać na słowa. Dalej strona konsultantki, serwis samochodowy, firma remontowo-inwestycyjna i agencja edukacyjna rozwinięta z jednego kraju do dziesięciu.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "psychotherapist-website-milan",
        "consultant-website-design-retail-analytics",
        "auto-repair-seo-and-ux-boost",
        "renovation-and-investment-website-with-premium-design",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony gabinetu masażu",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co blokuje stronę, czy opisy odsiewają niechciane zapytania i co zrobiłbym najpierw — za stałą cenę.",
      contextLabel: "Nazwa gabinetu albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jak pracujecie?", options: ["Własny gabinet", "Z dojazdem do klienta", "W salonie, spa lub siłowni", "Gabinet i dojazd"] },
        { _key: k("z"), question: "Czego chcecie więcej?", options: ["Masażu sportowego i głębokiego", "Stałych klientów co miesiąc", "Wypełnionych godzin w tygodniu", "Sprzedaży voucherów"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron gabinetów masażu i masażystów: podstrona każdego rodzaju masażu, ceny i długość sesji zapisane tekstem, wizytówka Google i widoczność w odpowiedziach AI. Wynik liczę w rezerwacjach i powrotach klientów, a nie w odsłonach."),

        h2("Pozycjonowanie strony gabinetu masażu: dla kogo jest ta strona"),
        p("Ta strona jest dla masażu leczniczego, sportowego i relaksacyjnego wykonywanego jako osobna usługa: masażysta pracujący samodzielnie albo mały gabinet, na wizyty, z klientami, którzy wracają."),
        p("Sąsiednie branże potrzebują innej pracy, a rozdzielenie ich jest tu ważniejsze niż gdziekolwiek, bo wyszukiwania się nakładają, a klienci nie."),
        p(
          "Salon, który obok masażu sprzedaje zabiegi pielęgnacyjne, opisuję na stronie ",
          link("pozycjonowanie salonu kosmetycznego", "/pl/seo-salonu-kosmetycznego"),
          ". Gabinet, który diagnozuje i prowadzi rehabilitację, to ",
          link("pozycjonowanie strony gabinetu fizjoterapii", "/pl/pozycjonowanie-strony-gabinetu-fizjoterapii"),
          ", a medycyna estetyczna — ",
          link("pozycjonowanie kliniki medycyny estetycznej", "/pl/pozycjonowanie-strony-kliniki-medycyny-estetycznej"),
          ". Jeśli gabinet naprawdę łączy dwie z tych usług, potrzebuje dwóch wyraźnie rozdzielonych sekcji, a nie jednej podstrony, która próbuje być obiema.",
        ),

        h2("Gabinet masażu i niechciane zapytania: problem, którego nie ma inna branża"),
        p("Masaż to jedyna usługa, w której zwykły opis pracy przyciąga też zapytania, których profesjonalny gabinet nie przyjmie. Każdy masażysta to zna i prawie nikt nie rozwiązuje tego na stronie — a to właśnie tekst strony decyduje, kto do Was napisze."),
        p("To nie jest praca obronna, tylko konkretna. Gabinet, który nazywa rodzaje masażu po zawodowemu, podaje kwalifikacje, pracuje na wizyty pod podanym adresem, publikuje cennik za długość sesji i ma właściwą kategorię w wizytówce Google, jest jednoznaczny i dla klienta, i dla wyszukiwarki."),
        p("Najgorzej mają zwykle strony, które mówią najmniej: zdjęcie, słowo „relaks” i numer telefonu."),
        li("nazwy masażu w formie zawodowej, nie nastrojowe opisy"),
        li("kwalifikacje i szkolenia, z nazwą szkoły lub dyplomu"),
        li("praca na wizyty, pod podanym adresem, w godzinach, w których naprawdę pracujecie"),
        li("cennik za 30, 60 i 90 minut na stronie, nie „na zapytanie”"),
        li("właściwa kategoria główna w wizytówce Google — zaskakująco często ustawiona źle"),

        h3("Masaż z dojazdem do domu i gabinet: dwa różne wyszukiwania"),
        p("Masaż u klienta w domu to legalna i dobrze płatna część pracy wielu masażystów, a jednocześnie miejsce, gdzie niejasny opis szkodzi najbardziej."),
        p("Dlatego podstrona dojazdu powinna być dokładniejsza niż podstrona gabinetu: obszar, godziny, co przywozicie, ile miejsca potrzeba, czego klient może się spodziewać i te same kwalifikacje. Tak napisana pozycjonuje się na osobne wyszukiwania i wygląda jak profesjonalna usługa."),

        h2("Masaż sportowy, masaż w ciąży, masaż kręgosłupa: podstrony celów wizyty"),
        p("Duża część wartościowych wyszukiwań dotyczy celu: „masaż sportowy przed maratonem”, „masaż w ciąży Warszawa”, „masaż kręgosłupa”, „masaż karku przy pracy przy komputerze”."),
        p("To konkretne potrzeby, a odpowiedź na nie wymaga ostrożności, której nie potrzebują ani gabinety fizjoterapii, ani salony kosmetyczne."),
        p("Podstrona, która obiecuje wyleczyć schorzenie albo zastąpić lekarza, jest nie do udowodnienia i ściąga na gabinet pytania, które dotyczą placówek medycznych."),
        p("Działa opis sesji zamiast obietnicy efektu: co dzieje się w trakcie, ile trwa, o co masażysta zapyta wcześniej, z czym klienci zwykle przychodzą — ich słowami — kto powinien najpierw porozmawiać z lekarzem i czego gabinet nie robi."),
        p("Taki tekst łapie wyszukiwanie, bo wyszukiwanie jest celem, a nie obietnicą. Przy sformułowaniach granicznych warto zapytać prawnika albo organizację zawodową, a nie mnie."),

        h2("Jeden masażysta, ograniczona liczba godzin: wyższa stawka zamiast większego ruchu"),
        p("Masażysta pracujący sam ma stałą liczbę godzin w tygodniu i dobra strona tego nie zmieni. Celem tej pracy nie są więc dodatkowe zapytania, tylko pełniejszy kalendarz po lepszej stawce, mniej dziur w niewygodnych porach i mniej wizyt przyjmowanych niechętnie."),
        p("Wolę to powiedzieć przed wystawieniem faktury. Jeśli kalendarz jest pełny i macie listę oczekujących, nie ma czego kupować co miesiąc — przyda się audyt i podstrony, które pozwolą podnieść cenę."),
        p("A jeśli we wtorek o jedenastej jest pusto, a soboty są pełne, praca to nie ogólna widoczność, tylko pokazanie i udostępnienie do rezerwacji tych pustych godzin."),

        h3("Karnety i kolejna wizyta: wyszukiwarka kupuje pierwszą wizytę, gabinet zatrzymuje klienta"),
        p("Ta branża żyje z powrotów. Klient, który przychodzi co miesiąc przez dwa lata, jest wart wielu pierwszych wizyt, a ruch z wyszukiwarki tego nie zastąpi."),
        p("Wyszukiwarka kupuje pierwszą wizytę, a strona ma sprawić, że druga jest prosta: ten sam masażysta z imienia, wolne terminy widoczne bez pytania, karnet lub pakiet z ceną i przypomnienie, które nie wymaga pamiętania."),

        h3("Voucher na masaż: wyszukiwanie przed świętami"),
        p("„Voucher na masaż”, „bon podarunkowy masaż” i „masaż dla dwojga prezent” wracają co roku przed świętami, walentynkami i Dniem Matki. Podstrona voucherów z ceną, terminem ważności i zakupem online, opublikowana kilka tygodni przed sezonem, sprzedaje w czasie, gdy kalendarz i tak bywa spokojniejszy."),

        h2("Wizytówka Google i lokalne pozycjonowanie gabinetu masażu"),
        p(
          "Wiele osób wybiera gabinet z mapy: oceny, zdjęcia gabinetu, godziny i odległość. Wizytówka potrzebuje właściwej kategorii, usług nazwanych tak jak na stronie, cennika, zdjęć wnętrza i odpowiedzi na opinie. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ". Jeśli masaż jest częścią większego obiektu z sauną i strefą relaksu, strukturę strony opisuję na stronie ",
          link("tworzenie strony internetowej dla spa", "/pl/strona-internetowa-dla-spa"),
          ".",
        ),

        h2("Gabinet masażu w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Prośba „znajdź masażystę sportowego blisko mnie, z wizytami wieczorem” coraz częściej trafia do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google."),
        p("To pasuje do tej branży, bo klient pyta o rodzaj masażu, kwalifikacje i godzinę — same fakty. Dla gabinetu masażu optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("rodzaje masażu i kwalifikacje zapisane tekstem, a nie sugerowane zdjęciem"),
        li("cennik za długość sesji, który da się zacytować — nie jako obrazek"),
        li("aktualne godziny, adres i informację o dojazdach"),
        li("tę samą nazwę i dane na stronie, w wizytówce Google i w katalogach"),
        p(
          "Sprawdzam, jak asystenci opisują gabinet przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony gabinetu masażu"),
        li("Audyt SEO strony, wizytówki i opisów: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony rodzajów masażu i celów wizyty, kategoria wizytówki, vouchery, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie gabinetu z kilkoma masażystami — nowe podstrony, mapa, opinie, widoczność w AI i raporty z rezerwacji: od 3500 zł miesięcznie."),
        p(
          "Masażyście pracującemu samemu prawie zawsze wystarczy audyt i jednorazowe prace, bo liczba godzin ogranicza, ile warta jest dodatkowa widoczność. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony gabinetu masażu: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony gabinetu masażu?", "Audyt kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Masażyście pracującemu samemu zwykle wystarczy audyt i jednorazowe prace; stała praca opłaca się gabinetowi z kilkoma masażystami."],
          ["Czy strona naprawdę odsieje zapytania, których nie chcę?", "W dużej mierze tak, i to część, którą większość gabinetów pomija. Zawodowe nazwy masażu, kwalifikacje, podany adres, cennik za długość sesji i właściwa kategoria w wizytówce razem czynią gabinet jednoznacznym. Najwięcej niechcianych zapytań dostają zwykle strony najbardziej ogólne."],
          ["Czy mogę napisać, że masaż pomaga na ból kręgosłupa?", "Lepiej opisać sesję i to, z czym klienci zwykle przychodzą, niż obiecywać efekt. Obietnica leczenia jest nie do udowodnienia i ściąga na gabinet pytania, które dotyczą placówek medycznych. Gdzie dokładnie leży granica, warto zapytać prawnika albo organizację zawodową."],
          ["Czy podawać cennik na stronie?", "Tak, za długość sesji. Klienci porównują gabinety przed napisaniem, a cennik na stronie to także sygnał profesjonalnego gabinetu. Wyszukiwarka i asystenci AI dostają kwotę do zacytowania i nie muszą zgadywać."],
          ["Mam pełny kalendarz. Czy to ma sens?", "Nie jako stała miesięczna usługa. Warto kupić audyt i podstrony, które pozwolą podnieść cenę, albo wypełnić konkretne puste godziny. Wolę to powiedzieć, niż brać opłatę za ruch, którego nie macie kiedy obsłużyć."],
          ["Czy potrzebuję podstrony dla każdego rodzaju masażu?", "Dla tych, których chcecie więcej, i dla celów, po których ludzie szukają: sportowy, w ciąży, kręgosłup, praca przy biurku. Nie dla dwunastu nazw, których klienci nie odróżniają."],
          ["Czy ChatGPT poleci mój gabinet masażu?", "Coraz częściej, jeśli ma co zacytować: rodzaje masażu, długość i ceny sesji zapisane tekstem, kwalifikacje każdego masażysty, godziny i języki. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać, więc cennik w formie obrazka wyklucza gabinet z odpowiedzi."],
          ["Kto pisze podstrony?", "Ja piszę wersję roboczą, a Wy poprawiacie. Te podstrony działają dzięki temu, co wie tylko masażysta: o co pyta przed pierwszą sesją, czego nie robi i co klienci mówią przy zapisie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony gabinetu masażu: co mi wysłać"),
        p(
          "Wyślijcie link do strony i wizytówki Google, napiszcie, czy pracujecie w gabinecie, z dojazdem, czy na oba sposoby, i które godziny najtrudniej wypełnić. Odpowiem w ciągu dnia roboczego, co blokuje stronę i co zrobiłbym najpierw. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
