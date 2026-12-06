// Landing page fixture: pozycjonowanie strony firmy ogrodniczej (PL), group
// «landscaping-seo». Stage 3 of the GSC marked-queries plan (06.12.2026): EN
// /landscaping-seo listed «create PL, RU»; no PL phrase in the export.
// Landscaping in Polish is named by the work: zakładanie i projektowanie
// ogrodów, trawniki, pielęgnacja, nawadnianie, architekt krajobrazu.
//
// Same split as EN: zakładanie (one-off, big), pielęgnacja (recurring),
// nawierzchnie / mała architektura (hardscaping); season planned before
// spring; project gallery as text; wspólnoty, deweloperzy and gminy (przetargi)
// for maintenance contracts. No names of plant suppliers or lead portals.
// Neighbour: /pl/pozycjonowanie-strony-firmy-wycinki-drzew.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const landscapingSeoPl = {
  lang: "pl",
  group: "landscaping-seo",
  slug: "pozycjonowanie-strony-firmy-ogrodniczej",
  title: "Pozycjonowanie strony firmy ogrodniczej",
  heading: "Pozycjonowanie strony firmy ogrodniczej: zakładanie, projektowanie i pielęgnacja ogrodów",
  excerpt:
    "Zajmuję się pozycjonowaniem stron firm ogrodniczych i architektów krajobrazu: podstrony zakładania i projektowania ogrodów, trawników, nawadniania i pielęgnacji, realizacje opisane tekstem, plan na sezon, wizytówka Google i widoczność w odpowiedziach AI — mierzone w zapytaniach o wycenę.",
  seo: {
    metaTitle: "Pozycjonowanie firmy ogrodniczej — ogrody, mapa i AI",
    metaDescription:
      "SEO dla firm ogrodniczych: zakładanie ogrodów, projekt ogrodu, trawnik z rolki, nawadnianie, pielęgnacja, realizacje, wizytówka Google, AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Firmy ogrodnicze i architekci krajobrazu", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Zakładanie ogrodów — cena za m²", "Trawnik z rolki", "Pielęgnacja ogrodów", "Projekt ogrodu"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO firmy ogrodniczej: strona, wizytówka Google, odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony usług i realizacji, plan na sezon, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony firmy ogrodniczej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony firmy ogrodniczej?",
      answer: "Pozycjonowanie strony firmy ogrodniczej obejmuje osobne podstrony zakładania i projektowania ogrodów, trawników, nawadniania i pielęgnacji z cenami, realizacje opisane tekstem z miejscowością, plan treści przed wiosną, część dla wspólnot i deweloperów, wizytówkę Google i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Zakładanie i projektowanie ogrodów", text: "Cena za metr, etapy, czas" },
        { _key: k("o"), iconName: "grid", title: "Trawniki, nawadnianie, nawierzchnie", text: "Osobne wyszukiwania, osobne podstrony" },
        { _key: k("o"), iconName: "activity", title: "Pielęgnacja ogrodów", text: "Klient, który wraca co sezon" },
        { _key: k("o"), iconName: "file-text", title: "Realizacje opisane tekstem", text: "Zdjęcia z miejscowością i zakresem" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google i obszar działania", text: "„Zakładanie ogrodów [miasto]”" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Usługi i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO firmy ogrodniczej", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie firmy ogrodniczej", value: "od 3500 zł / mies.", note: "podstrony, sezon, mapa, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: firmy projektowe, budowlane i usługowe",
      subtitle:
        "Przebudowa strony biura architektonicznego, firma remontowo-inwestycyjna i lokalne firmy usługowe pozycjonowane na mapie — ta sama praca, której potrzebuje firma ogrodnicza: realizacje pokazane i opisane, podstrony usług i zapytania o wycenę.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "renovation-and-investment-website-with-premium-design",
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony firmy ogrodniczej",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Czego chcecie więcej?", options: ["Zakładania ogrodów", "Projektów ogrodów", "Stałej pielęgnacji", "Zleceń od wspólnot i firm"] },
        { _key: k("z"), question: "Skąd dziś przychodzą zlecenia?", options: ["Z poleceń", "Z Google", "Z mediów społecznościowych", "Od deweloperów i architektów"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron firm ogrodniczych, architektów krajobrazu i ekip, które zakładają i pielęgnują ogrody: strona, wizytówka Google i dane o wyszukiwaniach w Waszym regionie. Wynik liczę w zapytaniach o wycenę: ogród przy nowym domu, trawnik z rolki przed latem, nawadnianie, umowa na pielęgnację osiedla."),

        h2("Pozycjonowanie firmy ogrodniczej: zakładanie, pielęgnacja i nawierzchnie to osobne rynki"),
        p("Klient, który zakłada ogród raz na kilkanaście lat, klient, który chce, żeby ktoś kosił trawnik co tydzień, i klient, który potrzebuje tarasu z kostki, szukają inaczej i wybierają inaczej. Jedna podstrona „Usługi ogrodnicze” nie odpowiada żadnemu z nich."),
        h3("Zakładanie i projektowanie ogrodów"),
        p("„Zakładanie ogrodów cena za m2”, „projekt ogrodu cena”, „architekt krajobrazu [miasto]”. To duże, jednorazowe zlecenia, które klient porównuje miesiącami. Podstrona pokazuje etapy od projektu do odbioru, czas realizacji, widełki cen i realizacje z okolicy."),
        h3("Trawniki, nawadnianie i pielęgnacja ogrodów"),
        p("„Trawnik z rolki cena”, „zakładanie trawnika z siewu”, „system nawadniania ogrodu”, „pielęgnacja ogrodów”, „koszenie trawy cena”. Pielęgnacja to zlecenia, które wracają co sezon, więc podstrona z pakietami i harmonogramem prac przez rok jest często najbardziej opłacalna."),
        h3("Nawierzchnie, tarasy i mała architektura"),
        p("„Układanie kostki brukowej”, „taras w ogrodzie”, „oczko wodne”, „ogrodzenie z gabionów”. Jeśli wykonujecie takie prace, każda dostaje własną podstronę ze zdjęciami realizacji i ceną za metr."),

        h2("Frazy dla firmy ogrodniczej: usługa, sezon i miejscowość"),
        p("Klienci łączą usługę z miejscowością i porą roku: „zakładanie ogrodów Piaseczno”, „trawnik z rolki wiosną”, „przycinanie żywopłotu jesienią”. Sprawdzam te frazy w danych wyszukiwania dla Waszego regionu i wybieram te, które strona realnie może wygrać. Podstrony miejscowości mają sens tylko tam, gdzie naprawdę macie realizacje — powielone strony z podmienioną nazwą Google pomija."),

        h2("Sezon w pozycjonowaniu firmy ogrodniczej: podstrony gotowe przed wiosną"),
        p("Większość zapytań o zakładanie ogrodów i trawników przychodzi wczesną wiosną, a o pielęgnację i przycinanie — wiosną i jesienią. Nowe podstrony potrzebują dwóch do czterech miesięcy, żeby się pozycjonować, więc treści na wiosnę trzeba przygotować zimą."),
        p("Zima to też czas na opisanie zeszłorocznych realizacji i projektów, które klienci zaczynają oglądać, zanim stopnieje śnieg."),

        h2("Realizacje ogrodów, które się pozycjonują: zdjęcia z opisem"),
        p("Galeria samych zdjęć nie jest dla wyszukiwarki treścią. Każda realizacja potrzebuje krótkiego opisu: miejscowość, powierzchnia, zakres prac, rośliny, nawierzchnie, czas wykonania i zdjęcia przed i po. Taka podstrona odpowiada na pytania klienta i jest faktem, który może zacytować asystent AI."),

        h2("Utrzymanie zieleni dla wspólnot, deweloperów i firm"),
        p("Wspólnoty mieszkaniowe, zarządcy osiedli, deweloperzy i firmy szukają wykonawcy na stałe utrzymanie terenów zielonych, a gminy ogłaszają przetargi. Podstrona prac komercyjnych pokazuje obiekty tej skali, zakres stałej umowy, sprzęt i referencje — a nie cenę projektu przydomowego ogrodu."),
        p(
          "Firmy, które wycinają drzewa i pielęgnują duże drzewa, mają osobną stronę: ",
          link("pozycjonowanie strony firmy wycinki drzew", "/pl/pozycjonowanie-strony-firmy-wycinki-drzew"),
          ".",
        ),

        h2("Wizytówka Google firmy ogrodniczej i zdjęcia realizacji"),
        p(
          "Przy „firma ogrodnicza [miasto]” i „zakładanie ogrodów w pobliżu” telefon często wybiera mapa. Wizytówka potrzebuje właściwej kategorii, obszaru działania, listy usług i dużo zdjęć realizacji podpisanych miejscowością i zakresem. Opinie, które wymieniają pracę — „trawnik z rolki i nawadnianie, Konstancin” — pomagają pojawiać się na tę pracę. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Strona firmy ogrodniczej pełna zdjęć: szybkość i SEO techniczne"),
        p("Strony firm ogrodniczych są ciężkie od zdjęć, a klient ogląda je na telefonie, często w ogrodzie. Zdjęcia w nowoczesnych formatach i właściwych rozmiarach, ładowane w miarę przewijania, oraz opisy alternatywne z nazwą pracy i miejscowości to podstawa, bez której galeria spowalnia stronę i nie pomaga w wyszukiwarce. Strony też buduję; jeśli obecna nie nadaje się do pracy, napiszę to w audycie."),

        h2("Firma ogrodnicza w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Coraz więcej osób pyta ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „ile kosztuje założenie ogrodu 500 m² z trawnikiem z rolki” albo „kto pod Warszawą robi ogrody naturalistyczne”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić. Dla firmy ogrodniczej optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("usługi, obszar działania i ceny za metr zapisane tekstem"),
        li("realizacje opisane tekstem: miejscowość, zakres, rośliny, czas"),
        li("dane strukturalne firmy ogrodniczej z usługami"),
        li("te same dane na stronie, w wizytówce Google i w katalogach firm"),
        p(
          "Sprawdzam, jak asystenci opisują firmę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony firmy ogrodniczej"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony usług i realizacji, plan na sezon, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie firmy ogrodniczej — nowe podstrony i realizacje, przygotowanie sezonu, widoczność w AI i raporty z zapytań: od 3500 zł miesięcznie."),
        p(
          "Mała firma pielęgnacyjna często dostaje większość efektu z audytu, wizytówki i kilku podstron; stała praca opłaca się firmom, które zakładają duże ogrody. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony firmy ogrodniczej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony firmy ogrodniczej?", "Audyt kosztuje od 1000 zł, jednorazowe prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Stałą cenę podaję po krótkim opisie firmy i regionu."],
          ["Kiedy zacząć pozycjonowanie przed sezonem?", "Najlepiej jesienią albo zimą. Nowe podstrony potrzebują dwóch do czterech miesięcy, żeby się pozycjonować, więc praca zrobiona zimą przynosi zapytania wiosną."],
          ["Czy podawać ceny zakładania ogrodów na stronie?", "Tak, jako widełki za metr z informacją, co obejmują. Klienci porównują ceny, a asystenci AI chętnie cytują ceny zapisane tekstem."],
          ["Czy sama galeria zdjęć wystarczy?", "Nie. Galeria bez opisów nie jest dla wyszukiwarki treścią. Każda realizacja potrzebuje kilku zdań: miejscowość, powierzchnia, zakres prac, rośliny i czas wykonania."],
          ["Czy pielęgnacja ogrodów potrzebuje osobnej podstrony?", "Tak. To inny klient i inna decyzja niż zakładanie ogrodu, a zlecenia pielęgnacyjne wracają co sezon."],
          ["Jak pojawić się na „zakładanie ogrodów [miasto]”?", "Przez wizytówkę Google z właściwą kategorią, obszarem działania i zdjęciami realizacji oraz przez podstronę usługi z realizacjami z tej okolicy."],
          ["Czy klienci znajdą firmę ogrodniczą przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: usługi, obszar, ceny i opisane realizacje. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz z firmami ogrodniczymi spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym regionie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony firmy ogrodniczej: co mi wysłać"),
        p(
          "Wyślijcie stronę, link do wizytówki Google, region, w którym pracujecie, i usługi, których chcecie więcej: zakładanie, projekty, pielęgnacja czy prace dla wspólnot. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
