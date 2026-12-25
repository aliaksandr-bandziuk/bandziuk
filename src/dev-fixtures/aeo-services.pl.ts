// Landing page fixture: Pozycjonowanie w AI (AEO) (PL),
// /pl/oferty/pozycjonowanie-w-ai-i-chatgpt (Sanity _id singlepage-answer-engine-optimization.pl).
// Rewrite of the old-template page on the landing template, same address. AEO = being the
// answer quoted for a question; the GEO hub (/pl/oferty/ai-seo-and-geo-optymalizacja) = being
// named and described correctly.
// Demand: research/dataforseo/aeo-demand.* (23.12.2026): pozycjonowanie ai 390, pozycjonowanie
// w ai 320, pozycjonowanie pod ai 50, pozycjonowanie stron ai 50, aeo seo 90; PAA «Jak nazywa
// się pozycjonowanie w AI?»; GSC «pozycjonowanie ai warszawa» landed on /pl at 37 → Warsaw H2.
// «pozycjonowanie w ChatGPT» stays with /pl/oferty/pozycjonowanie-w-chatgpt.
// Prices agreed 23.12: audit from 1000 zł, page work from 3500 zł, monitoring from 1000 zł/month.
// Facts as in aeo-services.en.ts.
import { p, h2, li, link, k } from "./pt";

