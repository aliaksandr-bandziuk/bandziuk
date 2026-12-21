// Service page fixture: Audyt SEO strony internetowej (PL), group «seo-audit».
// Rewrite of the existing old-template service page on the landing template,
// same address /pl/oferty/audyt-seo-strony-internetowej.
// Semantic core: research/pseo/core.csv — audyt seo 9,900 (H1, metaTitle,
// intro, several H2, FAQ; marked «переформулировать»), audyt strony
// internetowej 880 (H2, FAQ), audyt seo warszawa 170 (one sentence in the
// process H2: the page serves Warsaw and remote clients; city pages are a
// separate decision).
// Kept from the old page (all keyword H2s): kiedy audyt jest pierwszym
// krokiem; elementy strony (technical, widoczność, struktura i treści,
// konkurencja → four H2s); materiały po audycie; granice audytu; audyt vs
// raport z narzędzia; cena; dla kogo; proces; FAQ (3 old questions).
// Added: AI search checks (GEO, AEO). Removed: the banned wording (owner’s rule), the
// two forms, the yes/no table (now a list).
// Prices: /pl/cennik — audyt od 1000 zł, stałe pozycjonowanie od 3500 zł/mies.
import { p, h2, li, ol, link, k } from "./pt";

export const seoAuditPl = {
  lang: "pl",
  group: "seo-audit",
  slug: "audyt-seo-strony-internetowej",
  parentPath: ["oferty"],
  pageType: "service",
  title: "Audyt SEO strony internetowej",
  heading: "Audyt SEO strony internetowej: błędy techniczne, treści, konkurencja i widoczność w AI",
  excerpt:
    "Audyt SEO pokazuje, co blokuje stronę w Google i w odpowiedziach AI, które podstrony mają potencjał i co poprawić najpierw. Robię go sam, ręcznie, za stałą cenę od 1000 zł, a Ty zostajesz z listą działań w kolejności, którą wdrożysz ze mną albo beze mnie.",
  seo: {
    metaTitle: "Audyt SEO strony internetowej od 1000 zł | Bandziuk",
    metaDescription:
      "Audyt SEO strony od 1000 zł jednorazowo: błędy techniczne, treści i frazy, konkurencja, ChatGPT i Przegląd od AI. Na koniec lista działań w kolejności.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Audyt od 1000 zł", "Google + ChatGPT, Perplexity, Gemini", "Ręcznie, nie z narzędzia"],
  heroPhonePoints: ["Indeksacja", "Szybkość", "Frazy", "Odpowiedzi AI"],
  heroVisual: "serp",
  heroSerp: {
    query: "hydraulik Wrocław awaria",
    brand: "Hydro-Serwis Krzyki",
    category: "Hydraulik",
    status: "Otwarte całą dobę",
    actions: ["Zadzwoń", "Witryna", "Trasa"],
    other: "Kanal-Fix",
    otherCategory: "Hydraulik",
    question: "Kto we Wrocławiu naprawi pękniętą rurę dziś w nocy?",
    intro: "Hydro-Serwis Krzyki pisze na stronie:",
    quote: "„awarie rur i przecieki usuwamy tej samej nocy na Krzykach i Fabrycznej, dojazd bez czekania do rana”",
    source: "hydro-krzyki.example › awarie",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony internetowej z listą działań w kolejności", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Stałe pozycjonowanie po audycie: poprawki, treści i miesięczne raporty", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie elementy strony sprawdza audyt SEO?",
      answer: "Audyt SEO obejmuje SEO techniczne i indeksację, szybkość i Core Web Vitals, treści i intencję wyszukiwania, potencjał fraz, konkurencję oraz to, jak stronę widzą ChatGPT, Perplexity i Przegląd od AI w Google. Kończy się listą działań w kolejności. Audyt kosztuje od 1000 zł jednorazowo; stałe pozycjonowanie po nim, jeśli go chcesz, od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "file-search", title: "SEO techniczne i indeksacja", text: "Co Google skanuje, indeksuje i pomija, i dlaczego" },
        { _key: k("o"), iconName: "gauge", title: "Szybkość i Core Web Vitals", text: "Na telefonach, na podstronach, które przynoszą zapytania" },
        { _key: k("o"), iconName: "file-text", title: "Treści i intencja wyszukiwania", text: "Podstrony, które ze sobą konkurują albo odpowiadają nie na to pytanie" },
        { _key: k("o"), iconName: "search", title: "Frazy i potencjał", text: "Zapytania Twoich klientów z prawdziwą liczbą wyszukiwań" },
        { _key: k("o"), iconName: "target", title: "Konkurencja", text: "Kto jest wyżej i co robi inaczej" },
        { _key: k("o"), iconName: "sparkles", title: "Wyszukiwanie AI: GEO i AEO", text: "Czy ChatGPT, Perplexity i Przegląd od AI Cię wymieniają" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony internetowej", value: "od 1000 zł", note: "jednorazowo, lista działań w kolejności", highlight: true },
        { _key: k("r"), label: "Stałe pozycjonowanie po audycie", value: "od 3500 zł / mies.", note: "opcjonalnie" },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio audytów SEO: strony, na których praca zaczęła się od audytu",
      subtitle:
        "Na każdej z tych stron pierwszym krokiem był audyt, a plan, który po nim nastąpił, wynikał z niego. Strona firmy skanowania 3D nie miała ani przycisku, ani formularza i przez dwa lata nie przyniosła żadnego zapytania; po przebudowie i SEO przynosi ich kilka tygodniowo i jest w top 3 w Polsce na niszowe frazy. Na stronie warszawskiej pracowni felg audyt wykazał, że kliknięcie w numer telefonu nie działało na iPhone’ach, a PageSpeed wynosił około 40; po poprawkach strony mają 90+ i zaczęły przychodzić zapytania z formularza. Strona agencji edukacyjnej urosła z jednego kraju do dziesięciu, a Performance wzrósł z 61 do 91. Platforma nieruchomości na Cyprze w pięciu językach rośnie bez kupowanych linków, a moją własną stronę na Next.js cytuje Bing Copilot.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "auto-repair-seo-and-ux-boost",
        "seo-case-study-education-agency",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "develop-and-optimize-a-personal-website-with-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Zamów audyt SEO swojej strony",
      subtitle: "Wyślij adres strony. W ciągu dnia roboczego odpiszę, co sprawdziłbym najpierw i jaka jest stała cena audytu. Pierwsza rozmowa (15–30 minut) nic nie kosztuje.",
      contextLabel: "Adres strony",
      contextPlaceholder: "https://…",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jaki jest główny problem?", options: ["Strona nie przynosi zapytań", "Spadł ruch z Google", "SEO było robione, ale bez jasnych efektów", "Planuję nową stronę albo migrację"] },
        { _key: k("z"), question: "Czego oczekujesz od audytu?", options: ["Listy poprawek dla programisty", "Decyzji, czy SEO ma sens", "Planu stałego pozycjonowania", "Wiedzy, jak ChatGPT opisuje firmę"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Audyt SEO to ręczny przegląd strony pod kątem jednego pytania: dlaczego nie przynosi ruchu i zapytań, które mogłaby przynosić, i co zmienić najpierw. Każdy audyt robię sam, od skanowania strony po rozmowę o wynikach, za cenę ustaloną przed startem. Dostajesz dokument ze sprawdzonymi przyczynami i kolejnością prac, a nie listę ostrzeżeń z automatu."),

        h2("Kiedy audyt SEO jest najlepszym pierwszym krokiem?"),
        p("Audyt ma największy sens, zanim pieniądze pójdą w treści, linki albo nową stronę. Warto go zrobić, gdy:"),
        li("strona nie generuje zapytań ani leadów, choć firma jest dobra"),
        li("widoczność w Google stoi w miejscu albo spada"),
        li("SEO było robione „kiedyś” i nikt nie potrafi powiedzieć, co zmieniło"),
        li("planujesz nową stronę albo przeniesienie na inną platformę i chcesz zachować to, co już jest wysoko"),
        li("chcesz wiedzieć, co robić najpierw, a co może poczekać"),
        p(
          "Audyt zamienia zgadywanie w decyzję. Jeśli ruch spadł gwałtownie po aktualizacji albo migracji, praca jest węższa i szybsza; opisuję ją na stronie ",
          link("odzyskanie pozycji po spadku ruchu", "/pl/oferty/odzyskanie-pozycji-po-spadku-ruchu"),
          ".",
        ),

        h2("Audyt techniczny SEO: indeksacja, szybkość i struktura strony"),
        p("Część techniczna odpowiada na pytanie, czy Google może znaleźć, przeczytać i uznać za wiarygodne podstrony, które mają być wysoko. Sprawdzam:"),
        li("które podstrony są w indeksie, które są wykluczone i dlaczego: noindex, canonicale, przekierowania, duplikaty, puste podstrony"),
        li("robots.txt, mapę witryny XML i to, czy jej daty mówią Google prawdę"),
        li("strukturę i linki wewnętrzne: ile kliknięć od strony głównej są ważne podstrony i do których nikt nie linkuje"),
        li("szybkość i Core Web Vitals na telefonach, na podstronach, które się liczą, a nie tylko na stronie głównej"),
        li("wersję mobilną, dane strukturalne, hreflang na stronach wielojęzycznych i HTML, który naprawdę wysyła serwer"),
        p(
          "Sprawdzając mapę witryny, często trafiam na ten sam błąd; opisuję go w tekście ",
          link("o znaczniku lastmod w mapie witryny", "/pl/blog/lastmod-w-mapie-witryny"),
          ". Na stronie zbudowanej przez agenta AI lista jest ta sama, z jednym dodatkiem: czy reguły samego agenta pozwalają podstronom zawierać słowa, po których się je znajduje — ",
          link("jak to wyglądało na stronie, której nikt nie sprawdził", "/pl/blog/agent-ai-potrzebuje-specjalisty"),
          ". Kiedy głównym problemem jest szybkość i kod, głębszy przegląd to ",
          link("audyt wydajności i kodu", "/pl/oferty/audyt-wydajnosci-i-kodu"),
          ".",
        ),

        h2("Audyt treści i fraz: intencja wyszukiwania i podstrony, które ze sobą konkurują"),
        p("Najwięcej zmarnowanego budżetu na SEO idzie w poprawną pracę na niewłaściwych podstronach. Część treściowa audytu strony internetowej sprawdza:"),
        li("zapytania, których naprawdę używają Twoi klienci, z liczbą wyszukiwań, i która podstrona powinna na każde odpowiadać"),
        li("podstrony, które walczą ze sobą o tę samą frazę, przez co żadna nie jest wysoko"),
        li("podstrony, które odpowiadają na inne pytanie niż to, które ludzie wpisują"),
        li("luki: usługi, produkty albo pytania z popytem i bez żadnej podstrony"),
        li("tytuły, opisy i nagłówki, które nie mówią, co podstrona oferuje"),
        li("problemy, które kosztują zapytania, gdy klient już jest na stronie: brak widocznego kontaktu, schowany formularz, numer telefonu, który nie otwiera wybierania"),

        h2("Analiza konkurencji w audycie SEO"),
        p("Pozycje są względne, więc audyt patrzy na strony pokazywane zamiast Twojej: które ich podstrony są wysoko na Twoje frazy, jak są zbudowane, co opisują, czego nie ma u Ciebie, i gdzie konkurencja jest na tyle słaba, że da się wygrać. Wynikiem jest krótka lista realnych szans, a nie życzenie, żeby wyprzedzić wszystkich na wszystko. Konkurencja jest nazwana w raporcie i nigdzie indziej."),

        h2("Audyt SEO pod wyszukiwanie AI: ChatGPT, Perplexity, Gemini i Przegląd od AI (GEO, AEO)"),
        p("Część Twoich przyszłych klientów najpierw pyta ChatGPT, Perplexity albo Gemini, a w Google widzi odpowiedź AI nad wynikami. Dlatego w audycie jest osobne sprawdzenie, jak strona wygląda dla wyszukiwania AI. Tę pracę nazywa się GEO (generative engine optimization) i AEO (answer engine optimization). Sprawdzam:"),
        li("czy robots.txt, firewall i CDN wpuszczają roboty wyszukiwarek AI: OAI-SearchBot (wyszukiwanie ChatGPT), PerplexityBot i Googlebot"),
        li("czy główny tekst, ceny i kontakt są w HTML, który wysyła serwer: część robotów AI nie uruchamia JavaScriptu i nie widzi tego, co ładuje się później"),
        li("czy podstrony odpowiadają na pytania klientów w pierwszych zdaniach sekcji, żeby asystent miał co zacytować"),
        li("co ChatGPT, Perplexity i Przegląd od AI odpowiadają na 5–10 głównych pytań Twoich klientów: czy Cię wymieniają, jakie strony cytują, czy nie mylą faktów o firmie"),
        li("czy nazwa, usługi i ceny są takie same na stronie, w wizytówce Google i w katalogach: asystenci składają odpowiedź z kilku źródeł, a sprzeczności ich mylą"),
        p(
          "Wynik to osobna część raportu. Pełny przegląd tego, jak asystenci opisują markę, z monitoringiem, to ",
          link("audyt widoczności w AI", "/pl/oferty/audyt-widocznosci-w-ai"),
          ".",
        ),

        h2("Jakie materiały dostajesz po audycie SEO?"),
        p("Po audycie dostajesz konkrety, które da się wdrożyć, a nie ogólniki:"),
        li("diagnozę głównych problemów, każdy ze sprawdzoną przyczyną i listą podstron, których dotyczy"),
        li("listę działań w kolejności: co najpierw, co później, a czego nie warto robić"),
        li("frazy i podstrony, na których warto się skupić, z uzasadnieniem"),
        li("ocenę, czy SEO w ogóle ma sens w Twoim przypadku"),
        li("rozmowę, na której przechodzimy przez wyniki i Twoje pytania"),
        p("Raport jest napisany dla osoby, która będzie go wdrażać: dla Ciebie, Twojego programisty albo innego specjalisty. Audyt nie zobowiązuje do dalszej współpracy ze mną."),

        h2("Jak wygląda proces audytu SEO krok po kroku?"),
        ol("Krótka rozmowa na start: firma, rynek, co strona ma przynosić."),
        ol("Dostęp do Google Search Console i analityki, jeśli je masz; bez dostępu pracuję na danych publicznych i piszę, czego one nie pokazują."),
        ol("Skanowanie, ręczny przegląd strony i konkurencji, analiza fraz i sprawdzenie widoczności w AI."),
        ol("Raport z priorytetami."),
        ol("Rozmowa o wnioskach i kolejnych krokach."),
        p("Pracuję z Warszawy, więc audyt SEO w Warszawie może skończyć się spotkaniem na żywo, ale większość audytów robię zdalnie dla firm z całej Polski."),

        h2("Czym prawdziwy audyt SEO różni się od raportu z automatycznego narzędzia"),
        p("Raport z narzędzia powstaje w kilka sekund i wylicza wszystkie odstępstwa od uniwersalnej listy, posortowane według skali samego narzędzia. Powie Ci, że osiemdziesiąt obrazków nie ma tekstu alternatywnego, a jeden nagłówek jest nie po kolei. Żaden z tych faktów nie wyjaśnia, dlaczego strona nie przynosi zapytań."),
        p("Prawdziwy audyt idzie od pytania biznesowego wstecz. Sprawdza, jakich zapytań naprawdę używają Twoi klienci, które Twoje podstrony ze sobą konkurują, na co i dlaczego jest wysoko konkurencja oraz które dwie-trzy zmiany dadzą najwięcej. Wynik jest ułożony według wpływu na Twoją sytuację, a nie według koloru ze skanera. Praktyczny test: jeśli dokument mógł powstać bez wiedzy o tym, co i komu sprzedajesz, to jest raport z narzędzia z okładką."),

        h2("Granice audytu SEO: co może pokazać, a czego nie"),
        p("Audyt precyzyjnie odpowiada na wąski zestaw pytań: dlaczego nie są wysoko podstrony, które już masz, które z nich mają potencjał, a które są balastem, co blokuje indeksację i jak wygląda realna kolejność prac."),
        p("Audyt nie potrafi przewidzieć pozycji. Kto dokłada do diagnozy prognozę miejsc w Google, sprzedaje pewność, której nie ma: wyniki zależą od tego, co zrobi konkurencja. Audyt nie zastępuje też samej pracy — daje listę priorytetów, a nie gotową stronę. Kupujesz nim decyzję, a nie wynik. Jeśli wniosek będzie taki, że wyszukiwarka to zły kanał dla Twojej firmy, to też dobry wynik: oszczędza miesiące i budżet, które poszłyby na powolne przekonywanie się o tym."),

        h2("Dla kogo audyt SEO będzie dobrym rozwiązaniem?"),
        p("Dla małej firmy audyt bywa najbardziej opłacalnym wydatkiem na SEO, bo pokazuje, gdzie ograniczony budżet się zwróci. Pasuje, jeśli:"),
        li("chcesz decyzji opartych na danych, a nie na przypuszczeniach"),
        li("nie chcesz płacić za pracę, która niczego nie zmieni"),
        li("planujesz wdrożyć wnioski: sam, z programistą albo ze mną"),
        p("Nie pasuje, jeśli oczekujesz efektów tydzień po raporcie albo nikt nie będzie miał czasu wdrożyć listy."),

        h2("Ile kosztuje audyt SEO?"),
        li("Audyt SEO strony internetowej: od 1000 zł jednorazowo, z listą działań w kolejności i rozmową o wynikach."),
        li("Bezpłatna konsultacja online, 15–30 minut, przed zamówieniem: omawiamy sytuację, mówię, czy audyt ma sens i co by obejmował."),
        li("Stałe pozycjonowanie po audycie, jeśli go chcesz: od 3500 zł miesięcznie."),
        p(
          "Ostateczna cena zależy od wielkości strony i liczby języków i jest ustalana przed startem. Wdrożenie poprawek technicznych w kodzie to osobna praca, opisana na stronie ",
          link("SEO techniczne", "/pl/oferty/seo-techniczne"),
          ". Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Audyt SEO: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Czy mogę zamówić tylko audyt, bez SEO?", "Tak. Audyt jest samodzielną usługą z własną ceną. Listę możesz wdrożyć sam, przekazać programiście albo innemu specjaliście, albo kontynuować ze mną — audyt do niczego nie zobowiązuje."],
          ["Czy dostanę raport PDF?", "Dostaniesz pisemny raport z wnioskami, ich przyczynami, listą podstron i kolejnością prac, a do tego rozmowę, na której przez niego przechodzimy. Układ raportu zależy od strony: mała strona usługowa i duży sklep potrzebują innej głębokości."],
          ["Czy audyt gwarantuje wyniki?", "Nie. Audyt pokazuje, co i w jakiej kolejności zrobić. Wyniki zależą od wdrożenia i od działań konkurencji, a pozycji nikt nie może obiecać z góry."],
          ["Ile kosztuje audyt strony internetowej?", "Od 1000 zł jednorazowo. Ostateczna cena zależy od wielkości strony i liczby języków i jest ustalana przed startem. Pierwsza rozmowa (15–30 minut) jest bezpłatna."],
          ["Czy potrzebujesz dostępu do Google Search Console?", "Bardzo pomaga: pokazuje, które podstrony są w indeksie i na jakie zapytania strona się wyświetla. Bez dostępu pracuję na danych publicznych i zaznaczam, czego one nie pokazują."],
          ["Czy audyt obejmuje ChatGPT i wyszukiwanie AI?", "Tak. Osobna część sprawdza, czy roboty AI mogą czytać stronę, czy podstrony dają asystentom coś do zacytowania i co ChatGPT, Perplexity i Przegląd od AI mówią dziś o Twojej firmie."],
          ["Czy możesz też wdrożyć to, co wykaże audyt?", "Tak, jako osobną pracę: poprawki techniczne w kodzie, zmiany treści albo stałe pozycjonowanie. Decydujesz po przeczytaniu raportu."],
          ["Czy robisz audyt SEO w Warszawie na miejscu?", "Pracuję z Warszawy, więc omówienie wyników może być spotkaniem na żywo. Sam audyt robię zdalnie, dla firm z całej Polski i z zagranicy, po polsku, angielsku albo rosyjsku."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów audyt SEO: co mi wysłać"),
        p(
          "Wyślij adres strony, kilka zdań o tym, co i komu sprzedajesz, na jakie kraje i w jakich językach działasz i co niepokoi Cię najbardziej: brak zapytań, spadek ruchu, planowana migracja. Jeśli możesz, dodaj dostęp do Google Search Console. Odpowiem, co sprawdziłbym najpierw, i podam stałą cenę. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
