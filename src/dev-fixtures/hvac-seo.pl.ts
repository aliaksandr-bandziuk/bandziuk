// Landing page fixture: pozycjonowanie strony firmy klimatyzacyjnej i
// grzewczej (PL), group «hvac-seo». Stage 3 of the GSC marked-queries plan
// (06.12.2026): EN /hvac-seo had no PL version. No PL phrase in the export —
// the Polish market names the trade by what it installs: klimatyzacja, pompy
// ciepła, rekuperacja. «Firma instalacyjna» avoided: in Polish it also means
// plumbing (instalacje wod-kan), which is batch 6 (/seo-for-plumbers).
//
// Axis: montaż / serwis / awaria are different searches; air conditioning in
// a block of flats (outdoor unit, consent of the wspólnota or spółdzielnia —
// stated as «often needed»); heat pumps searched with price and co-financing
// (Czyste Powietrze named as an example, no amounts); rekuperacja in new
// houses; service contracts as recurring revenue; two seasons; F-gas
// certificates for staff and company (authority not named). No brand names.
// Neighbours: /pl/pozycjonowanie-strony-firmy-fotowoltaicznej (PV + heat
// pumps), /pl/pozycjonowanie-strony-elektryka.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const hvacSeoPl = {
  lang: "pl",
  group: "hvac-seo",
  slug: "pozycjonowanie-strony-firmy-klimatyzacyjnej",
  title: "Pozycjonowanie strony firmy klimatyzacyjnej",
  heading: "Pozycjonowanie strony firmy klimatyzacyjnej i grzewczej (HVAC): klimatyzacja, pompy ciepła, rekuperacja",
  excerpt:
    "Zajmuję się pozycjonowaniem stron firm klimatyzacyjnych i grzewczych: podstrony montażu klimatyzacji, pomp ciepła i rekuperacji, serwisu i przeglądów, plan na sezon letni i grzewczy, wizytówka Google i widoczność w odpowiedziach AI — mierzone w zapytaniach o montaż i umowach serwisowych.",
  seo: {
    metaTitle: "Pozycjonowanie firmy HVAC: klimatyzacja i pompy ciepła",
    metaDescription:
      "SEO dla firm HVAC: montaż klimatyzacji, pompy ciepła z dofinansowaniem, rekuperacja, serwis i przeglądy, wizytówka Google, odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Klimatyzacja, pompy ciepła, wentylacja", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Montaż klimatyzacji — cena", "Pompa ciepła z dofinansowaniem", "Serwis klimatyzacji", "Rekuperacja w domu"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO firmy klimatyzacyjnej i grzewczej: strona, wizytówka, odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony montażu, pomp ciepła, serwisu, wizytówka, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony firmy HVAC", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony firmy klimatyzacyjnej i grzewczej?",
      answer: "Pozycjonowanie strony firmy HVAC obejmuje osobne podstrony montażu klimatyzacji, pomp ciepła i rekuperacji z cenami, podstronę serwisu i umów serwisowych, plan treści na sezon letni i grzewczy, certyfikaty i autoryzacje zapisane tekstem, wizytówkę Google i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Montaż klimatyzacji z ceną", text: "Mieszkanie, dom, biuro" },
        { _key: k("o"), iconName: "activity", title: "Pompy ciepła i dofinansowanie", text: "„Pompa ciepła cena z montażem”" },
        { _key: k("o"), iconName: "grid", title: "Rekuperacja i wentylacja", text: "Nowe domy i modernizacje" },
        { _key: k("o"), iconName: "shield-check", title: "Serwis i umowy serwisowe", text: "Stały przychód poza sezonem" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google i obszar działania", text: "„Klimatyzacja [miasto]”" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Urządzenia, ceny i obszar do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO firmy HVAC", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie firmy HVAC", value: "od 3500 zł / mies.", note: "podstrony, sezon, mapa, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: lokalne firmy usługowe i techniczne, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm usługowych, które zdobywają klientów z wyszukiwarki, map i opinii — ta sama praca, której potrzebuje firma klimatyzacyjna: podstrony usług z cenami, mocna wizytówka Google i raporty w zapytaniach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony firmy klimatyzacyjnej i grzewczej",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Czego chcecie więcej?", options: ["Montaży klimatyzacji", "Pomp ciepła", "Rekuperacji", "Umów serwisowych"] },
        { _key: k("z"), question: "Dla kogo pracujecie najczęściej?", options: ["Mieszkania w blokach", "Domy jednorodzinne", "Biura i lokale", "Hale i obiekty"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron firm klimatyzacyjnych i grzewczych, które montują i serwisują klimatyzację, pompy ciepła i rekuperację: strona, wizytówka Google i dane o wyszukiwaniach w Waszym regionie. Wynik liczę w zapytaniach o montaż i w umowach serwisowych, a nie w samym ruchu."),

        h2("Pozycjonowanie firmy klimatyzacyjnej: montaż, serwis i awaria to trzy różne wyszukiwania"),
        p("Klienci firmy HVAC szukają w trzech sytuacjach i każda potrzebuje innej podstrony:"),
        li("montaż — „montaż klimatyzacji cena”, „klimatyzacja do mieszkania”, „pompa ciepła cena z montażem”, „rekuperacja w domu koszt”"),
        li("serwis — „serwis klimatyzacji”, „czyszczenie klimatyzacji”, „przegląd pompy ciepła”"),
        li("awaria — „klimatyzacja nie chłodzi”, „pompa ciepła błąd”, „pogotowie klimatyzacyjne”"),
        p("Jedna podstrona „Oferta” nie wygrywa żadnego z nich. Sprawdzam frazy w danych wyszukiwania dla Waszego regionu i wybieram te, które strona realnie może wygrać."),

        h2("Montaż klimatyzacji: podstrony dla mieszkań, domów i biur z ceną"),
        p("Montaż klimatyzacji to zlecenie porównywane przede wszystkim ceną. Widełki zapisane tekstem — z informacją, co obejmują: urządzenie, instalację, długość tras, odprowadzenie skroplin, uruchomienie — przyciągają tych, którzy u konkurencji ceny nie znaleźli. Mieszkanie, dom i biuro to osobne podstrony, bo klienci pytają o inne rzeczy."),
        h3("Klimatyzacja w mieszkaniu w bloku: jednostka zewnętrzna i zgoda wspólnoty"),
        p("Właściciel mieszkania w bloku pyta, gdzie stanie jednostka zewnętrzna, czy będzie słychać i czy potrzebna jest zgoda. Często potrzebna jest zgoda wspólnoty albo spółdzielni na montaż na elewacji lub balkonie. Podstrona, która to wyjaśnia i pokazuje Wasze realizacje w blokach, odpowiada na pytanie, które powstrzymuje klienta przed zamówieniem."),

        h2("Pompy ciepła z dofinansowaniem: podstrony pod „pompa ciepła cena z montażem”"),
        p(
          "Pompa ciepła to droga decyzja, którą klient podejmuje miesiącami: porównuje rodzaje pomp, moc do metrażu, koszt z montażem i dofinansowanie, na przykład z programu Czyste Powietrze. Podstrony, które odpowiadają na te pytania liczbami i przykładami z Waszych realizacji, zbierają zapytania od klientów gotowych do zakupu. Warunki programów się zmieniają, więc strona podaje datę aktualizacji i nie obiecuje kwot. Firmy, które łączą pompy ciepła z fotowoltaiką, znajdą więcej na stronie ",
          link("pozycjonowanie strony firmy fotowoltaicznej", "/pl/pozycjonowanie-strony-firmy-fotowoltaicznej"),
          ".",
        ),

        h2("Rekuperacja i wentylacja mechaniczna w nowych domach"),
        p("Rekuperację wybiera się zwykle na etapie budowy, więc te zapytania przychodzą od inwestorów i często przez architektów i firmy budujące domy. Podstrona rekuperacji pokazuje, jak wygląda projekt, montaż i serwis, ile kosztuje dla typowego domu i jak często wymienia się filtry — to ostatnie zamienia jednorazowy montaż w stałego klienta."),

        h2("Serwis i przeglądy klimatyzacji i pomp ciepła: umowy serwisowe jako stały przychód"),
        p("Montaż jest sezonowy, serwis nie musi być. Podstrona umowy serwisowej — co obejmuje przegląd, jak często, ile kosztuje rocznie, w jakim czasie przyjeżdżacie przy awarii — sprzedaje klientom po montażu i tym, którym poprzedni instalator zniknął. Dla firmy HVAC to często najcenniejsza podstrona, bo każda podpisana umowa wraca co roku."),

        h2("Sezon na klimatyzację i sezon grzewczy w pozycjonowaniu firmy HVAC"),
        p("Zapytania o klimatyzację rosną z pierwszymi upałami, a o pompy ciepła i serwis ogrzewania — jesienią. Podstrony pod sezon muszą być gotowe kilka miesięcy wcześniej, bo nowe treści potrzebują czasu, żeby się pozycjonować. W szczycie sezonu liczy się co innego: realny termin montażu na stronie i w wizytówce, bo klient w upał wybiera tego, kto przyjedzie najszybciej."),

        h2("Certyfikaty F-gazowe, autoryzacje producentów i opinie: zaufanie w SEO firmy HVAC"),
        p(
          "Klient sprawdza, czy firma ma uprawnienia do pracy z czynnikami chłodniczymi: certyfikaty F-gazowe dla pracowników i dla firmy, autoryzacje producentów, gwarancję na montaż. Zapisane tekstem na stronie i w wizytówce odpowiadają na pytanie, zanim padnie, i są faktami, które asystent AI może powtórzyć. Opinie, które wymieniają pracę — „montaż klimatyzacji w bloku na Bemowie” — pomagają pojawiać się właśnie na nią. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Firma klimatyzacyjna w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Coraz więcej osób pyta ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „ile kosztuje klimatyzacja do mieszkania 60 m² z montażem” albo „jaka pompa ciepła do domu 150 m² i kto ją zamontuje w okolicy Poznania”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić. Dla firmy HVAC optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("urządzenia, usługi, obszar działania, terminy i ceny zapisane tekstem"),
        li("certyfikaty, autoryzacje i gwarancję na stronie, nie tylko w rozmowie"),
        li("dane strukturalne firmy z usługami montażu i serwisu"),
        li("te same dane na stronie, w wizytówce Google i w katalogach firm"),
        p(
          "Sprawdzam, jak asystenci opisują firmę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony firmy klimatyzacyjnej i grzewczej"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony montażu, pomp ciepła, rekuperacji i serwisu, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie firmy HVAC — nowe podstrony, plan na sezon, widoczność w AI i raporty z zapytań: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Elektrycy, którzy podłączają te urządzenia, mają osobną stronę: ",
          link("pozycjonowanie strony elektryka", "/pl/pozycjonowanie-strony-elektryka"),
          ". Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony firmy klimatyzacyjnej i grzewczej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony firmy klimatyzacyjnej?", "Audyt kosztuje od 1000 zł, jednorazowe prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie firmy i regionu."],
          ["Kiedy zacząć pozycjonowanie przed sezonem na klimatyzację?", "Najlepiej zimą albo wczesną wiosną. Nowe podstrony potrzebują dwóch do czterech miesięcy, żeby się pozycjonować, więc praca zrobiona w czerwcu przychodzi za późno na ten sezon."],
          ["Czy podawać ceny montażu klimatyzacji i pomp ciepła?", "Tak, jako widełki z informacją, co obejmują. Klienci porównują ceny, a asystenci AI chętnie cytują ceny zapisane tekstem."],
          ["Czy pisać na stronie o dofinansowaniu do pomp ciepła?", "Tak, bo klienci szukają pompy razem z dofinansowaniem. Warunki programów się zmieniają, więc strona podaje datę aktualizacji, opisuje, jak pomagacie we wniosku, i nie obiecuje kwot."],
          ["Czy warto mieć podstronę umowy serwisowej?", "Tak. Serwis daje przychód poza sezonem, a każda podpisana umowa wraca co roku. To często najcenniejsza podstrona firmy HVAC."],
          ["Jak pojawić się na „klimatyzacja [miasto]”?", "Przez wizytówkę Google z właściwą kategorią, obszarem działania, usługami, zdjęciami realizacji i opiniami oraz przez podstrony montażu dla mieszkań, domów i biur."],
          ["Czy klienci znajdą firmę HVAC przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: urządzenia, usługi, obszar, terminy i ceny zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz z firmami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym regionie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony firmy klimatyzacyjnej i grzewczej: co mi wysłać"),
        p(
          "Wyślijcie stronę, link do wizytówki Google, region, w którym pracujecie, i usługi, których chcecie więcej: klimatyzacja, pompy ciepła, rekuperacja czy serwis. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
