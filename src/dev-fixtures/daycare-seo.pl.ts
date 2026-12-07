// Landing page fixture: pozycjonowanie strony żłobka i przedszkola (PL), group
// «daycare-seo». Stage 3 of the GSC marked-queries plan (06.12.2026), batch 7b:
// EN /seo-for-daycares listed «create PL, RU»; no measured PL phrase — the page
// uses how Polish parents search: «żłobek [dzielnica]», «przedszkole
// niepubliczne [miasto]», «klub dziecięcy», «przedszkole dwujęzyczne», «żłobek
// prywatny cena», «wolne miejsca w żłobku».
// Spine as on EN: fixed capacity and a seasonal intake — the aim is to fill
// specific places, and a full setting should pause the work; parents search
// an age group and a distance; availability and waiting list as pages; trust
// is checked before the call. Polish specifics named carefully: żłobek / klub
// dziecięcy (do lat 3) and przedszkole are different institutions; rejestr
// żłobków i klubów dziecięcych w gminie; «Aktywnie w żłobku» only as a
// question parents ask, no amounts. No developmental or health claims.
// Owner's queries 06.12: «strony internetowe dla żłobków / przedszkoli» —
// used as the link anchor to the website page.
// Owner's rules: every SEO page covers AI search (GEO, AEO); no invented
// numbers; never say there are no clients from the trade.
import { p, h2, h3, li, link, k } from "./pt";

