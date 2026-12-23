// Landing page fixture: Optymalizacja GEO / GEO SEO (PL), the GEO hub
// /pl/oferty/ai-seo-and-geo-optymalizacja (Sanity _id 3a759a28-…). Same
// structure and facts as the EN fixture. Phrases (DataForSEO 22.12.2026):
// geo seo 390, agencja geo 210, geo pozycjonowanie 40; «pozycjonowanie AI»
// (390) and «pozycjonowanie w AI» (320) stay with the AEO page
// /pl/oferty/pozycjonowanie-w-ai-i-chatgpt (its H1) and are only linked here.
// GSC: «pozycjonowanie ai warszawa» lands on /pl at 37 — a Warsaw section here.
// Prices from the PL service pages: audyt od 1000 zł, poprawa i
// przygotowanie strony od 3500 zł, monitoring od 1000 zł miesięcznie.
import { p, h2, li, link, k } from "./pt";

export const geoServicesPl = {
  lang: "pl",
  group: "geo-services",
  slug: "ai-seo-and-geo-optymalizacja",
  parentPath: ["oferty"],
  pageType: "service",
  title: "GEO SEO i optymalizacja pod AI",
  heading: "GEO SEO: optymalizacja pod odpowiedzi AI w ChatGPT i Google",
  excerpt:
    "Zajmuję się optymalizacją GEO: sprawdzam, co ChatGPT, Perplexity, Gemini i przeglądy AI w Google mówią o Waszej firmie, poprawiam to, co przekręcają, i sprawiam, że to Wasza strona jest źródłem, które cytują. Bez agencji pośrodku, każdy krok zmierzony.",
  seo: {
    metaTitle: "Optymalizacja GEO i usługi GEO SEO | Bandziuk",
    metaDescription:
      "Optymalizacja GEO: żeby ChatGPT, Perplexity, Gemini i przeglądy AI w Google wymieniały Waszą firmę i opisywały ją poprawnie. Audyt GEO od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Audyt GEO od 1000 zł", "ChatGPT, Perplexity, Gemini, AI Overviews", "Odpowiedź w ciągu dnia roboczego"],
  heroPhonePoints: ["Wymienieni w odpowiedzi", "Opisani poprawnie", "Wasza strona jako źródło", "Pomiar co miesiąc"],
  heroVisual: "answer",
  heroAnswer: {
    label: "Asystent AI · ilustracja",
    question: "Które biuro rachunkowe w Warszawie pracuje ze startupami?",
    answer:
      "Najczęściej pojawiają się dwa biura. *Biuro Kestrel* obsługuje wyłącznie startupy, podaje na stronie stałe miesięczne stawki i prowadzi raportowanie dla zagranicznych założycieli po angielsku. Northbank Podatki też przyjmuje startupy, obok innych klientów.",
    sources: [
      { _key: "s1", name: "biuro-kestrel.example", ours: true },
      { _key: "s2", name: "Katalog firm" },
      { _key: "s3", name: "Opinie w Google" },
      { _key: "s4", name: "Artykuł w serwisie o startupach" },
    ],
    note: "Ilustracja z fikcyjnymi firmami: wyróżniona jest ta, która na własnych stronach pisze, kogo obsługuje i ile to kosztuje.",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt GEO: co ChatGPT, Perplexity, Gemini i przeglądy AI mówią o Waszej firmie", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Poprawa błędnych informacji o firmie w odpowiedziach AI", price: 3500, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Przygotowanie strony do wyszukiwania AI: fakty, dane strukturalne, treść czytelna dla robotów", price: 3500, currency: "PLN", unit: "one-off" },
    { _key: "offer4", _type: "offer", name: "Monitoring marki w AI: te same pytania co miesiąc", price: 1000, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie usługi obejmuje optymalizacja GEO?",
      answer: "Optymalizacja GEO to cztery usługi: audyt tego, co asystenci AI mówią dziś o Waszej firmie, poprawa błędnych faktów u źródła, comiesięczny monitoring na tych samych pytaniach i przygotowanie strony tak, żeby asystenci mogli ją przeczytać i zacytować. Przez wszystkie cztery przechodzą źródła poza stroną i pomiar. Audyt kosztuje od 1000 zł, poprawa albo przygotowanie strony od 3500 zł, monitoring od 1000 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "search", title: "Audyt odpowiedzi AI", text: "Co asystenci mówią o Was dziś, zapisane" },
        { _key: k("o"), iconName: "shield-check", title: "Poprawa błędnych faktów", text: "U źródła, które czyta asystent" },
        { _key: k("o"), iconName: "activity", title: "Monitoring co miesiąc", text: "Te same pytania, więc widać zmiany" },
        { _key: k("o"), iconName: "code", title: "Strona do zacytowania", text: "Fakty, dane strukturalne, treść bez skryptów" },
        { _key: k("o"), iconName: "link", title: "Źródła poza stroną", text: "Katalogi, opinie i artykuły, które Was wymieniają" },
        { _key: k("o"), iconName: "trending-up", title: "Pomiar przed i po", text: "Wymienieni, opisani, cytowani — osobno dla asystentów" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt GEO", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Poprawa danych lub przygotowanie strony", value: "od 3500 zł", note: "projekt jednorazowy", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony pisane tak, żeby cytowali je asystenci AI",
      subtitle:
        "Te strony są napisane i zbudowane tak, żeby asystenci mogli je przeczytać, zacytować i wymienić firmę, która za nimi stoi. Moja własna strona ma ponad tysiąc podstron w trzech językach i cytuje ją Bing Copilot. Przewodnik po rezydencji porównuje dwanaście krajów na podstawie ponad 450 źródeł i przynosi zapytania z wyszukiwania AI. Strona psychoterapeuty przeszła na nową platformę ze wszystkimi 468 wpisami i pojawia się w ChatGPT. Strona konsultantki ma 153 podstrony pisane pod cytowanie przez asystentów, a platforma nieruchomości w pięciu językach rośnie bez ani jednego kupionego linku.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "develop-and-optimize-a-personal-website-with-seo",
        "residency-by-investment-guide-with-sourced-figures",
        "psychotherapist-website-milan",
        "consultant-website-design-retail-analytics",
        "build-and-optimize-a-multilingual-real-estate-platform",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena optymalizacji GEO",
      subtitle: "W ciągu dnia roboczego dostajecie listę tego, co sprawdziłbym najpierw w ChatGPT, Perplexity, Gemini i przeglądach AI, oraz stałą cenę.",
      contextLabel: "Nazwa firmy lub strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Czego potrzebujecie najpierw?", options: ["Wiedzieć, co AI mówi o nas", "Poprawić błędne fakty w AI", "Być wymienianym w odpowiedziach AI", "Nie wiem"] },
        { _key: k("z"), question: "Gdzie są Wasi klienci?", options: ["W jednym mieście", "W całej Polsce", "W kilku krajach"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się optymalizacją GEO (generative engine optimization): pracą nad tym, żeby firmę wymieniano, i to poprawnie, gdy klienci zamiast wyszukiwać pytają ChatGPT, Perplexity, Gemini albo przeglądy AI w Google. Robię to sam, od pierwszego audytu po zmiany na stronie, i mierzę wynik na tych samych pytaniach przed i po."),

        h2("Usługi GEO: dwa problemy, cztery usługi"),
        p("Coraz więcej osób pyta asystenta zamiast wyszukiwać. Odpowiedź wymienia dwie, trzy firmy, a klient zwykle kontaktuje się z jedną z nich. Stąd biorą się dwa osobne problemy i większość usług sprzedawanych jako GEO je miesza."),
        p("Pierwszy to widoczność: czy w ogóle jesteście wymienieni, gdy ktoś opisuje asystentowi swoją sytuację. Drugi to poprawność: co się o Was mówi, gdy już jesteście wymienieni — stara cena, usługa, której już nie macie, cudza funkcja przypisana Wam albo ostrzeżenie, żeby sprawdzić Wasze uprawnienia."),
        p("Diagnoza jest inna i praca jest inna. Jeśli pojawiacie się w dwóch odpowiedziach na dwadzieścia, to widoczność. Jeśli w piętnastu, a połowa opisuje Was błędnie, to poprawność — i dodawanie treści tego nie zmieni."),

        h2("Jak rozpoznać, której usługi GEO potrzebujecie"),
        li(link("Audyt widoczności w AI", "/pl/oferty/audyt-widocznosci-w-ai"), " — nie wiecie, co asystenci o Was mówią. Od tego warto zacząć: to najtańsza z czterech usług i ona rozstrzyga, których z pozostałych potrzebujecie."),
        li(link("Poprawa błędnych danych w AI", "/pl/oferty/poprawa-blednych-danych-w-ai"), " — asystenci opisują Was niepoprawnie."),
        li(link("Monitoring marki w AI", "/pl/oferty/monitoring-marki-w-ai"), " — poprawki są zrobione i trzeba wiedzieć, czy się trzymają, miesiąc po miesiącu."),
        li(link("Przygotowanie strony do wyszukiwania AI", "/pl/oferty/przygotowanie-strony-do-wyszukiwania-ai"), " — rzadko albo wcale Was nie wymieniają, a strona jest dla asystentów trudna do przeczytania."),
        p("Jednorazowe wpisanie nazwy firmy w ChatGPT daje wrażenie, a nie pomiar: odpowiedzi zmieniają się między uruchomieniami. Audyt zadaje te same pytania w kontrolowany sposób i je zapisuje, żeby za miesiąc można było porównać."),

        h2("Skąd biorą się błędy w odpowiedziach AI: źródła na żywo i dane treningowe"),
        p("Błąd siedzi w jednym z dwóch miejsc i tylko do jednego da się dotrzeć. W źródle na żywo — starym wpisie w katalogu, notce prasowej, porównaniu na stronie konkurenta — asystent wyszukał, znalazł i powtórzył. Poprawiacie źródło i twierdzenie zmienia się po kolejnym odwiedzeniu strony przez roboty, zwykle w ciągu tygodni."),
        p("W danych treningowych modelu nie ma źródła do poprawienia. Ta wersja Waszej firmy zostaje do ponownego trenowania modelu, w terminie platformy. Wiedza, z którym przypadkiem macie do czynienia, chroni przed miesiącami pracy, która nie mogła zadziałać, i ustala się ją w audycie, przed wyceną poprawek."),

        h2("Optymalizacja GEO w liczbach: dwa badania odpowiedzi AI"),
        p(
          "Mierzę to, zamiast zakładać. We wrześniu 2026 roku wysłałem te same 47 pytań zakupowych do ChatGPT, Perplexity i Google AI Mode i policzyłem każde cytowanie w 141 odpowiedziach. Perplexity cytował 16,7 źródła na odpowiedź, AI Mode 3,7, a ChatGPT 1,6 — to decyduje, czy strona w ogóle może wpłynąć na odpowiedź. Metoda i dane są w ",
          link("badaniu 141 odpowiedzi AI", "/pl/blog/pozycjonowanie-w-ai-badanie"),
          ".",
        ),
        p(
          "W grudniu 2026 roku śledziłem 1331 odpowiedzi pięciu asystentów na 33 pytania kupujących nieruchomości. Strona agencji nieruchomości była najczęściej cytowanym źródłem, użytym w 22% odpowiedzi, ale samą agencję wymieniono tylko w 17%: w 81 odpowiedziach asystent wziął fakty z jej stron z ofertami i polecił kogoś innego. Gemini wymieniał agencję w 25% odpowiedzi, ChatGPT w 6%. Szczegóły są w ",
          link("badaniu 1331 odpowiedzi AI", "/pl/blog/widocznosc-w-ai-nieruchomosci-badanie"),
          ".",
        ),

        h2("Agencja GEO, agencja SEO czy jeden specjalista: kogo zatrudnić"),
        p("GEO sprzedają duże agencje, które dopisały je do pakietów SEO, nowe agencje GEO zbudowane wokół jednego narzędzia i niezależni specjaliści. Dla klienta liczy się nie wielkość wykonawcy, tylko to, kto mierzy i kto zmienia stronę. Większość pracy nad GEO kończy się w kodzie i treści Waszych podstron: dane strukturalne, tekst czytelny dla robotów, fakty napisane wprost. Agencja, która tylko raportuje, i konsultant, który tylko zaleca, zostawiają tę część komuś innemu."),
        p("Pracuję jako jeden specjalista, bez agencji pośrodku: jestem programistą i konsultantem SEO, buduję strony na Next.js i pracuję nad ich widocznością w Google oraz w ChatGPT, Perplexity, Gemini i przeglądach AI. Pracuję na umowę i fakturę, po polsku, angielsku i rosyjsku. Pierwsza rozmowa trwa 15–30 minut i jest bezpłatna."),

        h2("Jak sprawdzić wykonawcę GEO przed zatrudnieniem"),
        p("Te same pytania warto zadać każdemu wykonawcy GEO, także mnie:"),
        li("Czy przed pracą zapisze, jak asystenci odpowiadają na Wasze pytania, i zada te same pytania po zakończeniu?"),
        li("Czy wymieni asystentów, w których sprawdza wyniki, zamiast obiecywać „wejście do ChatGPT” w ogóle?"),
        li("Czy pracuje na stronie i na źródłach zewnętrznych — profilach, katalogach, opiniach — bo same zmiany na stronie nie wystarczą?"),
        li("Czy nie obiecuje pierwszego miejsca w odpowiedzi, skoro kolejność wymienień ustala asystent?"),
        li("Czy oddziela przygotowanie strony od poprawiania danych i wycenia je osobno?"),

        h2("GEO pozycjonowanie w Warszawie i zdalnie w całej Polsce"),
        p("Pracuję z Warszawy i spotykam się z klientami na miejscu w Warszawie i okolicach, a z resztą Polski i z zagranicą pracuję zdalnie. Dla firmy lokalnej optymalizacja GEO zaczyna się od pytań z nazwą miasta i dzielnicy, które klienci zadają asystentom, od wizytówki Google i od katalogów, z których asystenci biorą dane o firmach w Warszawie. Dla firmy, która sprzedaje w całym kraju albo za granicą, pytania i źródła są inne dla każdego rynku i języka."),

        h2("Optymalizacja pod AI w e-commerce, finansach i B2B"),
        p("Mechanizm jest wszędzie ten sam, ale źródła, na których opierają się asystenci, są różne. W e-commerce porównują sklepy na faktach — asortyment, ceny, dostawa, zwroty, opinie — i te fakty muszą być w opisach kategorii i danych strukturalnych produktów, a nie tylko w filtrach katalogu. W bankach i firmach finansowych odpowiedzi o oprocentowaniu i warunkach powstają z oficjalnych stron, danych nadzoru i dużych porównywarek, więc strona potrzebuje dokładnych, datowanych warunków, zgodnych z nimi. W B2B asystenci wymieniają firmy, które widzą w kilku niezależnych miejscach: studia przypadków z liczbami, katalogi branżowe, profile, artykuły i wystąpienia. Audyt pokazuje, z których z tych źródeł korzystają asystenci w Waszej branży."),

        h2("GEO, AEO i AI SEO: jak łączą się powiązane usługi"),
        p(
          "Cztery usługi powyżej dotyczą tego, czy jesteście wymienieni i poprawnie opisani. Na które pytania odpowiadają Wasze podstrony i czy to Wasze sformułowanie trafia do odpowiedzi w Google, to ",
          link("pozycjonowanie w AI (AEO)", "/pl/oferty/pozycjonowanie-w-ai-i-chatgpt"),
          ". Jeśli pozycje w Google i odpowiedzi AI mają być jedną stałą pracą, są ",
          link("usługi AI SEO", "/pl/oferty/uslugi-ai-seo"),
          "; dla samego ChatGPT i dla każdego modelu mierzonego osobno — ",
          link("pozycjonowanie w ChatGPT", "/pl/oferty/pozycjonowanie-w-chatgpt"),
          " i ",
          link("LLM SEO", "/pl/oferty/llm-seo"),
          ". Różnicę między GEO a SEO opisuję z danymi w artykule ",
          link("GEO a SEO", "/pl/blog/geo-vs-seo-roznice"),
          ", a sam termin w artykule ",
          link("GEO — co to jest", "/pl/blog/geo-co-to-jest"),
          ".",
        ),

        h2("Granice optymalizacji GEO: wyniki, których nikt nie zagwarantuje"),
        p("Nikt nie zagwarantuje, co powie asystent. Odpowiedzi różnią się między uruchomieniami, zmieniają się w czasie i zależą od sformułowania, języka i tego, czy asystent w ogóle wyszukiwał. Nie ma też stałego terminu poprawek: zmiany w źródłach działają po ponownym odwiedzeniu przez roboty, zwykle po tygodniach, a twierdzenia z danych treningowych mogą się nie zmienić w tym kwartale. GEO nie zastępuje też pracy nad wyszukiwarką: widoczność w AI stoi na tej samej technicznej podstawie co Google, więc jeśli strona nie jest zaindeksowana albo wolno się ładuje, nie ma na czym budować."),

        h2("Ile kosztuje optymalizacja GEO"),
        li("Audyt GEO — co asystenci mówią o Was na pytania Waszych klientów, zapisane: od 1000 zł."),
        li("Poprawa błędnych informacji w odpowiedziach AI: od 3500 zł."),
        li("Przygotowanie strony do wyszukiwania AI: od 3500 zł."),
        li("Monitoring marki w AI na tych samych pytaniach co miesiąc: od 1000 zł miesięcznie."),
        p(
          "Każda usługa ma własną stronę z ceną i tym, od czego zależy. Nie ma jednego pakietu, bo te cztery prace są od siebie różne. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Optymalizacja GEO: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje optymalizacja GEO?", "Audyt GEO kosztuje od 1000 zł, poprawa błędnych informacji albo przygotowanie strony do wyszukiwania AI od 3500 zł, a comiesięczny monitoring od 1000 zł miesięcznie. Opiszcie swoją firmę, a powiem, której z tych usług potrzebujecie, i podam stałą cenę."],
          ["Od której z czterech usług GEO zacząć?", "Od audytu, chyba że już wiecie, co jest nie tak i skąd to się bierze. To najtańsza z czterech usług i ona rozstrzyga resztę, łącznie z tym, że może na razie nic nie trzeba robić."],
          ["Kto zajmuje się widocznością firmy w asystentach AI i wyszukiwaniu generatywnym?", "Duże agencje SEO z ofertą GEO, agencje GEO i niezależni specjaliści. Ja jestem w tej ostatniej grupie: mierzę, co ChatGPT, Perplexity, Gemini i przeglądy AI w Google mówią o firmie, i sam zmieniam stronę oraz jej źródła, bez agencji pośrodku."],
          ["Czy optymalizacja GEO poprawi pozycje w Google?", "Nie bezpośrednio. Część pracy pokrywa się z technicznym SEO — dane strukturalne, jasne fakty, usuwanie nieaktualnych informacji — i pomaga w wyszukiwarce, ale GEO dotyczy tego, co mówią asystenci, a to działa inaczej. Jeśli celem są pozycje, właściwą usługą jest stałe pozycjonowanie i powiem, której sytuacja wymaga."],
          ["Czy GEO to to samo co AEO?", "Częściowo się pokrywają. GEO dotyczy wymienienia i poprawnego opisu w odpowiedziach, które asystenci piszą z wielu źródeł; AEO — tego, żeby to Wasza podstrona była cytowana bezpośrednio przez wyszukiwarkę. Obie zaczynają się od tej samej pracy na stronie."],
          ["Czy potrzebujemy GEO, jeśli SEO już mamy dobre?", "Możliwe, że nie. Strony z dobrą techniczną podstawą często już pojawiają się w odpowiedziach AI, a wtedy ważniejsza jest poprawność niż widoczność, co jest mniejszą pracą. Audyt pokaże, jak jest u Was."],
          ["Ile trwa, zanim optymalizacja GEO da efekty?", "Poprawki w źródłach na żywo zwykle widać po kolejnym odwiedzeniu przez roboty, w ciągu tygodni. Praca nad widocznością na stronie i w źródłach zewnętrznych trwa miesiące, a twierdzenia z danych treningowych zmieniają się dopiero po ponownym trenowaniu modelu. Monitoring na tych samych pytaniach pokazuje, kiedy odpowiedzi się ruszają."],
          ["Czy możemy zrobić optymalizację GEO sami?", "W dużej części tak. Metoda audytu, kolejność poprawek i comiesięczny pomiar są opisane w moich artykułach, a część klientów wdrożyła zmiany sama na podstawie raportów. Najtrudniejsze w pojedynkę są dane strukturalne i wiedza, które błędy warto ścigać."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów optymalizację GEO: co mi wysłać"),
        p(
          "Wyślijcie adres strony, pytania, które klienci zadają przed kontaktem, kraje i języki, w których sprzedajecie, oraz to, co widzieliście w ChatGPT lub innych asystentach na swój temat, jeśli cokolwiek. Odpowiem, której z czterech usług potrzebujecie, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
