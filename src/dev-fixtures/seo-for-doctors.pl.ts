// Landing page fixture: pozycjonowanie strony lekarza (PL), group «seo-for-doctors».
// Stage 3 of the GSC marked-queries plan (04.12.2026): the EN page had 87
// impressions a week and no PL/RU version. Market version for Polish
// physicians, written for this market — not translated from seo-for-doctors.en.
//
// Axis (what the EN page cannot carry): a Polish doctor is usually found by
// name, the name search is owned by ZnanyLekarz, and the same doctor often
// sees patients in two or three places (NFZ clinic, private practice, a
// medical centre). Rules: art. 14 ust. 1 ustawy o działalności leczniczej,
// art. 71 KEL (since 01.01.2025), uchwała NRL 29/11/VI — the wording is the
// one checked against the source texts in claude/medical-ad-claims.md.
//
// NOT on this page: practices, przychodnie and clinics as businesses
// (/pl/pozycjonowanie-stron-medycznych), Warsaw clinics
// (/pl/oferty/pozycjonowanie-strony-przychodni-warszawa), dentists
// (/pl/pozycjonowanie-strony-gabinetu-stomatologicznego), building the site
// (/pl/strona-internetowa-dla-lekarza).
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const seoForDoctorsPl = {
  lang: "pl",
  group: "seo-for-doctors",
  slug: "pozycjonowanie-strony-lekarza",
  title: "Pozycjonowanie strony lekarza",
  heading: "Pozycjonowanie strony lekarza: nazwisko, specjalizacja i ZnanyLekarz",
  excerpt:
    "Zajmuję się pozycjonowaniem stron lekarzy — specjalistów, którzy przyjmują prywatnie, na NFZ albo w kilku miejscach naraz: strona lub profil, który wygrywa wyszukiwanie po nazwisku, porządek w ZnanyLekarz i wizytówkach Google, podstrony schorzeń zatwierdzone przez lekarza i informacja bez cech reklamy.",
  seo: {
    metaTitle: "Pozycjonowanie strony lekarza: SEO dla lekarzy i ZnanyLekarz",
    metaDescription:
      "SEO dla lekarzy: strona, która wygrywa wyszukiwanie po nazwisku, ZnanyLekarz i wizytówka Google, informacja bez cech reklamy, odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Dla lekarzy specjalistów", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["lek. Imię Nazwisko", "Specjalista kardiolog", "PWZ 1234567", "Umów wizytę"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO lekarza: strona, ZnanyLekarz, wizytówki Google, odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace SEO dla lekarza: profil, podstrony schorzeń, dane strukturalne, porządek w katalogach", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony lekarza specjalisty", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony lekarza?",
      answer: "Pozycjonowanie strony lekarza obejmuje stronę albo profil, który wygrywa wyszukiwanie po nazwisku, uporządkowany profil w ZnanyLekarz, wizytówkę Google dla każdego miejsca przyjęć, podstrony schorzeń zatwierdzone przez lekarza i fakty czytelne dla ChatGPT. Audyt kosztuje od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "file-text", title: "Strona, która wygrywa wyszukiwanie po nazwisku", text: "Specjalizacja, PWZ, miejsca i dni przyjęć" },
        { _key: k("o"), iconName: "message-circle", title: "Profil w ZnanyLekarz przejęty i uzupełniony", text: "Te same dane co na stronie i w Google" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google dla każdego miejsca przyjęć", text: "Gabinet prywatny, przychodnia, centrum medyczne" },
        { _key: k("o"), iconName: "layers", title: "Podstrony schorzeń zatwierdzone przez lekarza", text: "Z nazwiskiem i datą przeglądu, bez porad" },
        { _key: k("o"), iconName: "shield-check", title: "Informacja bez cech reklamy", text: "Fakty z listy, którą dopuszczają przepisy" },
        { _key: k("o"), iconName: "sparkles", title: "Nazwisko w ChatGPT i odpowiedziach AI", text: "Specjalizacja i miejsca przyjęć do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO lekarza", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie strony lekarza", value: "od 3500 zł / mies.", note: "strona, katalogi, wizytówki, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: strony, na których trzeba było znaleźć konkretną osobę",
      subtitle:
        "Wielojęzyczne, oparte na zdjęciach i nastawione na rezerwację strony, które zbudowałem i pozycjonowałem — ta sama praca, której potrzebuje lekarz: jasne podstrony, szybki telefon i widoczność w wyszukiwarce i odpowiedziach AI.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "full-multilingual-website-development-and-seo-for-student-services",
        "architecture-website-rebuild-and-seo-scan",
        "renovation-and-investment-website-with-premium-design",
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony lekarza",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie, w ZnanyLekarz i w wizytówkach Google — i za jaką stałą cenę.",
      contextLabel: "Imię i nazwisko, specjalizacja albo link do profilu",
      contextPlaceholder: "Link lub nazwisko",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Gdzie przyjmujesz pacjentów?", options: ["Tylko gabinet prywatny", "Przychodnia NFZ i gabinet prywatny", "Kilka centrów medycznych", "Szpital i gabinet"] },
        { _key: k("z"), question: "Czy masz własną stronę?", options: ["Tak, własną", "Tylko profil w ZnanyLekarz", "Tylko profil na stronie przychodni", "Nie"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron lekarzy jako osób: specjalistów, którzy przyjmują prywatnie, na NFZ albo w kilku miejscach naraz. Przychodnia ma swoją stronę i swój marketing, a lekarz ma nazwisko, kwalifikacje i opinie, które idą za nim z jednej placówki do drugiej. Ta strona dotyczy właśnie tej osobistej części wyszukiwania."),

        h2("Pozycjonowanie strony lekarza: nazwisko, specjalizacja i schorzenie"),
        p("Pacjenci szukają lekarza na trzy sposoby i każdy wymaga innej pracy:"),
        li("po nazwisku — po skierowaniu, poleceniu znajomej albo wypisie ze szpitala, często z literówką w nazwisku"),
        li("po specjalizacji i miejscu — „kardiolog Kraków prywatnie”, „endokrynolog dziecięcy Gdańsk”, „neurolog sobota”"),
        li("po schorzeniu lub zabiegu — „leczenie Hashimoto lekarz”, „USG tarczycy z biopsją”, „konsultacja przed operacją kolana”"),
        p(
          "Wyszukiwanie po nazwisku zwykle wygrywa ZnanyLekarz, potem strony przychodni. Specjalizację z miastem rozstrzyga mapa. Schorzenia — portale zdrowotne i przegląd od AI w Google. Pozycjonowanie całej przychodni albo gabinetu jako firmy, z kilkoma lekarzami i lokalizacjami, to inna praca, opisana na stronie ",
          link("pozycjonowanie stron medycznych", "/pl/pozycjonowanie-stron-medycznych"),
          ".",
        ),

        h2("Lekarz przyjmujący w kilku miejscach: jedna strona zamiast trzech rozbieżnych profili"),
        p("W Polsce lekarz specjalista często przyjmuje w przychodni na NFZ, w prywatnym gabinecie i w centrum medycznym jednocześnie. Każde z tych miejsc publikuje o nim coś innego: inny tytuł, inne godziny, inne zdjęcie, czasem stary telefon. Pacjent, który wpisuje nazwisko, widzi trzy wersje tej samej osoby i nie wie, gdzie się zapisać."),
        p("Własna strona lekarza — nawet trzy czy cztery podstrony — porządkuje to w jednym miejscu:"),
        li("wszystkie miejsca przyjęć z dniami, rodzajem wizyty (NFZ czy prywatnie) i linkiem do zapisu w każdym z nich"),
        li("zostaje przy lekarzu, gdy zmienia przychodnię albo otwiera własną praktykę"),
        li("pozwala opisać własnymi słowami, z czym pacjenci przychodzą i jak wygląda wizyta"),
        p(
          "Jeśli strony jeszcze nie ma, jak ją zaprojektować i zbudować, opisuję na stronie ",
          link("strona internetowa dla lekarza", "/pl/strona-internetowa-dla-lekarza"),
          ".",
        ),

        h2("ZnanyLekarz i pozycjonowanie lekarza w Google: profil, który pracuje razem ze stroną"),
        p("Dla wielu nazwisk pierwszym wynikiem w Google jest profil w ZnanyLekarz, a niektórzy lekarze mają tam profil, którego sami nigdy nie zakładali. Nie da się go zastąpić stroną, ale można sprawić, że oba miejsca mówią to samo i się wspierają:"),
        li("profil przejęty i uzupełniony: aktualne miejsca przyjęć, zdjęcie, specjalizacja, języki, zakres usług i ceny"),
        li("te same dane co na stronie i w wizytówkach Google, w tym samym zapisie nazwiska i tytułu"),
        li("kalendarz z ZnanyLekarz albo z systemu gabinetowego osadzony na własnej stronie"),
        li("link z profilu do strony lekarza, żeby pacjent widział pełną informację, a nie listę innych lekarzy obok"),
        p("Opinie pacjentów zostają w serwisie, w którym je wystawiono. Na własnej stronie odsyłam do nich linkiem — dlaczego, wyjaśniam w sekcji o przepisach niżej."),

        h2("Kwalifikacje lekarza na stronie: specjalizacja, numer PWZ i E-E-A-T"),
        p("Google traktuje zdrowie jako temat „Your Money or Your Life” i zanim wypozycjonuje stronę medyczną, sprawdza doświadczenie, wiedzę, autorytet i wiarygodność autora (E-E-A-T). Dla lekarza to nie abstrakcja, tylko lista faktów, które pacjent, inny lekarz i wyszukiwarka mogą sprawdzić."),
        h3("Profil lekarza: tytuł, specjalizacja i numer prawa wykonywania zawodu"),
        p("Tytuł zawodowy i stopień naukowy, specjalizacje w brzmieniu z dyplomu, numer PWZ, uczelnia i miejsca szkolenia specjalizacyjnego, członkostwo w towarzystwach naukowych, publikacje. Numer PWZ pacjent może sprawdzić w rejestrze lekarzy, więc zapisuję go dokładnie i w tej samej formie wszędzie."),
        h3("Dane strukturalne lekarza i miejsc przyjęć"),
        p("Te same fakty zapisuję też w danych strukturalnych: osoba, specjalizacja, miejsca przyjęć i ich adresy. Wyszukiwarka i asystenci AI łączą wtedy stronę z konkretnym lekarzem, a nie z kimś o tym samym nazwisku."),

        h2("Informacja bez cech reklamy: co lekarz może opublikować na stronie"),
        p("Treść i forma informacji o udzielanych świadczeniach nie mogą mieć cech reklamy — to art. 14 ust. 1 ustawy o działalności leczniczej, który obejmuje każdy podmiot wykonujący działalność leczniczą, także praktykę jednego lekarza. Od 1 stycznia 2025 roku art. 71 Kodeksu Etyki Lekarskiej pozwala lekarzowi posługiwać się informacją o oferowanych usługach zgodną z zasadami etyki i czyni go odpowiedzialnym także za informację opublikowaną w jego imieniu przez osoby trzecie, czyli również przez wykonawcę strony i pozycjonowania."),
        p("Uchwała Naczelnej Rady Lekarskiej nr 29/11/VI z 16 grudnia 2011 roku wylicza, co wolno podać do publicznej wiadomości: tytuł, imię i nazwisko, miejsce, dni i godziny przyjęć, rodzaj praktyki, stopień, specjalizacje, telefon — a ceny i sposób płatności na własnej stronie praktyki. Opinii pacjentów na tej liście nie ma. Dlatego w praktyce:"),
        li("ceny podaję wprost — to rzadka rzecz, którą własna strona daje, a katalog nie"),
        li("nie ma określeń „najlepszy”, obietnic efektu leczenia ani porównań z innymi lekarzami"),
        li("opinie zostają w ZnanyLekarz i w Google, a strona do nich odsyła"),
        p("To ogólny opis przepisów, a nie porada prawna. Przy wątpliwym sformułowaniu ostatnie słowo ma prawnik albo okręgowa izba lekarska."),

        h2("Podstrony schorzeń w pozycjonowaniu strony lekarza: napisane albo zatwierdzone przez lekarza"),
        p("Podstrona o schorzeniu, które leczysz — na przykład chorobie Hashimoto u endokrynologa — może pozycjonować się na wyszukiwania, na które nie odpowiada żaden katalog. W temacie zdrowia działa tylko wtedy, gdy wyraźnie jest Twoja:"),
        li("napisana albo zatwierdzona przez Ciebie, z nazwiskiem, tytułem i datą ostatniego przeglądu na górze"),
        li("wyjaśnia, jak wygląda diagnostyka i jakie są możliwości leczenia w Twoim gabinecie, bez porad dla konkretnego czytelnika"),
        li("mówi, kiedy trzeba pilnie zgłosić się do lekarza, i że tekst nie zastępuje wizyty"),
        li("nie obiecuje wyleczenia ani efektu"),
        p("Strukturę i szkic przygotowuję na podstawie danych o wyszukiwaniach i Twoich notatek; medycynę poprawiasz Ty. Tekst, którego nie przejrzał lekarz, nie jest publikowany."),

        h2("Wizytówka Google lekarza: osobny profil dla każdego miejsca przyjęć"),
        p("Google pozwala założyć osobną wizytówkę dla lekarza w miejscu, w którym przyjmuje, obok wizytówki samej przychodni. Dla specjalisty taki profil często pojawia się na mapie przy wyszukiwaniu „ginekolog [miasto]”. W praktyce oznacza to:"),
        li("jedną wizytówkę na każde miejsce, w którym masz stałe godziny, ze specjalizacją jako kategorią"),
        li("godziny Twoich przyjęć w tym miejscu, a nie godziny otwarcia budynku"),
        li("link do zapisu właśnie do Ciebie, a nie do ogólnej rejestracji"),
        li("stare wizytówki z poprzednich miejsc scalone albo oznaczone jako zamknięte"),
        p(
          "Mechanika map i opinii dla firm z adresem jest szerzej opisana na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Odpowiedzi na opinie pacjentów a tajemnica lekarska"),
        p("Najwięcej ostrożności wymaga odpowiadanie na opinie. Odpowiedź, która potwierdza, że autor był pacjentem, albo wspomina o jego leczeniu, narusza tajemnicę lekarską i ochronę danych o zdrowiu w RODO — nawet jeśli pacjent sam opisał wizytę. Bezpieczna odpowiedź dziękuje, podaje ogólną zasadę gabinetu i zaprasza do kontaktu telefonicznego. Nic więcej."),
        p("Opinie łamiące regulamin serwisu, na przykład dotyczące innego lekarza, można zgłosić do usunięcia. Uczciwe opinie krytyczne zostają i dostają spokojną odpowiedź."),

        h2("Pozycjonowanie strony lekarza w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Pacjenci coraz częściej pytają ChatGPT, Perplexity, Gemini albo przegląd od AI w Google, który endokrynolog w mieście przyjmuje prywatnie w soboty albo który kardiolog robi holter i mówi po angielsku. Odpowiedź powstaje z katalogów, stron przychodni, opinii i strony samego lekarza. Dla lekarza optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("specjalizację, PWZ, miejsca i dni przyjęć, NFZ czy prywatnie i języki zapisane tekstem na stronie"),
        li("ten sam zapis nazwiska i tytułu w ZnanyLekarz, w Google i na stronach przychodni, żeby asystent nie pomylił Cię z innym lekarzem"),
        li("podstrony schorzeń z Twoim nazwiskiem jako autora, które asystent może zacytować"),
        li("dane strukturalne łączące osobę, specjalizację i miejsca przyjęć"),
        p(
          "Sprawdzam, co asystenci mówią o Tobie przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Agencja marketingu medycznego czy jeden specjalista SEO dla lekarza"),
        p("Wiele firm sprzedających SEO dla lekarzy to agencje marketingu medycznego, które łączą stronę, reklamy, social media i program do opinii w jeden abonament. Ja pracuję sam, nad pozycjonowaniem i nad samą stroną, bez reklam i social mediów. Te pytania warto zadać mnie tak samo jak każdej agencji:"),
        li("Kto pisze podstrony schorzeń i czy każdą zatwierdzam przed publikacją?"),
        li("Czy po zakończeniu współpracy strona, domena i dostęp do ZnanyLekarz i Google zostają przy mnie?"),
        li("Jak odpowiadacie na opinie, żeby nie naruszyć tajemnicy lekarskiej?"),
        li("Czy raport pokazuje zapisy na wizyty, czy tylko pozycje?"),

        h2("Ile kosztuje pozycjonowanie strony lekarza"),
        li("Audyt SEO lekarza — strona, ZnanyLekarz, wizytówki Google i to, co mówią asystenci AI: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — strona lub profil lekarza, podstrony schorzeń, dane strukturalne, porządek w katalogach: 1000–3000 zł."),
        li("Stałe pozycjonowanie strony lekarza specjalisty — nowe podstrony, katalogi i opinie, widoczność w AI i raporty: od 3500 zł miesięcznie, w największych miastach i najbardziej konkurencyjnych specjalizacjach od 5500 zł."),
        p(
          "Lekarze dentyści znajdą swoją wersję na stronie ",
          link("pozycjonowanie strony gabinetu stomatologicznego", "/pl/pozycjonowanie-strony-gabinetu-stomatologicznego"),
          ". Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony lekarza: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony lekarza?", "Audyt strony, profilu w ZnanyLekarz i wizytówek Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach i specjalizacjach od 5500 zł. Stałą cenę podaję po krótkim opisie specjalizacji i miejsc przyjęć."],
          ["Czym pozycjonowanie strony lekarza różni się od pozycjonowania przychodni?", "Pozycjonowanie lekarza dotyczy jednej osoby: wyszukiwania po nazwisku, kwalifikacji, profilu w ZnanyLekarz i podstron schorzeń, które idą za lekarzem między placówkami. Pozycjonowanie przychodni dotyczy placówki jako firmy: usług, lokalizacji i jej strony."],
          ["Czy lekarz potrzebuje własnej strony, jeśli ma profil w ZnanyLekarz?", "Nie zawsze. Jeśli przyjmujesz w jednym miejscu i profil jest kompletny, może wystarczyć. Własna strona opłaca się, gdy przyjmujesz w kilku miejscach, planujesz własną praktykę, chcesz pisać o konkretnych schorzeniach albo mieć miejsce, które należy do Ciebie, a nie do serwisu."],
          ["Czy lekarz może reklamować się w internecie?", "Może informować, ale treść i forma informacji o świadczeniach nie mogą mieć cech reklamy. Na stronie są fakty — kwalifikacje, miejsca i godziny przyjęć, ceny — bez obietnic efektów i określeń w rodzaju „najlepszy lekarz”. To ogólny opis przepisów, a nie porada prawna."],
          ["Czy na stronie lekarza można pokazywać opinie pacjentów?", "Uchwała Naczelnej Rady Lekarskiej wylicza, co wolno podać do publicznej wiadomości, i opinii na tej liście nie ma. Dlatego opinie zostają w ZnanyLekarz i w Google, a strona do nich odsyła linkiem."],
          ["Kto pisze treści medyczne na podstronach schorzeń?", "Ja przygotowuję dane o wyszukiwaniach, strukturę i szkic, a Ty poprawiasz i zatwierdzasz medycynę. Podstrona ma Twoje nazwisko, tytuł i datę przeglądu. Bez zatwierdzenia lekarza nic medycznego nie jest publikowane."],
          ["Ile trwa pozycjonowanie strony lekarza?", "Wyszukiwanie po nazwisku często poprawia się w ciągu kilku tygodni od uporządkowania strony, ZnanyLekarz i wizytówek. Podstrony schorzeń i specjalizacji z miastem zwykle potrzebują trzech do sześciu miesięcy, w dużych miastach dłużej."],
          ["Czy pacjenci znajdą lekarza przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: specjalizacja, PWZ, miejsca i dni przyjęć, NFZ czy prywatnie, ceny i języki zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić w kilku miejscach, więc ten sam zapis nazwiska wszędzie ma znaczenie."],
          ["Czy pracujesz z lekarzami spoza Warszawy?", "Tak. Pozycjonowanie robię zdalnie, dla lekarzy z całej Polski, a także dla polskich lekarzy przyjmujących za granicą. Pracuję po polsku, angielsku i rosyjsku."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony lekarza: co mi wysłać"),
        p(
          "Wyślij imię i nazwisko, specjalizację, miejsca, w których przyjmujesz, link do strony albo profilu w ZnanyLekarz i schorzenia, z którymi chcesz mieć więcej pacjentów. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
