// Landing page fixture: Migracja strony na inną platformę (PL), group
// «platform-migration». Rewrite of the existing old-template page on the
// landing template, same address /pl/migracja-strony-na-inna-platforme.
// Phrases: migracja strony, przeniesienie strony na inną platformę, migracja
// strony bez utraty pozycji, przeniesienie strony z Wix na WordPress (H1,
// title, H2, FAQ).
// Kept from the old page: causes of failed migrations, baseline, URL map,
// metadata, languages, staging, verification, the repair story; all 6 old FAQ
// questions; every internal link.
// Prices: /pl/cennik — przebudowa od 4500 zł, strona od 8500 zł, audyt od
// 1000 zł. Portfolio facts as in the EN fixture.
// Owner’s rules: every page covers AI search; never say there are no clients
// from the visitor’s industry.
import { p, h2, li, ol, link, k } from "./pt";

export const websitePlatformMigrationPl = {
  lang: "pl",
  group: "platform-migration",
  slug: "migracja-strony-na-inna-platforme",
  title: "Migracja strony na inną platformę",
  heading: "Migracja strony na inną platformę bez utraty pozycji w Google",
  excerpt:
    "Przenoszę strony na nową platformę bez utraty tego, co wypracowały w wyszukiwarce: najpierw zapis stanu wyjściowego, potem każdy stary adres zachowany albo przekierowany na nowy, tytuły, dane strukturalne i wersje językowe przeniesione, nowa strona sprawdzona na środowisku testowym, a pozycje kontrolowane przez kilka tygodni po starcie.",
  seo: {
    metaTitle: "Migracja strony bez utraty pozycji w Google | Bandziuk",
    metaDescription:
      "Przeniesienie strony na WordPress albo Next.js: mapa adresów i przekierowania 301, metadane, dane strukturalne i języki, test przed startem, kontrola po.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Od 4500 zł", "Pozycje zachowane po przeprowadzce", "Google + ChatGPT, Perplexity, Gemini"],
  heroPhonePoints: ["Najpierw stan wyjściowy", "Każdy adres zmapowany", "Test przed startem", "Tygodnie kontroli"],
  heroVisual: "serp",
  heroSerp: {
    query: "kuchnie na wymiar Poznań",
    brand: "Kuchnie Dąb",
    category: "Producent mebli kuchennych",
    status: "Otwarte · do 17:00",
    actions: ["Zadzwoń", "Witryna", "Trasa"],
    other: "Kuchnie Warta",
    otherCategory: "Meble kuchenne",
    question: "Kto w Poznaniu zaprojektuje i zamontuje kuchnię na wymiar?",
    intro: "Kuchnie Dąb piszą na stronie:",
    quote: "„projekt, produkcja i montaż kuchni na wymiar przez jeden zespół, salon na Jeżycach czynny w soboty”",
    source: "kuchnie-dab.example › kuchnie",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Migracja strony na nową platformę, gdy struktura i treści w większości przechodzą bez zmian", price: 4500, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Migracja strony z przebudową w trakcie przeprowadzki, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie etapy obejmuje migracja strony na inną platformę?",
      answer: "Migracja strony obejmuje zapis stanu wyjściowego pozycji i podstron, pełną mapę adresów z przekierowaniami 301, przeniesienie tytułów, opisów i danych strukturalnych, odbudowę wersji językowych z hreflang, sprawdzenie nowej strony na zamkniętym środowisku testowym i kontrolę względem stanu wyjściowego przez kilka tygodni po starcie. Migracja kosztuje od 4500 zł, gdy struktura przechodzi bez zmian, i od 8500 zł, gdy strona jest przebudowywana.",
      items: [
        { _key: k("o"), iconName: "activity", title: "Stan wyjściowy przed przeprowadzką", text: "Podstrony, frazy i pozycje zapisane jako punkt odniesienia" },
        { _key: k("o"), iconName: "link", title: "Każdy adres zachowany lub zmapowany", text: "Przekierowania 301 na właściwą podstronę, nigdy na główną" },
        { _key: k("o"), iconName: "file-text", title: "Metadane i znaczniki przeniesione", text: "Tytuły, opisy, canonicale, dane strukturalne" },
        { _key: k("o"), iconName: "languages", title: "Wersje językowe zachowane", text: "Adresy i hreflang odbudowane i sprawdzone" },
        { _key: k("o"), iconName: "shield-check", title: "Test przed startem", text: "Nowa strona sprawdzona tam, gdzie Google jej nie widzi" },
        { _key: k("o"), iconName: "trending-up", title: "Kontrola po starcie", text: "Indeksacja, przekierowania i pozycje przez kilka tygodni" },
      ],
      prices: [
        { _key: k("r"), label: "Migracja, struktura przechodzi", value: "od 4500 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Migracja z przebudową", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio migracji: przebudowy, po których pozycje przetrwały przeprowadzkę",
      subtitle:
        "Na każdej z tych stron istniejąca strona z istniejącym ruchem przeszła na nową platformę, a adresy zostały przeniesione z rozmysłem. Warszawska pracownia felg przeszła z MODX na autorski motyw WordPress z zachowanymi czterema językami i wydajnością na telefonie podniesioną z około 50 do 92; wcześniej prowadziłem SEO starej strony. Psychoterapeuta z Mediolanu przeszedł z WordPressa na Next.js i Sanity z zachowanymi wszystkimi 468 wpisami i przekierowanym każdym starym adresem. Firma skanowania 3D przeszła z kreatora no-code na WordPress z zachowanym projektem graficznym, a strona agencji edukacyjnej urosła z jednego kraju do dziesięciu.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "felgilab-wordpress-rebuild",
        "psychotherapist-website-milan",
        "auto-repair-seo-and-ux-boost",
        "architecture-website-rebuild-and-seo-scan",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena migracji strony na inną platformę",
      subtitle: "Napisz, na czym jest strona teraz i dokąd chcesz ją przenieść. W ciągu dnia roboczego odpiszę z ryzykami, które widzę, kolejnością prac i stałą ceną.",
      contextLabel: "Adres obecnej strony",
      contextPlaceholder: "https://…",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Na czym jest strona teraz?", options: ["Kreator (Wix, Squarespace, Tilda)", "WordPress", "Starszy CMS albo własny system", "Nie wiem"] },
        { _key: k("z"), question: "Dokąd chcesz ją przenieść?", options: ["WordPress", "Next.js z headless CMS", "Jeszcze nie wiem", "Ta sama platforma, nowy wygląd"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Przenoszę strony z kreatorów i starszych systemów na WordPress albo Next.js z headless CMS i sam odpowiadam za stronę SEO przeprowadzki: spis adresów, mapę przekierowań, sprawdzenie na środowisku testowym i kontrolę po starcie. Dobrze zrobiona migracja jest niezauważalna — strona staje się szybsza i łatwiejsza w prowadzeniu, a ruch z wyszukiwarki płynie dalej, jakby nic się nie stało. O to właśnie chodzi."),

        h2("Kiedy migracja strony ma sens"),
        p("Większość firm nie przenosi strony z własnej woli. Robi to, bo obecna platforma przestała na coś pozwalać:"),
        li("strony nie da się przyspieszyć, cokolwiek się z nią zrobi"),
        li("potrzebna funkcja istnieje tylko jako obejście albo wcale"),
        li("wersje językowe nie działają poprawnie"),
        li("każda drobna zmiana wymaga obchodzenia systemu zamiast korzystania z niego"),
        li("miesięczny abonament kreatora rośnie z każdą dodaną funkcją"),
        p(
          "Wtedy zostanie kosztuje więcej niż przeprowadzka. Czasem jednak lepszą odpowiedzią jest naprawa obecnej strony i ocena na starcie to mówi. Jeśli platforma zostaje, a poprawić trzeba tylko wygląd i konwersję, to ",
          link("przebudowa strony internetowej", "/pl/oferty/przebudowa-strony-internetowej"),
          ", a nie migracja. O wyborze platformy piszę w tekście ",
          link("na czym zbudować stronę firmową", "/pl/blog/na-czym-zbudowac-strone-firmowa"),
          ".",
        ),

        h2("Jak migracja strony traci pozycje: cztery typowe przyczyny"),
        p("Obawa przed utratą pozycji jest uzasadniona: źle przeprowadzona migracja robi dokładnie to, a szkoda nie jest stopniowa i sama się nie naprawia. Zwykle bierze się z jednego z czterech miejsc:"),
        li("adresy zmieniają się bez pełnej mapy przekierowań, a lata zaufania związanego ze starymi adresami i wszystkimi linkami z zewnątrz zaczynają się od zera"),
        li("stara platforma nie eksportuje czysto: własne znaczniki, treści zamknięte w blokach, metadane, które nie przechodzą"),
        li("wersje językowe psują się po drodze: adresy i hreflang to najdelikatniejsza część każdej przeprowadzki"),
        li("tytuły, opisy, canonicale i dane strukturalne znikają po cichu; nic nie wygląda na zepsute, a ruch po prostu nie wraca"),
        p("Naprawiałem stronę, której przebudowę wypuszczono od razu na produkcję: adresy zmieniły się bez przekierowań, wersje językowe zamieniły się miejscami, a znaczniki wskazywały na stare podstrony. Każdemu z tych błędów da się zapobiec przed startem, a naprawa po nim jest droga."),

        h2("Migracja strony bez utraty pozycji: stan wyjściowy, mapa adresów i przekierowania 301"),
        p("Praca traktuje wypracowaną widoczność starej strony jak majątek do przeniesienia, a nie efekt uboczny, który może przetrwa:"),
        ol("Stan wyjściowy: podstrony, frazy, pozycje i ruch zapisane, zanim cokolwiek się ruszy, żeby po starcie dało się stwierdzić, czy coś się zepsuło, czy zmienił się rynek."),
        ol("Spis: każdy adres starej strony z mapy witryny, skanu, Search Console i analityki, łącznie z obrazkami i starymi podstronami kampanii."),
        ol("Mapa adresów: adresy zachowane, gdzie się da; gdzie muszą się zmienić, każdy stary kieruje przekierowaniem 301 na konkretną, właściwą podstronę, nigdy na główną i nigdy donikąd."),
        ol("Treści i metadane: tytuły, opisy, nagłówki, canonicale i dane strukturalne przeniesione świadomie, a nie wygenerowane od nowa przez szablon."),
        ol("Środowisko testowe: nowa strona zbudowana i sprawdzona na kopii zamkniętej dla wyszukiwarek i odwiedzających, łącznie z każdym przekierowaniem i wersją językową."),
        ol("Start i kontrola: Search Console, indeksacja, błędy 404, przekierowania i pozycje porównywane ze stanem wyjściowym przez kilka tygodni po przełączeniu."),

        h2("Przeniesienie strony z kreatora: Wix, Squarespace, Tilda, Webflow"),
        p(
          "Kreatory rzadko eksportują czysto: znaczniki są własne, część treści jest zamknięta w blokach, a pola SEO często nie przechodzą. W praktyce część migracji z kreatora to przebudowa, co warto wiedzieć przed startem, bo wpływa na cenę i termin. Dla firmy skanowania 3D przeniosłem stronę z kreatora no-code na autorski motyw WordPress i zachowałem projekt, który klient lubił; nowa strona ładuje się w mniej niż sekundę i jest otwarta na pracę SEO, na którą kreator nie pozwalał. Jeśli powodem jest szybkość, zobacz też tekst ",
          link("wolno ładująca się strona", "/pl/blog/wolno-ladujaca-sie-strona"),
          ".",
        ),

        h2("Migracja na WordPress albo na Next.js z headless CMS"),
        p(
          "Większość moich migracji kończy się na jednym z dwóch rozwiązań. WordPress z własnym motywem pasuje do stron, które prowadzą redaktorzy znający jego panel i korzystające ze sprawdzonych wtyczek; warszawska pracownia felg przeszła na niego z MODX z zachowaną strukturą adresów, działającymi czterema językami i wydajnością na telefonie z około 50 do 92. Next.js z Sanity pasuje do stron, które potrzebują szybkości, kilku języków i uporządkowanych treści; psychoterapeuta z Mediolanu przeszedł na niego z WordPressa z wszystkimi 468 wpisami i przekierowanym każdym starym adresem. Szczegóły są na stronach ",
          link("strona na WordPress", "/pl/oferty/strona-na-wordpress"),
          " i ",
          link("strony w Next.js", "/pl/oferty/strony-w-nextjs"),
          ".",
        ),

        h2("Wersje językowe przy migracji strony: adresy i hreflang"),
        p("Strony wielojęzyczne psują się przy migracji najczęściej i najtrudniej to zauważyć. Każda wersja zachowuje własne adresy, przetłumaczone końcówki adresów odpowiadają sobie jeden do jednego, znaczniki hreflang są odbudowywane między nowymi podstronami, a przełącznik języka prowadzi do tej samej podstrony w drugim języku. Wszystko to sprawdzam wprost na środowisku testowym i ponownie po starcie, zamiast zakładać, że zadziałało."),

        h2("Migracja strony z zachowaniem widoczności w ChatGPT, Perplexity i Gemini"),
        p("Asystenci AI też cytują podstrony po adresach. Migracja, która zmienia adresy bez przekierowań, psuje linki, których już używają ChatGPT, Perplexity, Gemini i Przegląd od AI w Google, a nowa strona składająca tekst w przeglądarce może wyglądać na prawie pustą dla robotów AI, które nie uruchamiają JavaScriptu. Dlatego nowa strona oddaje pełny HTML przy pierwszym żądaniu, zachowuje albo przekierowuje każdy cytowany adres, przenosi dane strukturalne i mówi w robots.txt, które roboty AI mogą ją czytać. Gdy odpowiedź pojawia się w samej wyszukiwarce, to AEO (answer engine optimization), a wymienienie przez asystentów generatywnych to GEO. Strona psychoterapeuty przeniesiona na Next.js pojawia się w odpowiedziach ChatGPT z nowymi podstronami."),

        h2("Po migracji strony: co obserwować w pierwszych tygodniach"),
        p(
          "Pozycje często falują tydzień albo dwa, gdy wyszukiwarki skanują stronę od nowa, i to normalne. Trwały spadek wskazuje na coś konkretnego — brakujące przekierowanie, zgubione znaczniki, zepsute adresy językowe — a kontrola jest po to, żeby złapać to wcześnie. Jeśli migracja już się odbyła i ruch spadł, praca jest inna i opisuję ją na stronie ",
          link("odzyskanie pozycji po spadku ruchu", "/pl/oferty/odzyskanie-pozycji-po-spadku-ruchu"),
          ". Szersze rozumowanie jest w tekście ",
          link("redesign strony bez utraty ruchu", "/pl/blog/redesign-strony-bez-utraty-ruchu"),
          ".",
        ),

        h2("Ile kosztuje migracja strony na inną platformę"),
        li("Migracja, w której istniejąca struktura i treści w większości przechodzą: od 4500 zł."),
        li("Migracja, w której strona jest w praktyce przebudowywana podczas przeprowadzki, z projektem w cenie: od 8500 zł."),
        li("Audyt techniczny przed decyzją: od 1000 zł, często rozsądny pierwszy krok."),
        p(
          "Cena zależy od liczby podstron i szablonów, od tego, ile trzeba przebudować zamiast przenieść, i od liczby języków. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ". Stałe pozycjonowanie po przeprowadzce opisuję na stronie ",
          link("strategia i optymalizacja SEO", "/pl/oferty/strategia-i-optymalizacja-seo"),
          ", a migrację połączoną z nową stroną produktu na stronie ",
          link("strona dla startupu", "/pl/strona-dla-startupu"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Migracja strony na inną platformę: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje migracja?", "Od 4500 zł, gdy istniejąca struktura i treści w większości przechodzą, i od 8500 zł, gdy strona jest w praktyce przebudowywana. Audyt techniczny przed decyzją kosztuje od 1000 zł i często pokazuje, czy migracja w ogóle ma sens."],
          ["Czy stracimy pozycje w wyszukiwarce?", "Cały proces jest zbudowany wokół tego ryzyka. Pozycje często falują tydzień albo dwa, gdy wyszukiwarki skanują stronę od nowa. Trwały spadek oznacza konkretny błąd — brak przekierowań, zgubione znaczniki, zepsute wersje językowe — a te sprawdzam przed startem i po nim."],
          ["Czy możemy zachować obecne adresy?", "Zwykle tak i to najbezpieczniejsza opcja. Gdzie stara struktura musi się zmienić, każdy stary adres dostaje przekierowanie 301 na konkretną nową podstronę, bez kierowania na główną albo donikąd."],
          ["Nasza strona jest na kreatorze. Da się ją przenieść?", "Tak, choć kreatory rzadko eksportują czysto: znaczniki są własne, część treści jest zamknięta w blokach, a pola SEO często nie przechodzą. Część takiej migracji to przebudowa, co wpływa na cenę i termin."],
          ["Jak przenoszone są nasze wersje językowe?", "Zostaną odbudowane na nowej platformie z własnymi adresami, przetłumaczonymi końcówkami i hreflang, a potem sprawdzone wprost na środowisku testowym i po starcie. To część, która psuje się najczęściej i najtrudniej to zauważyć."],
          ["Ile to trwa?", "Zależy od wielkości strony i tego, ile trzeba przebudować zamiast przenieść. Ocena na starcie daje realny termin, a czasem wniosek, że lepiej naprawić obecną stronę."],
          ["Czy przenosisz strony z WordPressa na Next.js?", "Tak. Strona psychoterapeuty z Mediolanu przeszła z WordPressa na Next.js i Sanity z zachowanymi wszystkimi 468 wpisami i przekierowanym każdym starym adresem."],
          ["Czy ChatGPT nadal znajdzie nasze podstrony po przeprowadzce?", "Jeśli każdy cytowany adres zostanie zachowany albo przekierowany, a nowa strona oddaje pełny HTML z danymi strukturalnymi, tak. ChatGPT, Perplexity i Gemini idą za adresami jak wyszukiwarki, a zepsute wypadają z ich odpowiedzi."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów migrację strony: co mi wysłać"),
        p(
          "Wyślij adres strony, platformę, na której działa, dokąd chcesz ją przenieść i dlaczego, liczbę języków i, jeśli możesz, dostęp do Google Search Console. Odpowiem, jakie ryzyka widzę, jaka będzie kolejność prac i jaka jest stała cena. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
