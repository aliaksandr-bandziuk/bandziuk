// Landing page fixture: Tworzenie strony internetowej dla hotelu (PL), group
// «hotel-website». Rewrite of the existing old-template page on the landing
// template, same address /pl/strona-dla-hotelu.
// Phrases: strona internetowa dla hotelu, strona hotelu, strona www hotelu
// (H1, title, H2, FAQ). No PL design sibling, so the look gets one short H2.
// SEO: /pl/pozycjonowanie-strony-hotelu; guesthouses: /pl/strona-internetowa-
// dla-pensjonatu — linked once.
// PL angles: Booking.com and Nocowanie.pl commission, zadatek przez BLIK,
// guests from Germany and Ukraine, sezon nad morzem i w górach.
// Kept from the old page: direct vs OTA, booking engine, book-direct reason,
// room pages, languages, galleries, local content; all 6 old FAQ questions.
// Portfolio facts as in the EN fixture.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const hotelWebsitePl = {
  lang: "pl",
  group: "hotel-website",
  slug: "strona-dla-hotelu",
  title: "Tworzenie strony dla hotelu",
  heading: "Tworzenie strony internetowej dla hotelu",
  excerpt:
    "Tworzę strony dla hoteli i pensjonatów, które przyjmują rezerwacje bezpośrednio: silnik rezerwacji albo channel manager, z którego korzystacie, podstrony pokoi do porównania, jasny powód, by rezerwować u Was, poprawnie ustawione wersje językowe i galerie, które szybko ładują się na telefonie.",
  seo: {
    metaTitle: "Strona dla hotelu z rezerwacją online | Bandziuk",
    metaDescription:
      "Strona hotelu pod rezerwacje bezpośrednie: silnik rezerwacji, podstrony pokoi, oferta za rezerwację u Was, języki, szybkie galerie, Google i AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Rezerwuj u nas · najlepsza cena", "Pokoje do porównania", "Sprawdź dostępność", "PL · EN · DE"],
  heroVisual: "site",
  heroSite: {
    tone: "sand",
    brand: "Hotel Pod Lipami",
    domain: "hotel-podlipami.example",
    nav: ["Pokoje", "Śniadania", "Okolica"],
    navCta: "Rezerwuj u nas",
    title: "Mały hotel butikowy kilka kroków od plaży w Sopocie",
    subline: "Najlepsza cena i późne wymeldowanie przy rezerwacji na naszej stronie.",
    phoneLine: "Zameldowanie od 15:00",
    primary: "Sprawdź dostępność",
    secondary: "Zobacz pokoje",
    banner: "Rezerwuj bezpośrednio",
    bannerNote: "Najlepsza dostępna cena i elastyczne odwołanie",
    rows: ["Pokój dwuosobowy | widok na morze", "Apartament rodzinny | dwa pokoje"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona hotelu lub pensjonatu z podstronami pokoi, linkiem do silnika rezerwacji i ofertą za rezerwację bezpośrednią, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona hotelu ze zintegrowanym silnikiem rezerwacji, kilkoma językami, rodzajami pokoi, restauracją lub salą konferencyjną, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa hotelu?",
      answer: "Strona hotelu potrzebuje silnika rezerwacji na własnych podstronach, jasnego powodu, by rezerwować bezpośrednio, podstrony każdego rodzaju pokoju, poprawnie ustawionych wersji językowych, galerii szybkich na telefonie oraz podstron o okolicy z danymi strukturalnymi hotelu dla Google i asystentów AI. Mniejsza strona kosztuje 3000–6000 zł, strona ze zintegrowanym silnikiem, językami i dodatkowymi sekcjami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "calendar-check", title: "Silnik rezerwacji na Waszej stronie", text: "Wasz system albo channel manager, bez odsyłania na portal" },
        { _key: k("o"), iconName: "tag", title: "Powód, by rezerwować u Was", text: "Cena, późne wymeldowanie albo śniadanie, tam gdzie gość decyduje" },
        { _key: k("o"), iconName: "layers", title: "Podstrony pokoi", text: "Łóżka, metraż, widok, co w cenie — do porównania" },
        { _key: k("o"), iconName: "languages", title: "Poprawne wersje językowe", text: "Własne adresy i hreflang dla każdego rynku" },
        { _key: k("o"), iconName: "image", title: "Szybkie galerie zdjęć", text: "Ostre zdjęcia, które ładują się na mobilnym internecie" },
        { _key: k("o"), iconName: "sparkles", title: "Okolica i dane hotelu dla AI", text: "Co w pobliżu, jak dojechać, dane strukturalne Hotel" },
      ],
      prices: [
        { _key: k("r"), label: "Strona hotelu lub pensjonatu", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Zintegrowany silnik, języki, sekcje", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony oparte na zdjęciach i kilku językach, które domykają zapytanie",
      subtitle:
        "Te strony rozwiązują to, co strona hotelu: goście w kilku językach, wybór na podstawie zdjęć i zapytanie albo płatność przyjęte na samej stronie. Platforma nieruchomości na Cyprze działa w pięciu językach i rośnie z wyszukiwarki bez kupowanych linków. Strona premium firmy remontowej jest zbudowana wokół dużych zdjęć wnętrz i nadal ma 96/98/100/100. Strona agencji edukacyjnej obsługuje studentów z dziesięciu krajów, a zespół edytuje ją sam. Landi Room przyjmuje płatności przez Stripe i BLIK, a dwujęzyczna strona psychoterapeuty z Mediolanu pojawia się w odpowiedziach ChatGPT.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
        "e-commerce-landing-page-with-secured-video-access",
        "psychotherapist-website-milan",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla hotelu",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję podstron, opis tego, jak podłączymy Wasz silnik rezerwacji, i stałą cenę.",
      contextLabel: "Nazwa hotelu lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Skąd dziś przychodzi najwięcej rezerwacji?", options: ["Booking.com i Expedia", "Nocowanie.pl i inne portale", "Nasza strona i telefon", "Biura podróży i firmy"] },
        { _key: k("z"), question: "Jaki obiekt prowadzicie?", options: ["Pensjonat do dziesięciu pokoi", "Większy hotel", "Hotel z restauracją lub spa", "Hotel z salą konferencyjną"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony internetowe dla właścicieli i menedżerów niezależnych hoteli, pensjonatów i obiektów butikowych: sam projektuję i programuję stronę, podłączam silnik rezerwacji i oddaję panel, z którego korzysta recepcja, za cenę ustaloną przed startem prac. Hotel to jedna z niewielu firm, w których wartość własnej strony da się dokładnie policzyć: każda rezerwacja przeniesiona z portalu na Waszą stronę zostawia u Was prowizję i gościa."),

        h2("Strona hotelu i rezerwacje bezpośrednie bez prowizji portali"),
        p("Każda rezerwacja przez Booking.com, Expedię czy Nocowanie.pl niesie prowizję, zwykle kilkanaście procent wartości pobytu, a razem z nią odchodzi relacja z gościem: kontakt, jego preferencje, szansa na zaproszenie go ponownie. Większość stron hotelowych nadal w ogóle nie przyjmuje rezerwacji. Gość wchodzi, podoba mu się to, co widzi, i wraca na portal, żeby zarezerwować, bo tam był przycisk. Strona wykonała pracę przekonywania i oddała transakcję komuś, kto za nią pobiera opłatę."),

        h2("Silnik rezerwacji na stronie internetowej hotelu"),
        p("Zmiana zaczyna się od samej ścieżki rezerwacji. Strona łączy się z silnikiem rezerwacji albo channel managerem, z którego już korzystacie, więc gość wybiera daty, widzi prawdziwą dostępność i ceny i kończy rezerwację, nie wychodząc z Waszych podstron:"),
        li("wybór dat i liczby gości na każdej podstronie, prowadzący prosto do dostępności"),
        li("ceny i dostępność czytane z Waszego systemu, bez prowadzenia dwóch kalendarzy"),
        li("silnik dopasowany wyglądem do strony, żeby ostatni krok nie wyglądał jak inna firma"),
        li("analityka rezerwacji, która pokazuje, gdzie goście odpadają między datami a płatnością"),
        p(
          "Jeśli jeszcze nie macie silnika rezerwacji, pomogę wybrać taki, który pasuje do wielkości obiektu. Ogólnie o rezerwacjach na stronie, zadatkach i przypomnieniach piszę na stronie ",
          link("strona z rezerwacją online", "/pl/strona-z-rezerwacja-online"),
          ".",
        ),

        h2("Jasny powód, by gość rezerwował bezpośrednio na stronie hotelu"),
        p("Sam silnik rezerwacji nie zmienia przyzwyczajeń, bo goście wierzą, że portale są tańsze albo bezpieczniejsze. Cokolwiek możecie zaoferować — najlepszą dostępną cenę, późne wymeldowanie, śniadanie, lepszy pokój, elastyczne odwołanie, zadatek przez BLIK zamiast pełnej przedpłaty — trzeba napisać wprost tam, gdzie zapada decyzja: obok dat, na każdej podstronie pokoju i w potwierdzeniu. Opinie z portali można pokazać także na Waszej stronie, żeby gość nie musiał wracać na portal, by je sprawdzić."),

        h2("Podstrony pokoi, które pomagają gościom wybrać"),
        p("Portale dobrze robią jedną rzecz: pozwalają porównać pokoje. Strona hotelu często nie — pokoje są galerią, a nie wyborem. Każdy rodzaj pokoju dostaje własną podstronę z:"),
        li("łóżkami, metrażem, widokiem, piętrem i łazienką podanymi jako fakty, a nie przymiotniki"),
        li("tym, co jest w cenie: śniadanie, parking, Wi-Fi, dostępność dla osób z niepełnosprawnościami"),
        li("zdjęciami, które pozwalają ocenić pokój, także łazienkę i widok z okna"),
        li("ceną z silnika rezerwacji i przyciskiem, który otwiera go z wybranym pokojem"),

        h2("Strona hotelu w kilku językach z poprawnymi wersjami"),
        p(
          "Goście przyjeżdżają z różnych krajów — nad morzem i w górach często z Niemiec, Czech i Ukrainy — i szukają w swoich językach. Tłumaczenie to łatwa część. Bez poprawnej struktury — każdy język pod własnymi adresami, znaczniki hreflang, przełącznik, który zostawia gościa na tej samej podstronie pokoju — wersje konkurują ze sobą, a część znika z wyszukiwarki. Teksty pisze człowiek dla każdego rynku: niemiecka rodzina i para z Warszawy pytają o różne rzeczy. Metoda jest opisana na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Wygląd strony hotelu i galerie zdjęć, które szybko ładują się na telefonie"),
        p("Hotel wybiera się po zdjęciach i to zdjęcia najczęściej spowalniają strony hotelowe, zwłaszcza na telefonach. Każde zdjęcie jest w nowoczesnym formacie i w rozmiarze potrzebnym ekranowi, galerie ładują się w trakcie przewijania, a pierwszy ekran pokazuje jedno mocne zdjęcie i wybór dat zamiast ciężkiego slidera. Projekt graficzny buduję wokół Waszych zdjęć i charakteru miejsca, nie wokół szablonu."),

        h2("Okolica i dane strukturalne hotelu dla Google i wyszukiwania AI"),
        p(
          "Goście najpierw szukają miejsca, a dopiero potem hotelu: co zobaczyć, jak dojechać z lotniska albo dworca, gdzie zaparkować, co jest otwarte zimą. Podstrony o okolicy odpowiadają na te pytania i przyciągają gości wcześniej. Dane strukturalne Hotel nazywają obiekt, adres, kategorię, udogodnienia i godziny zameldowania, zgodnie z wizytówką Google. Stała praca nad widocznością w wynikach hotelowych Google, opiniami i pozycjami jest opisana na stronie ",
          link("pozycjonowanie strony hotelu", "/pl/pozycjonowanie-strony-hotelu"),
          ".",
        ),

        h2("Strona hotelu, którą czytają ChatGPT, Perplexity i Gemini"),
        p("Podróżni pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „cichy hotel blisko plaży w Sopocie z parkingiem i pokojem rodzinnym” czy „pensjonat w górach, do którego można przyjechać z psem”. Asystent odpowiada z tego, co może przeczytać. Dlatego fakty o pokojach, udogodnienia, zasady, odległości i okolica trafiają do HTML jako tekst, a nie tylko do zdjęć i skryptu silnika rezerwacji. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie obiektu przez asystentów generatywnych to GEO. Tak zbudowałem stronę psychoterapeuty z Mediolanu i jej nowe podstrony pojawiają się już w odpowiedziach ChatGPT."),
        p(
          "Utrzymanie się w tych odpowiedziach miesiąc po miesiącu opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Szablon strony hotelowej czy strona hotelu na zamówienie"),
        p(
          "Szablony stron hotelowych i strony dołączane do systemów rezerwacji pozwalają szybko pojawić się w sieci i dla małego pensjonatu to rozsądny start. Ich ograniczenia widać przy kilku językach, porównywalnych podstronach pokoi, treściach o okolicy, danych strukturalnych i ofercie za rezerwację bezpośrednią postawionej tam, gdzie działa. Strona na zamówienie powstaje na WordPressie albo Next.js wokół Waszych pokoi i silnika rezerwacji, a domena, kod i treści zostają u Was. Mały obiekt prowadzony przez właścicieli znajdzie więcej na stronie ",
          link("strona internetowa dla pensjonatu", "/pl/strona-internetowa-dla-pensjonatu"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla hotelu"),
        li("Strona hotelu lub pensjonatu z podstronami pokoi, linkiem do silnika rezerwacji, ofertą za rezerwację bezpośrednią i okolicą: 3000–6000 zł."),
        li("Strona hotelu ze zintegrowanym silnikiem rezerwacji, kilkoma językami, wieloma rodzajami pokoi oraz restauracją, spa albo salą konferencyjną: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Silnik rezerwacji albo channel manager opłacacie u jego dostawcy. Po starcie płacicie za hosting i domenę, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona dla hotelu: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla hotelu?", "3000–6000 zł za stronę z podstronami pokoi, linkiem do silnika rezerwacji, ofertą za rezerwację bezpośrednią i okolicą; od 8500 zł ze zintegrowanym silnikiem, kilkoma językami i dodatkowymi sekcjami. Projekt jest w cenie. Opiszcie obiekt, a podam stałą cenę."],
          ["Czy da się połączyć z naszym systemem rezerwacji?", "W większości przypadków tak, przez Wasz silnik rezerwacji albo channel manager, żeby dostępność i ceny były w jednym miejscu i nikt nie prowadził dwóch kalendarzy. Co da się połączyć, zależy od tego, czego używacie; to jedna z pierwszych rzeczy, które sprawdzam."],
          ["Czy goście faktycznie będą rezerwować bezpośrednio zamiast przez portale?", "Część tak, jeśli dostaną powód i będzie to łatwe. Goście z przyzwyczajenia wybierają portale, więc to, co oferujecie za rezerwację u Was, musi być widoczne w chwili decyzji, obok dat."],
          ["Ilu języków potrzebujemy?", "Tylu, w ilu mówią Wasi goście, a w większości obiektów to więcej niż jeden. Równie ważne jest ustawienie: każda wersja pod własnymi adresami i z hreflang, żeby działała na swoim rynku, zamiast konkurować z pozostałymi."],
          ["Czy będziemy sami zarządzać pokojami i cenami?", "Tak. Opisy pokoi, zdjęcia, treści sezonowe i oferty zmieniacie w panelu; ceny i dostępność zostają w systemie rezerwacji, a strona czyta je stamtąd."],
          ["Czy strona pomoże w widoczności w wyszukiwarce?", "Tak, przez podstrony o okolicy, których goście szukają przed wyborem hotelu, i przez dane strukturalne Hotel wspierające wyniki w mapach i wynikach hotelowych. Stałą pracę nad pozycją i opiniami opisuję na stronie o pozycjonowaniu hotelu."],
          ["Czy po uruchomieniu strony rezygnować z Booking.com?", "Zwykle nie. Portale przynoszą gości, którzy inaczej by Was nie znaleźli; własna strona odzyskuje tych, którzy już Was znają, i powracających gości. Oba kanały działają obok siebie."],
          ["Czy podróżni znajdą hotel przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: fakty o pokojach, udogodnienia, zasady i okolica zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać, więc informacje tylko na zdjęciach albo w silniku rezerwacji są dla nich niewidoczne."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla hotelu: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony albo profilu na portalu rezerwacyjnym, liczbę rodzajów pokoi, silnik rezerwacji albo channel manager, z którego korzystacie, języki Waszych gości i to, co możecie zaoferować za rezerwację bezpośrednią. Odpowiem propozycją podstron i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
