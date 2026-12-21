// Landing page fixture: Tworzenie strony dla startupu (PL), group
// «startup-website». Rewrite of the existing old-template page on the
// landing template, same address /pl/strona-dla-startupu.
// Phrases: strona dla startupu, strona internetowa dla startupu, strona
// startupu na Next.js (H1, title, H2, FAQ). No PL design sibling, so the look
// gets one short H2. SaaS pages linked once.
// Kept from the old page: builder as a ceiling, edits without a developer,
// SEO from day one, code the first engineer can take over, languages later;
// all 6 old FAQ questions; every internal link.
// Portfolio facts as in the EN fixture.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const startupWebsitePl = {
  lang: "pl",
  group: "startup-website",
  slug: "strona-dla-startupu",
  title: "Tworzenie strony dla startupu",
  heading: "Tworzenie strony internetowej dla startupu: szybki start i zmiany co tydzień",
  excerpt:
    "Tworzę strony dla startupów na Next.js i headless CMS: uruchomienie w kilka tygodni, edycja przez osobę odpowiedzialną za pozycjonowanie produktu bez wdrożenia, SEO techniczne i gotowość na wyszukiwanie AI od pierwszego dnia oraz repozytorium, które przejmie Wasz pierwszy programista, zamiast budować od nowa.",
  seo: {
    metaTitle: "Strona dla startupu na Next.js i headless CMS | Bandziuk",
    metaDescription:
      "Strona internetowa dla startupu: Next.js i headless CMS, zmiany tekstów bez wdrożenia, SEO i odpowiedzi AI od pierwszego dnia, kod należy do Was. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Next.js · headless CMS", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Publiczna beta", "Zacznij za darmo", "Cennik", "Umów demo"],
  heroVisual: "site",
  heroSite: {
    tone: "navy",
    brand: "Fakturka",
    domain: "fakturka.example",
    nav: ["Produkt", "Cennik", "Pomoc"],
    navCta: "Zacznij za darmo",
    title: "Faktury, które same się rozliczają",
    subline: "Podłącz bank, wystawiaj faktury, zobacz, kto zapłacił. Za darmo, dopóki szukasz pierwszych klientów.",
    phoneLine: "Publiczna beta",
    primary: "Zacznij za darmo",
    secondary: "Umów demo",
    banner: "Nowość: połączenie z bankiem",
    bannerNote: "Zobacz, co zmieniło się w tym tygodniu",
    rows: ["Start | za darmo", "Zespół | za użytkownika"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Landing page albo mała strona startupu na Next.js z headless CMS, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona startupu z sekcjami produktu, cennika i treści, kilkoma językami i integracjami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona startupu?",
      answer: "Strona startupu potrzebuje technologii, którą wybralibyście sami, tekstów i podstron edytowanych w CMS bez wdrożenia, SEO technicznego i danych strukturalnych od pierwszego dnia, pierwszej wersji uruchomionej szybko i gotowej na zmiany, kodu i treści, które należą do Was, oraz struktury językowej gotowej, zanim będzie potrzebna. Landing albo mała strona kosztuje 3000–6000 zł, strona z produktem, cennikiem, treściami, językami i integracjami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "code", title: "Technologia, którą wybralibyście sami", text: "Next.js, React, TypeScript i headless CMS" },
        { _key: k("o"), iconName: "pencil", title: "Teksty zmieniane bez wdrożenia", text: "Edytuje osoba odpowiedzialna za pozycjonowanie produktu" },
        { _key: k("o"), iconName: "search", title: "SEO techniczne od pierwszego dnia", text: "Struktura, metadane, mapa witryny, Core Web Vitals" },
        { _key: k("o"), iconName: "rocket", title: "Szybki start, gotowa na zmiany", text: "Druga wersja bez zaczynania od zera" },
        { _key: k("o"), iconName: "file-lock", title: "Kod i treści należą do Was", text: "Wasze repozytorium, konta i opisane decyzje" },
        { _key: k("o"), iconName: "sparkles", title: "Czytelna dla asystentów AI", text: "Pełny HTML, jasne fakty o produkcie, dane strukturalne" },
      ],
      prices: [
        { _key: k("r"), label: "Landing albo mała strona", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Produkt, cennik, treści, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony produktów i serwisy treściowe zbudowane na wzrost",
      subtitle:
        "Te strony musiały wyjaśnić coś nowego, wystartować bez długiego projektu i rosnąć dalej. Platforma edukacji inwestycyjnej na WordPressie ma kalkulator zysków, kursy wideo ze śledzeniem postępu i quiz na start. Przewodnik po relokacji i rezydencji na Next.js obejmuje 12 krajów i ponad 450 źródeł pierwotnych, a zapytania przychodzą do niego z wyszukiwania AI. Agencja edukacyjna działa na Next.js i Sanity, a zespół edytuje ją sam. Moja własna strona ma ponad 1000 podstron w trzech językach i cytuje ją Bing Copilot, a 153-stronicowa strona konsultantki ma 100 punktów we wszystkich czterech kategoriach PageSpeed.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "investment-platform-with-ai-guided-learning",
        "residency-by-investment-guide-with-sourced-figures",
        "full-multilingual-website-development-and-seo-for-student-services",
        "develop-and-optimize-a-personal-website-with-seo",
        "consultant-website-design-retail-analytics",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla startupu",
      subtitle: "Napiszcie, co budujecie. W ciągu dnia roboczego odpiszę z propozycją podstron na ten etap, technologią i stałą ceną.",
      contextLabel: "Nazwa produktu lub obecna strona",
      contextPlaceholder: "Link albo kilka słów",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Na jakim jesteście etapie?", options: ["Pomysł albo prototyp, bez strony", "Landing z kreatora (Framer, Webflow, Wix)", "Działający produkt, strona nie nadąża", "Zbieramy rundę, potrzebna mocniejsza strona"] },
        { _key: k("z"), question: "Co strona ma robić najpierw?", options: ["Zbierać zapisy albo listę oczekujących", "Umawiać demo", "Wyjaśniać cennik i plany", "Być widoczna w Google i odpowiedziach AI"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony dla założycieli startupów i małych zespołów: sam projektuję i programuję stronę na Next.js z headless CMS, ustawiam SEO i oddaję repozytorium i edytor, z którymi zespół poradzi sobie beze mnie, za cenę ustaloną przed startem prac. Startupy mają problem ze stroną, którego nie mają dojrzałe firmy: to, co strona opisuje, ciągle się zmienia. Pozycjonowanie produktu przepisuje się po rozmowach z klientami, segment się zawęża, cennik się zmienia. Strona musi nadążać."),

        h2("Strona startupu, która zmienia się tak często jak produkt"),
        p("Ważne nie jest to, jak dobra jest pierwsza wersja, tylko jak tanio powstaje dziesiąta. Decydują o tym dwie rzeczy:"),
        li("kto może zmieniać teksty: osoba odpowiedzialna za pozycjonowanie, bez wdrożenia i bez zgłoszenia do programisty. Jeśli zmiana nagłówka wymaga programisty, strona po cichu się dezaktualizuje, aż zwróci na to uwagę klient albo inwestor"),
        li("na co pozwala platforma: nowe podstrony, porównania, lista zmian, drugi język, integracja — każda z tych rzeczy powinna być decyzją, a nie przebudową"),
        p("Treści są w CMS w uporządkowanych polach — pierwszy ekran, lista funkcji, plany cenowe, pytania, opinie klientów — więc zespół edytuje słowa, a układ zostaje nienaruszony."),

        h2("Kreator stron czy strona startupu na Next.js"),
        p(
          "Na samym początku kreator często jest dobrym wyborem: strona dziś jest lepsza niż idealna za miesiąc, a Framer czy Webflow postawią landing w jeden dzień. Przestaje być dobrym wyborem w przewidywalnym momencie: gdy potrzebujecie prawdziwej struktury treści, SEO technicznego ponad podstawy, podstron generowanych z danych, kilku języków albo integracji, której kreator nie przewidział. Koszt to nie sam kreator, tylko to, że wtedy strona ma już ruch i przeniesienie jej wymaga ostrożności. Opisuję to na stronie ",
          link("migracja strony na inną platformę", "/pl/migracja-strony-na-inna-platforme"),
          ", a szersze porównanie w tekście ",
          link("kreator stron czy strona na zamówienie", "/pl/blog/kreator-stron-czy-strona-na-zamowienie"),
          ".",
        ),

        h2("Technologia, którą wybralibyście sami: Next.js, React i headless CMS"),
        p(
          "Buduję na Next.js, React i TypeScript z Sanity albo innym headless CMS — na tym samym zestawie działa moja własna strona w trzech językach. Nic zamkniętego, nic, co tylko ja potrafię utrzymać, i żadnej platformy, która później decyduje, co jest możliwe. Podstrony są generowane z wyprzedzeniem i serwowane z CDN, więc strona jest szybka bez wysiłku, a hosting na Vercel na początku kosztuje niewiele albo nic. Więcej o technologii na stronie ",
          link("strony w Next.js", "/pl/oferty/strony-w-nextjs"),
          ".",
        ),

        h2("SEO strony startupu od pierwszego dnia"),
        p(
          "Nowa domena nie ma autorytetu, więc nie wygra siłą. Struktura to jedyna przewaga dostępna na początku i ona procentuje: podstrony zbudowane poprawnie od startu zbierają wartość, a zbudowane źle trzeba najpierw przerobić. Od pierwszego wdrożenia strona ma czytelne adresy, metadane z pól CMS, mapę witryny, która aktualizuje się sama, dane strukturalne firmy i produktu oraz Core Web Vitals w zielonej strefie. Stałą pracę nad pozycją produktu w wyszukiwarce opisuję na stronie ",
          link("pozycjonowanie strony SaaS", "/pl/pozycjonowanie-strony-saas"),
          ".",
        ),

        h2("Strona startupu, którą ChatGPT, Perplexity i Gemini potrafią opisać"),
        p(
          "Klienci i inwestorzy coraz częściej pytają ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google, „jakie narzędzia same rozliczają faktury z bankiem”, i najpierw czytają krótką odpowiedź. Asystent opisze tylko produkt, który może przeczytać. Dlatego strona oddaje pełny HTML, mówi wprost, co produkt robi, dla kogo, ile kosztuje i czym się różni, i oznacza to danymi SoftwareApplication albo Product. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie produktu przez asystentów generatywnych to GEO. Zbudowany tak przewodnik po relokacji na Next.js dostaje zapytania z wyszukiwania AI. Więcej w tekście ",
          link("jak klienci znajdują specjalistów przez ChatGPT", "/pl/blog/jak-klienci-znajduja-specjalistow-przez-chatgpt"),
          " i na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Kod i treści, które przejmie Wasz pierwszy programista"),
        p("Startupy zatrudniają programistów. Gdy przyjdzie Wasz, strona powinna być czymś, co przejmie, a nie przekonuje do przepisania: Wasze repozytorium na GitHubie, znana mu technologia, typowany kod, README z ważnymi decyzjami oraz konta CMS, hostingu, domeny i analityki na Was. Przekazanie to przeniesienie, a nie archeologia. Do tego czasu jestem dostępny do zmian i nowych podstron."),

        h2("Języki i nowe rynki na stronie startupu"),
        p(
          "Wejście na nowy rynek powinno być decyzją o treściach, a nie przebudową. Struktura językowa — adresy dla każdego języka, hreflang, przełącznik, który zostawia na tej samej podstronie, przetłumaczone końcówki adresów — powstaje od początku, niezależnie od tego, czy skorzystacie z niej w pierwszym, czy w dwunastym miesiącu. Metoda jest opisana na stronie ",
          link("tworzenie stron wielojęzycznych", "/pl/oferty/tworzenie-stron-wielojezycznych"),
          ".",
        ),

        h2("Wygląd strony startupu: MVP, lista oczekujących, cennik i strona dla inwestorów"),
        p(
          "Projekt graficzny jest w cenie i buduję go wokół tego, co strona ma zrobić na tym etapie: pierwszy ekran, który w jednym zdaniu mówi, co robi produkt, zapis na listę oczekujących albo do bety, tabela planów, strona dla inwestorów i spójna marka. Produkt sprzedawany w abonamencie ma własną stronę: ",
          link("strona internetowa dla firmy SaaS", "/pl/strona-internetowa-dla-firmy-saas"),
          ".",
        ),

        h2("Ile kosztuje strona internetowa dla startupu"),
        li("Landing albo mała strona na Next.js z headless CMS, z projektem graficznym: 3000–6000 zł."),
        li("Strona startupu z sekcjami produktu, cennika i treści, blogiem albo listą zmian, kilkoma językami i integracjami: od 8500 zł."),
        p(
          "Jeśli na tym etapie zadanie jest niewielkie, mówię to i wyceniam mniejszą opcję. Hosting i plan CMS na początku często są darmowe i opłacacie je bezpośrednio u dostawców. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Strona dla startupu: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla startupu?", "3000–6000 zł za landing albo małą stronę na Next.js z headless CMS; od 8500 zł za stronę z produktem, cennikiem i treściami, językami i integracjami. Projekt jest w cenie. Jeśli zadanie jest dziś niewielkie, mówię to wprost."],
          ["Czy startupowi wystarczy kreator stron?", "Na samym początku często warto. Przestaje to mieć sens, gdy potrzebujecie prawdziwej struktury treści, SEO technicznego ponad podstawy albo integracji, której kreator nie przewidział. Wtedy strona ma już ruch i przeniesienie wymaga ostrożności."],
          ["Czy będziemy sami zmieniać stronę?", "Tak, i dla startupu to wymóg. Teksty, podstrony i sekcje są w CMS i edytuje je osoba odpowiedzialna za pozycjonowanie produktu, bez wdrożenia. Strona, która przy każdej zmianie potrzebuje programisty, po kilku miesiącach przestaje pasować do produktu."],
          ["Czy nasi programiści przejmą później stronę?", "Strona jest Wasza do przejęcia: Wasze repozytorium, standardowa technologia, typowany kod i opisane decyzje. Pierwszy programista powinien ją przejąć, a nie polecać przepisanie."],
          ["Czy SEO ma znaczenie tak wcześnie?", "W pewnym sensie większe niż później: nowa domena nie ma autorytetu, więc struktura to jedyna dostępna przewaga i ona procentuje. Podstrony zbudowane poprawnie teraz zbierają wartość, a źle zbudowane trzeba najpierw przerobić."],
          ["Czy możemy dodać języki później?", "Tak, jeśli struktura językowa jest od początku, a tak właśnie buduję. Dodanie wielojęzyczności do strony, która nie była na nią przygotowana, to dużo więcej pracy niż przygotowanie struktury i skorzystanie z niej w swoim czasie."],
          ["Ile trwa uruchomienie strony startupu?", "Landing albo mała strona zwykle zajmuje od dwóch do czterech tygodni od briefu. Pełniejsza strona trwa dłużej, głównie zależnie od tego, jak ustalone są pozycjonowanie i teksty."],
          ["Czy ChatGPT poprawnie opisze nasz produkt?", "Opisze to, co może przeczytać. Strona, która tekstem mówi, co produkt robi, dla kogo i za ile, z danymi strukturalnymi, daje ChatGPT, Perplexity i Gemini coś dokładnego do powtórzenia."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla startupu: co mi wysłać"),
        p(
          "Wyślijcie kilka zdań o produkcie, dla kogo jest na tym etapie, co strona ma teraz udowodnić, które podstrony spodziewacie się wkrótce przepisać, oraz obecną stronę, prezentację albo plik z Figmy, jeśli są. Odpowiem propozycją podstron na ten etap i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