export const daycareSeoPl = {
  lang: "pl",
  group: "daycare-seo",
  slug: "pozycjonowanie-strony-zlobka-i-przedszkola",
  title: "Pozycjonowanie strony żłobka i przedszkola",
  heading: "Pozycjonowanie strony żłobka i przedszkola: jak zapełnić miejsca, które naprawdę macie wolne",
  excerpt:
    "Zajmuję się pozycjonowaniem stron żłobków, klubów dziecięcych i przedszkoli niepublicznych: podstrony grup wiekowych, wolne miejsca i lista oczekujących, wpis do rejestru i kwalifikacje kadry na stronie, wizytówka Google i widoczność w odpowiedziach AI — mierzone w zapisach na konkretne miejsca.",
  seo: {
    metaTitle: "Pozycjonowanie strony żłobka i przedszkola — Google i AI",
    metaDescription:
      "SEO dla żłobka i przedszkola: grupy wiekowe, wolne miejsca, lista oczekujących, rejestr i kadra na stronie, wizytówka Google, odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Żłobki, kluby dziecięce, przedszkola", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Żłobek blisko domu", "Wolne miejsca od września", "Przedszkole dwujęzyczne", "Lista oczekujących"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony żłobka lub przedszkola i wizytówki Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony grup wiekowych, wolne miejsca, lista oczekujących, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Pozycjonowanie strony żłobka lub przedszkola przed naborem", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony żłobka i przedszkola?",
      answer: "Pozycjonowanie strony żłobka i przedszkola obejmuje podstronę każdej grupy wiekowej z godzinami i opłatami, aktualną informację o wolnych miejscach, podstronę listy oczekujących, wpis do rejestru i kwalifikacje kadry zapisane tekstem, wizytówkę Google ze zdjęciami sal i ogrodu oraz fakty dla ChatGPT. Audyt od 1000 zł, praca przed naborem od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "users", title: "Podstrona każdej grupy wiekowej", text: "Żłobek, klub dziecięcy, przedszkole" },
        { _key: k("o"), iconName: "calendar", title: "Wolne miejsca z datą", text: "Najbardziej przydatne zdanie na stronie" },
        { _key: k("o"), iconName: "list-checks", title: "Lista oczekujących", text: "Rodzic decyduje rok wcześniej" },
        { _key: k("o"), iconName: "shield-check", title: "Rejestr, kadra, bezpieczeństwo", text: "Sprawdzane, zanim rodzic zadzwoni" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google i okolica", text: "Rodzic szuka w odległości spaceru" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Grupy, godziny i opłaty do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony żłobka lub przedszkola", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Pozycjonowanie przed naborem", value: "od 3500 zł / mies.", note: "do zapełnienia miejsc", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: edukacja i lokalne usługi, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm edukacyjnych i lokalnych usług, które zdobywają klientów z wyszukiwarki i map — ta sama praca, której potrzebuje żłobek i przedszkole: podstrony dla konkretnych potrzeb, mocna wizytówka Google i raporty w zapisach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "seo-case-study-education-agency",
        "full-multilingual-website-development-and-seo-for-student-services",
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "renovation-and-investment-website-with-premium-design",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony żłobka lub przedszkola",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa placówki albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jaka to placówka?", options: ["Żłobek", "Klub dziecięcy", "Przedszkole niepubliczne", "Kilka placówek"] },
        { _key: k("z"), question: "Ile macie wolnych miejsc?", options: ["Kilka w jednej grupie", "W kilku grupach", "Pełno, jest lista", "Otwieramy nową placówkę"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron żłobków, klubów dziecięcych i przedszkoli niepublicznych: audyt, poprawki w kodzie i tekstach oraz comiesięczny raport z zapytań i zapisów."),

        h2("Pozycjonowanie strony żłobka i przedszkola: tu celem nie jest więcej ruchu"),
        p("Prawie każda firma, z którą pracuję, chce tylu zapytań, ile da radę obsłużyć. Żłobek i przedszkole to wyjątek: budynek mieści określoną liczbę dzieci, przepisy ograniczają liczebność grup, a nabór jest sezonowy. Sukces to nie większa liczba odwiedzin, tylko cztery wolne miejsca w grupie maluchów zajęte przed wrześniem — przez rodziny, które mieszkają na tyle blisko, żeby przyprowadzać dziecko pieszo."),
        p("To zmienia sens pracy. Celem jest zapełnienie konkretnych miejsc, więc strona musi mówić, które są wolne, a praca ma naturalny koniec. Jeśli wszystkie grupy są pełne i jest lista oczekujących, w tym miesiącu nie mam czego sprzedać — wolę to powiedzieć, niż brać abonament za ruch, którego nie wykorzystacie. Wtedy warto przygotować następny nabór i dbać o listę."),

        h2("Rodzic szuka grupy wiekowej i odległości, a nie „przedszkola”"),
        p("Rodzic wpisuje to, czego potrzebuje, razem z dzielnicą, wiekiem dziecka albo godzinami: „żłobek Mokotów”, „przedszkole niepubliczne Wrocław Krzyki”, „klub dziecięcy od 1 roku”, „przedszkole dwujęzyczne”, „żłobek otwarty do 18”."),
        p("W Polsce to ważniejsze niż gdzie indziej, bo żłobek i klub dziecięcy (dla dzieci do lat trzech) to inne placówki niż przedszkole, działające na innych zasadach. Rodzic, który szuka opieki dla dwulatka, szuka czegoś innego niż rodzic trzylatka. Strona, która nazywa wszystko „naszą ofertą”, nie odpowiada żadnemu z nich."),
        li("podstrona albo wyraźna sekcja dla każdej grupy wiekowej, z godzinami i liczbą dzieci w grupie"),
        li("okolica i pobliskie ulice nazwane tak, jak nazywają je rodzice"),
        li("godziny zapisane jako godziny, z najwcześniejszym przyprowadzeniem i najpóźniejszym odbiorem"),
        li("co obejmuje czesne — wyżywienie, zajęcia dodatkowe, wycieczki — a co jest dodatkowo płatne"),

        h3("Wolne miejsca w żłobku i przedszkolu: informacja, której prawie nikt nie publikuje"),
        p("Najbardziej przydatne zdanie na stronie placówki to ile jest wolnych miejsc, w której grupie i od kiedy. Rodzic nie przegląda stron dla przyjemności; rozwiązuje datę — powrót do pracy, koniec urlopu rodzicielskiego, przeprowadzkę. Strona, która odpowiada „dwa miejsca w grupie maluchów od stycznia”, zamienia wizytę w telefon."),
        p("Informacja się zmienia, więc piszcie ją z datą: „wolne miejsca na 1 grudnia”. Nieaktualna informacja szkodzi bardziej niż jej brak, a aktualizacja to pięć minut pracy osoby, która odbiera telefon."),

        h3("Lista oczekujących to atut, a nie przeprosiny"),
        p("Pełna placówka zwykle przestaje się pokazywać, a to odwrotność tego, co warto robić. Rodzic, który dziś szuka miejsca na przyszły wrzesień, to najłatwiejszy zapis, jaki zrobicie: często jest jeszcze na urlopie i decyduje z rocznym wyprzedzeniem. Podstrona listy oczekujących, która wyjaśnia, jak działa lista i co dzieje się, gdy zwolni się miejsce, zbiera tych rodziców, zamiast oddawać ich innym."),

        h2("Rejestr, kadra i bezpieczeństwo: rodzic sprawdza placówkę, zanim zadzwoni"),
        p("Opieka nad dziećmi to usługa, którą klient weryfikuje przed kontaktem. Rodzice szukają wpisu do rejestru żłobków i klubów dziecięcych prowadzonego przez gminę albo informacji o przedszkolu niepublicznym, kwalifikacji opiekunek i nauczycieli, liczebności grup, zasad bezpieczeństwa i ubezpieczenia. Placówka, która pisze to wprost, jest łatwiejsza do zaufania i łatwiejsza do znalezienia."),
        p("Rodzice pytają też o dofinansowania, na przykład o program „Aktywnie w żłobku”. Jeśli placówka jest nim objęta, napiszcie to z datą aktualizacji; zasady programów się zmieniają."),
        p("Czego nie pisać: obietnic dotyczących rozwoju dziecka, gotowości szkolnej czy wyników w przyszłości. Nie da się ich udowodnić, a rodzic, którego chcecie przekonać, czyta je jako reklamę. Opiszcie dzień, kadrę, sale i jedzenie, a wnioski zostawcie rodzicowi."),

        h2("Żłobek w pobliżu: wizytówka Google i lokalne pozycjonowanie placówki"),
        p(
          "Przy wyszukiwaniu w odległości spaceru wyniki mapy to cała lista wyboru: trzy placówki, oceny, zdjęcia, godziny. Placówka z aktualnymi zdjęciami sal i ogrodu, poprawnymi godzinami — także tygodniami przerwy — i odpowiedziami dyrektorki na opinie odbiera telefony od tych, którzy tego nie mają. To też najszybciej działająca część pracy. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Strony internetowe dla żłobków i przedszkoli a pozycjonowanie"),
        p(
          "Pozycjonowanie zaczyna się od strony, która ma podstrony grup, formularz zapisu z datą rozpoczęcia i zdjęcia prawdziwych sal. Jeśli obecna strona tego nie unosi, napiszę to w audycie. Samą budowę strony opisuję osobno: ",
          link("strony internetowe dla żłobków i przedszkoli", "/pl/strona-internetowa-dla-przedszkola"),
          ".",
        ),

        h2("Żłobek i przedszkole w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Pytanie „znajdź żłobek na Ursynowie, który ma wolne miejsce od stycznia i jest otwarty do 18” coraz częściej trafia do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google. Dla placówki optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("grupy wiekowe, godziny, czesne i wolne miejsca zapisane tekstem"),
        li("wpis do rejestru i kwalifikacje kadry na stronie, nie w PDF"),
        li("dane strukturalne placówki z adresem i godzinami"),
        li("te same dane na stronie, w wizytówce Google i w katalogach"),
        p(
          "Sprawdzam, jak asystenci opisują placówkę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony żłobka i przedszkola"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony grup, wolne miejsca, lista oczekujących, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Pozycjonowanie przed naborem — nowe podstrony, mapa i opinie, widoczność w AI i raporty z zapisów: od 3500 zł miesięcznie, przez kilka miesięcy przed naborem, a nie bez końca."),
        p(
          "Jednej placówce często wystarczy audyt, wizytówka i podstrony grup. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony żłobka i przedszkola: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony żłobka lub przedszkola?", "Audyt strony i wizytówki Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a praca przed naborem od 3500 zł miesięcznie. Stałą cenę podaję po krótkim opisie placówki."],
          ["Czy placówka bez wolnych miejsc potrzebuje pozycjonowania?", "W tym miesiącu zwykle nie. Warto wtedy prowadzić listę oczekujących i przygotować podstrony przed następnym naborem, a nie płacić za ruch, którego nie wykorzystacie."],
          ["Czy pisać na stronie liczbę wolnych miejsc?", "Tak, z datą aktualizacji. To zdanie, którego rodzic szuka najbardziej, a asystenci AI chętnie je cytują."],
          ["Czy żłobek i przedszkole powinny mieć osobne podstrony?", "Tak. To różne placówki, rodzice szukają ich innymi słowami, a pytania o dwulatka i trzylatka są inne."],
          ["Czy wpis do rejestru warto pokazywać na stronie?", "Tak. Rodzice sprawdzają placówkę przed telefonem, a informacja zapisana tekstem buduje zaufanie i pomaga też w wyszukiwarce."],
          ["Kiedy zacząć pozycjonowanie przed wrześniem?", "Najlepiej kilka miesięcy wcześniej. Wizytówka reaguje w ciągu tygodni, podstrony grup potrzebują więcej czasu, a rodzice decydują wiosną."],
          ["Czy ChatGPT poleci moją placówkę?", "Coraz częściej, jeśli ma co zacytować: grupy, godziny, czesne, wolne miejsca i adres zapisane tekstem i zgodne z wizytówką Google. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz z placówkami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszej okolicy."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony żłobka lub przedszkola: co mi wysłać"),
        p(
          "Wyślijcie nazwę placówki, link do strony i wizytówki Google, dzielnicę, grupy wiekowe, liczbę wolnych miejsc i termin naboru. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