export const aeoServicesPl = {
  lang: "pl",
  group: "answer-engine-optimization",
  slug: "pozycjonowanie-w-ai-i-chatgpt",
  parentPath: ["oferty"],
  pageType: "service",
  title: "Pozycjonowanie w AI (AEO)",
  heading: "Pozycjonowanie w AI (AEO): Wasze odpowiedzi cytowane w Google AI Overviews i ChatGPT",
  excerpt:
    "Pozycjonowanie w AI w wersji AEO: ustalam pytania, które zadają Wasi klienci, daję każdemu podstronę z odpowiedzią w pierwszym zdaniu i mierzę, czy Google AI Overviews, ChatGPT, Perplexity i Gemini cytują Wasze sformułowanie. Bez agencji pośrodku.",
  seo: {
    metaTitle: "Pozycjonowanie AI i optymalizacja AEO | Warszawa",
    metaDescription:
      "Pozycjonowanie w AI: mapa pytań klientów, podstrony z odpowiedzią w pierwszym zdaniu i pomiar cytowań w AI Overviews, ChatGPT i Perplexity. Od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Audyt AEO od 1000 zł", "AI Overviews, ChatGPT, Perplexity, Gemini", "Odpowiedź w ciągu dnia roboczego"],
  heroPhonePoints: ["Pytanie na mapie", "Odpowiedź w jednym zdaniu", "Cytowani jako odpowiedź", "Pomiar przed i po"],
  heroVisual: "answer",
  heroAnswer: {
    label: "Odpowiedź AI · ilustracja",
    question: "Ile trwa wymiana instalacji elektrycznej w mieszkaniu dwupokojowym?",
    answer:
      "Zwykle kilka dni. Jak wyjaśnia *Iskra Elektro* na stronie z cennikiem, praca zaczyna się od pisemnych oględzin, a czas zależy od tego, czy trzeba kuć ściany i ile nowych obwodów dochodzi.",
    sources: [
      { _key: "s1", name: "iskra-elektro.example", ours: true },
      { _key: "s2", name: "Forum o remontach" },
      { _key: "s3", name: "Poradnik stowarzyszenia elektryków" },
    ],
    note: "Ilustracja z fikcyjną firmą: jej podstrona ma pytanie w nagłówku i odpowiedź w następnym zdaniu, więc asystent ją cytuje.",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt AEO: mapa pytań i zapisany punkt wyjścia w AI Overviews, ChatGPT i Perplexity", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Optymalizacja AEO podstron: jedna podstrona na pytanie, odpowiedzi pisane do cytowania", price: 3500, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Monitoring AEO: te same pytania co miesiąc", price: 1000, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Pozycjonowanie w AI: co obejmuje praca",
      answer: "Pozycjonowanie w AI w wersji AEO obejmuje sześć prac: mapę pytań, które zadają Wasi klienci, jedną podstronę-właściciela dla każdego pytania, odpowiedzi pisane tak, żeby dało się je zacytować, dane strukturalne, które je powtarzają, zapisany punkt wyjścia w Google AI Overviews, ChatGPT i Perplexity oraz te same pytania zadane ponownie po zmianach. Audyt AEO kosztuje od 1000 zł, praca na podstronach od 3500 zł, monitoring od 1000 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "search", title: "Mapa pytań", text: "Z Search Console, „Podobnych pytań” i zapytań do asystentów" },
        { _key: k("o"), iconName: "file-text", title: "Jedna podstrona na pytanie", text: "Bez dwóch podstron walczących o tę samą odpowiedź" },
        { _key: k("o"), iconName: "message-circle", title: "Odpowiedzi do zacytowania", text: "Odpowiedź w zdaniu po nagłówku" },
        { _key: k("o"), iconName: "code", title: "Dane strukturalne", text: "Znaczniki powtarzające to, co jest na stronie" },
        { _key: k("o"), iconName: "activity", title: "Punkt wyjścia", text: "Każde pytanie zadane i zapisane przed pracą" },
        { _key: k("o"), iconName: "trending-up", title: "Pomiar po zmianach", text: "Cytowani czy nie, osobno dla pytania i silnika" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt AEO", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Optymalizacja AEO podstron", value: "od 3500 zł", note: "projekt jednorazowy", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony, na których każda odpowiedź jest napisana do cytowania",
      subtitle:
        "Na tych stronach pytania klientów są nagłówkami, a odpowiedzi padają w następnym zdaniu. Moja własna strona ma ponad tysiąc podstron w trzech językach i cytuje ją Bing Copilot. Przewodnik po rezydencji porównuje dwanaście krajów na podstawie ponad 450 źródeł i przynosi zapytania z wyszukiwania AI. Strona konsultantki to 153 podstrony pisane pod cytowanie przez asystentów, a platforma nieruchomości w pięciu językach rośnie bez ani jednego kupionego linku.",
      picks: [
        "develop-and-optimize-a-personal-website-with-seo",
        "residency-by-investment-guide-with-sourced-figures",
        "consultant-website-design-retail-analytics",
        "build-and-optimize-a-multilingual-real-estate-platform",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania w AI",
      subtitle: "W ciągu dnia roboczego dostajecie listę pytań, które sprawdziłbym najpierw w AI Overviews, ChatGPT i Perplexity, oraz stałą cenę.",
      contextLabel: "Nazwa firmy lub strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i dostań wycenę",
      note: "Albo napiszcie na WhatsApp — ten sam czas odpowiedzi.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Czego potrzebujecie najpierw?", options: ["Znaleźć pytania warte odpowiedzi", "Trafić z odpowiedziami do AI Overviews", "Wiedzieć, gdzie jesteśmy cytowani", "Jeszcze nie wiem"] },
        { _key: k("z"), question: "Gdzie są Wasi klienci?", options: ["W jednym mieście", "W całej Polsce", "W kilku krajach"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem w AI w wersji AEO, czyli answer engine optimization: sprawiam, że to Wasza podstrona jest cytowana przez Google AI Overviews, tryb AI, ChatGPT, Perplexity i Gemini, gdy ktoś zadaje pytanie, na które znacie odpowiedź. Sam ustalam pytania, sam przepisuję podstrony i zapisuję, które odpowiedzi Was cytują przed zmianami i po nich."),

        h2("Pozycjonowanie AI: Wasze sformułowanie jako odpowiedź w Google i u asystentów"),
        p("Coraz więcej pytań dostaje odpowiedź na stronie wyników albo w czacie, zanim ktokolwiek kliknie. Odpowiedź powstaje z kilku źródeł, a jedno z nich zwykle jest cytowane niemal słowo w słowo. AEO to praca nad tym, żeby być tym źródłem: pytanie klienta jako nagłówek na Waszej stronie i odpowiedź w następnym zdaniu, którą wyszukiwarka może wziąć bez przepisywania."),
        p("To węższe niż SEO i konkretniejsze niż „widoczność w AI”. Jednostką pracy jest jedno pytanie. Dla każdego jest podstrona, która je zajmuje, zdanie, które na nie odpowiada, i zapis, czy silniki to zdanie cytują. Na pytanie z wyników Google „Jak nazywa się pozycjonowanie w AI?” odpowiedź brzmi: AEO, GEO albo AI SEO, zależnie od tego, czy chodzi o bycie odpowiedzią, bycie wymienionym, czy o całą widoczność w Google i AI naraz."),
        p("Jedna uwaga porządkowa: skrót AEO oznacza w Polsce także status celny upoważnionego przedsiębiorcy. Tutaj chodzi wyłącznie o optymalizację pod silniki odpowiedzi."),

        h2("AEO, GEO i SEO: która z trzech usług jest potrzebna Waszej firmie"),
        p("Te trzy nazwy bywają sprzedawane jako jedno, a mierzą różne wyniki. SEO doprowadza podstronę na pozycję, którą ktoś klika, i liczy pozycje oraz kliknięcia. AEO sprawia, że Wasze sformułowanie staje się odpowiedzią, i liczy pytania, w których cytowana jest Wasza strona. GEO sprawia, że asystent wymienia Waszą firmę i opisuje ją poprawnie, i liczy wzmianki oraz fakty, które o Was podaje."),
        li("Klienci pytają, jak, ile, jak długo albo co wybrać: zacznijcie od AEO na tej stronie."),
        li("Asystenci Was nie wymieniają albo opisują błędnie: zacznijcie od ", link("optymalizacji GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"), "."),
        li("Chcecie pozycji w Google i odpowiedzi AI jako jednej stałej pracy: zobaczcie ", link("usługi AI SEO", "/pl/oferty/uslugi-ai-seo"), "."),
        li("Chodzi Wam konkretnie o to, żeby ChatGPT polecał Waszą firmę: zobaczcie ", link("pozycjonowanie w ChatGPT", "/pl/oferty/pozycjonowanie-w-chatgpt"), "."),
        p(
          "Szersze porównanie z wytycznymi Google i jednym pytaniem sprawdzonym w trzech wyszukiwarkach jest w artykule ",
          link("SEO, GEO i AEO: czym się różnią", "/pl/blog/geo-vs-seo-roznice"),
          ", a samo pojęcie w tekście ",
          link("AEO: answer engine optimization", "/pl/blog/aeo-answer-engine-optimization"),
          ".",
        ),

        h2("Jak AI Overviews, ChatGPT i Perplexity wybierają odpowiedź do zacytowania"),
        p(
          "Silniki różnią się liczbą źródeł, a to decyduje, ile może zrobić jedna podstrona. We wrześniu 2026 roku zadałem te same 47 pytań zakupowych ChatGPT, Perplexity i trybowi AI w Google i policzyłem wszystkie cytowania w 141 odpowiedziach: Perplexity cytował średnio 16,7 źródła na odpowiedź, tryb AI 3,7, a ChatGPT 1,6. Przy szesnastu źródłach jest miejsce dla strony specjalisty; przy jednym lub dwóch cytowana jest ta strona, która odpowiedziała najprościej. Metoda i dane są w ",
          link("badaniu 141 odpowiedzi AI", "/pl/blog/pozycjonowanie-w-ai-badanie"),
          ".",
        ),
        p("Cytowane strony łączy coś prostego do opisania i powolnego do zbudowania: pytanie jest na stronie w słowach, których używają ludzie, odpowiedź pada najpierw i jest zrozumiała sama w sobie, fakty są konkretne i mają datę, a stronę da się przeczytać bez uruchamiania skryptów. Podstrona, która wspomina temat w czwartym akapicie, po wstępie o firmie, rzadko bywa cytowana."),

        h2("Mapa pytań do pozycjonowania w AI: Search Console, „Podobne pytania” i zapytania do asystentów"),
        p("Praca zaczyna się od pytań, nie od podstron. Zbieram je z czterech miejsc:"),
        li("Search Console: zapytania, które już dają wyświetlenia, zwłaszcza długie, wpisane jako pytania."),
        li("Sekcja „Podobne pytania” i podobne wyszukiwania w Google dla Waszych głównych usług."),
        li("Pytania, które klienci zadają ChatGPT, Perplexity i Gemini w Waszej branży, zadane i zapisane."),
        li("Wasza skrzynka i telefony: to, o co klienci pytają przed zakupem, zwykle wpisali najpierw w wyszukiwarkę."),
        p("Każde pytanie dostaje jedną podstronę-właściciela. Dwie podstrony odpowiadające na to samo pytanie konkurują ze sobą i żadna nie jest cytowana, więc mapa decyduje też, które podstrony połączyć, a które pytania dostają nową podstronę."),

        h2("Optymalizacja AEO podstrony: pytanie w nagłówku, odpowiedź w następnym zdaniu"),
        p("Przykład z tej witryny, bo jest najczytelniejszy. Polska strona audytu SEO miała nagłówek „Ile kosztuje audyt SEO?” i nie zawierała żadnej ceny. Kwota była na stronie z cennikiem. Podstrona była widoczna na to pytanie i nie potrafiła na nie odpowiedzieć, więc nikt jej nie cytował."),
        p("Naprawa jest nieefektowna i to właśnie jest większość AEO. Pytanie zostaje nagłówkiem, w słowach, których używają ludzie. Odpowiedź pada w następnym zdaniu, z liczbą i datą, na którą była prawdziwa. Szczegóły, wyjątki i uzasadnienie idą potem. Jeśli są dane strukturalne, powtarzają te same fakty, więc silnik czytający znaczniki i silnik czytający tekst znajdują tę samą odpowiedź."),
        p("Czym to nie jest: doklejaniem sekcji z pytaniami na dole każdej podstrony. Od 7 maja 2026 roku Google nie pokazuje wyników rozszerzonych FAQ żadnej stronie, a pytania, których nikt nie zadaje, z odpowiedziami, których nikt nie czyta, tylko wydłużają stronę."),

        h2("Pozycjonowanie w Google AI Overviews i trybie AI: co mówi sam Google"),
        p(
          "Własny ",
          link("przewodnik Google o optymalizacji pod funkcje generatywnej AI", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"),
          " nie zawiera tajemnic. Żeby pojawić się w AI Overviews albo w trybie AI, podstrona musi być zaindeksowana i móc wyświetlać się w wyszukiwarce z fragmentem. Pliki LLMS.txt i inne specjalne znaczniki nie są potrzebne, dane strukturalne nie są wymagane i nie ma specjalnego schematu. Z punktu widzenia Google optymalizacja pod generatywne wyszukiwanie to „nadal SEO”.",
        ),
        p("W praktyce AEO dla Google stoi na zwykłym technicznym SEO: podstrona niezaindeksowana albo zablokowana dla fragmentów nie zostanie zacytowana, nawet z najlepszą odpowiedzią. Dane strukturalne dodaję tylko tam, gdzie powtarzają fakty już napisane na stronie, bo pomagają je odczytać innym silnikom, a nie dlatego, że wymaga ich Google. ChatGPT i Perplexity czytają strony własnymi robotami i przez partnerów wyszukiwania, więc strona, która je blokuje albo pokazuje tekst dopiero po uruchomieniu JavaScriptu, jest dla nich niewidoczna."),

        h2("Pozycjonowanie AI w Warszawie i zdalnie w całej Polsce"),
        p("Pracuję z Warszawy i spotykam się z klientami na miejscu w Warszawie i okolicach, a z resztą Polski i z zagranicą pracuję zdalnie. Dla firmy lokalnej mapa pytań zaczyna się od pytań z nazwą miasta albo dzielnicy, na przykład „ile kosztuje przegląd klimatyzacji na Mokotowie”, bo właśnie takie pytania asystenci i AI Overviews dostają od klientów z okolicy. Odpowiedź na nie musi stać na podstronie usługi w tym mieście, z ceną, czasem i obszarem dojazdu podanymi wprost."),

        h2("Agencja AEO czy konsultant: kogo zatrudnić do pozycjonowania pod AI"),
        p("Pozycjonowanie pod AI oferują agencje SEO, które dodały je do pakietów, agencje zbudowane wokół narzędzi do widoczności w AI i niezależni konsultanci. Użyteczna różnica to nie wielkość, tylko to, czy ta sama osoba ustala pytania, zmienia podstrony i mierzy wynik. Większość pracy kończy się w tekście i kodzie Waszej strony, a raport, który tylko wymienia pytania, zostawia tę część Wam."),
        p("Zanim kogoś zatrudnicie, także mnie, poproście o pokazanie punktu wyjścia, który zapisze, silników, w których będzie sprawdzał wyniki, sposobu przypisania pytania do podstrony i tego, co zaraportuje przy pytaniach, które się nie ruszyły. Kto gwarantuje miejsce w AI Overviews, obiecuje coś, czego nikt nie kontroluje."),

        h2("Pozycjonowanie w AI czy poprawa błędnych danych: jak wybrać usługę"),
        li("Asystenci opisują Waszą firmę błędnie — nieaktualne ceny, usługi, z których zrezygnowaliście: to ", link("poprawa błędnych danych w AI", "/pl/oferty/poprawa-blednych-danych-w-ai"), ", naprawiana przy źródle, które czytają."),
        li("Strony nie da się przeczytać bez JavaScriptu albo fakty nie są nigdzie podane: najpierw idzie ", link("przygotowanie strony do wyszukiwania AI", "/pl/oferty/przygotowanie-strony-do-wyszukiwania-ai"), "."),
        li("Nie wiecie jeszcze, co asystenci w ogóle o Was mówią: tańszym pierwszym krokiem jest ", link("audyt widoczności w AI", "/pl/oferty/audyt-widocznosci-w-ai"), "."),
        p("AEO jest warstwą nad tym wszystkim: które pytania zamierzacie zająć i czy to Wasze sformułowanie zostanie zacytowane."),

        h2("Pomiar efektów pozycjonowania w AI: pytania, w których cytowana jest Wasza strona"),
        p("Przed zmianami każde pytanie z mapy zadaję w Google, ChatGPT i Perplexity, a odpowiedzi zapisuję: czy pojawia się AI Overview, z jakich źródeł korzysta, czy jest wśród nich Wasza podstrona. Po ponownym zeskanowaniu stron zadaję te same pytania jeszcze raz i zapisuję zmianę przy każdym z nich, łącznie z tymi, które się nie ruszyły."),
        p("W klasycznym Google efekt widać w ciągu tygodni od ponownego zeskanowania. U asystentów wolniej i mniej przewidywalnie: odpowiedzi z wyszukiwania na żywo potrafią zmienić się w kilka dni, a te z danych treningowych dopiero po przetrenowaniu modelu. Comiesięczny monitoring na tych samych pytaniach pokazuje, z którym przypadkiem macie do czynienia."),

        h2("Ile kosztuje pozycjonowanie w AI"),
        li("Audyt AEO — mapa pytań i zapisany punkt wyjścia w AI Overviews, ChatGPT i Perplexity: od 1000 zł."),
        li("Optymalizacja AEO podstron — jedna podstrona-właściciel na pytanie, odpowiedzi i dane strukturalne: od 3500 zł."),
        li("Monitoring AEO na tych samych pytaniach co miesiąc: od 1000 zł miesięcznie."),
        p(
          "Pracę na podstronach wyceniam po mapie pytań, jako stałą kwotę, nie widełki. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie w AI (AEO): najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie w AI?", "Audyt AEO z mapą pytań i zapisanym punktem wyjścia kosztuje od 1000 zł, optymalizacja podstron od 3500 zł, a monitoring tych samych pytań od 1000 zł miesięcznie. Po mapie pytań podaję stałą cenę pracy na podstronach."],
          ["Jak nazywa się pozycjonowanie w AI?", "Zależnie od celu: AEO (answer engine optimization), gdy chodzi o bycie cytowaną odpowiedzią na pytanie, GEO (generative engine optimization), gdy chodzi o to, żeby asystent wymieniał i poprawnie opisywał firmę, i AI SEO, gdy obie rzeczy idą razem z pozycjonowaniem w Google."],
          ["Czy AEO to ten sam skrót co status celny AEO?", "Nie. Status celny upoważnionego przedsiębiorcy (Authorised Economic Operator) nie ma nic wspólnego z tą usługą. Tutaj AEO to answer engine optimization, czyli optymalizacja pod silniki odpowiedzi."],
          ["Czy pozycjonowanie w AI zastąpi klasyczne SEO?", "Nie. Google pisze, że podstrona musi być zaindeksowana i móc wyświetlać się z fragmentem, żeby pojawić się w AI Overviews i trybie AI, i nazywa optymalizację pod generatywne wyszukiwanie „nadal SEO”. AEO stoi na SEO i decyduje, na które pytania i jak odpowiadają Wasze podstrony."],
          ["Czy potrzebuję AEO, skoro robię już SEO?", "Jeśli klienci przed zakupem pytają, ile, jak długo albo co wybrać, a Wasze podstrony nie odpowiadają na to w pierwszym zdaniu, tak. Jeśli SEO już to obejmuje, audyt to pokaże i wtedy wystarczy monitoring."],
          ["Jak wygląda przykład pozycjonowania pod odpowiedzi AI?", "Podstrona z nagłówkiem „Ile kosztuje audyt SEO?” i bez ceny była widoczna na to pytanie, ale nikt jej nie cytował. Z ceną i datą w zdaniu po nagłówku stała się podstroną, którą silnik może zacytować. Tak wygląda większość pracy AEO."],
          ["Które silniki odpowiedzi obejmuje praca?", "Google AI Overviews i tryb AI, „Podobne pytania”, ChatGPT, Perplexity i Gemini. Każdy sprawdzam osobno, bo korzystają z różnej liczby źródeł i cytują inaczej."],
          ["Po jakim czasie widać efekty pozycjonowania w AI?", "W Google — tygodnie od ponownego zeskanowania podstron. U asystentów zależy to od tego, czy odpowiedź powstaje z wyszukiwania na żywo, które potrafi zmienić się w kilka dni, czy z danych treningowych, które zmieniają się dopiero po przetrenowaniu modelu."],
          ["Czy gwarantujesz obecność w AI Overviews?", "Nie i nikt nie może. Odpowiedź zapada osobno dla każdego zapytania i różni się między przebiegami. Kontrolować można to, czy podstrona odpowiada na pytanie w formie, którą da się zacytować, i czy wynik jest mierzony, a nie zakładany."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie w AI: co mi wysłać"),
        p(
          "Wyślijcie adres strony, pytania, które klienci zadają, zanim się z kimkolwiek skontaktują, oraz miasta lub kraje, w których sprzedajecie. Odpiszę z listą pytań, które sprawdziłbym najpierw, i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
