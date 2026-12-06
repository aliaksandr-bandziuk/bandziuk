// Landing page fixture: pozycjonowanie strony agencji ochrony (PL), group
// «security-company-seo». Stage 3 of the GSC marked-queries plan (04.12.2026):
// the EN page had 52 impressions a week and no PL/RU version. Market version
// for Polish security companies — written for this market, not translated.
//
// Axis kept from EN: two buyers (ochrona fizyczna sold to firms and public
// bodies, often by przetarg; alarmy, monitoring i CCTV sold to a business
// owner or a household in days), the response time as a published figure,
// CCTV putting the customer into RODO duties. Polish specifics: koncesja MSWiA
// for usługi ochrony osób i mienia, kwalifikowani pracownicy ochrony
// fizycznej, public tenders under Prawo zamówień publicznych.
// No other page in PL/RU covers security; /pl/... locksmiths do not exist.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const securityCompanySeoPl = {
  lang: "pl",
  group: "security-company-seo",
  slug: "pozycjonowanie-strony-agencji-ochrony",
  title: "Pozycjonowanie strony agencji ochrony",
  heading: "Pozycjonowanie strony agencji ochrony: ochrona fizyczna, monitoring, alarmy i CCTV",
  excerpt:
    "Zajmuję się pozycjonowaniem stron agencji ochrony. Firma ochroniarska ma dwóch klientów, którzy nie mają ze sobą nic wspólnego: dział zakupów, który ogłasza przetarg, i właściciela sklepu, który potrzebuje kamer w tym miesiącu. Wyszukiwarka dociera do drugiego i skraca drogę do pierwszego. Audyt od 1000 zł.",
  seo: {
    metaTitle: "Pozycjonowanie strony agencji ochrony i firmy monitoringu",
    metaDescription:
      "SEO dla agencji ochrony: ochrona fizyczna osobno od alarmów i CCTV, czas dojazdu, koncesja MSWiA, RODO przy monitoringu, mapy i odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Ochrona fizyczna i montaż osobno", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Podstrona dla każdego typu obiektu", "Czas dojazdu podany", "Koncesja MSWiA", "Monitoring 24/7"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO agencji ochrony: strona, podstrony usług, wizytówka Google, odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace SEO: podstrony usług i obiektów, czas dojazdu, koncesja, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony agencji ochrony", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony agencji ochrony?",
      answer: "Pozycjonowanie strony agencji ochrony rozdziela ochronę fizyczną od montażu alarmów i kamer, dodaje podstronę dla każdego typu chronionego obiektu i podaje czas dojazdu liczbą. Koncesja, ubezpieczenie i obowiązki RODO przy monitoringu są zapisane na stronie, a firmę łatwo wskazać asystentom AI. Audyt od 1000 zł.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Ochrona fizyczna i montaż osobno", text: "Dwóch klientów, którzy szukają czego innego" },
        { _key: k("o"), iconName: "grid", title: "Podstrona dla każdego typu obiektu", text: "Magazyny, budowy, sklepy, osiedla, imprezy" },
        { _key: k("o"), iconName: "activity", title: "Czas dojazdu jako liczba", text: "Parametr, który rozstrzyga o umowie" },
        { _key: k("o"), iconName: "file-lock", title: "Monitoring wizyjny i RODO klienta", text: "Oznakowanie, okres przechowywania, administrator" },
        { _key: k("o"), iconName: "shield-check", title: "Koncesja MSWiA i ubezpieczenie", text: "Zaufanie i osobna fraza w wyszukiwarce" },
        { _key: k("o"), iconName: "bot", title: "Wskazanie przez asystentów AI", text: "„Monitoring magazynu z dojazdem do 15 minut”" },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: firmy usługowe i prace techniczne, których widoczność prowadziłem",
      subtitle:
        "Wspólne z agencją ochrony: usługa kupowana na parametrach, klient lokalny albo kontraktowy i praca obejmująca stan techniczny strony, a nie tylko teksty. Ochrona formularzy przed spamem, przebudowa i skan SEO strony pracowni architektonicznej, warsztat samochodowy, firma remontowo-inwestycyjna i agencja edukacyjna rozwinięta na dziesięć krajów.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "anti-spam-protection-for-website-forms",
        "architecture-website-rebuild-and-seo-scan",
        "auto-repair-seo-and-ux-boost",
        "renovation-and-investment-website-with-premium-design",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        h2("Pozycjonowanie agencji ochrony: dla kogo jest ta strona"),
        p("Zajmuję się pozycjonowaniem stron agencji ochrony sam: audyt, poprawki w kodzie i tekstach oraz miesięczny raport z zapytań."),
        p("Ta strona dotyczy ochrony fizycznej: ochrony osób i mienia, grup interwencyjnych, monitoringu alarmów, kontroli dostępu oraz montażu i monitoringu kamer. Jeśli sprzedajecie cyberbezpieczeństwo — testy penetracyjne, SOC, audyty zgodności — słowo jest to samo, ale rynek inny: to sprzedaż B2B z innymi klientami i innym cyklem decyzji."),

        h2("Ochrona fizyczna a montaż alarmów i kamer: dwóch klientów na jednej stronie"),
        p("Ochronę fizyczną kupuje organizacja: dział zakupów, zarządca nieruchomości, deweloper, urząd. Pracuje na specyfikacjach, polisach, numerze koncesji i referencjach, miesiącami, często w przetargu. Alarm i kamery kupuje właściciel sklepu albo domu, który miał włamanie w zeszłym tygodniu, chce wyceny i zdecyduje w kilka dni."),
        p("Ci dwaj czytają zupełnie co innego. Pierwszy potrzebuje dowodów i dokumentów, drugi — cen, czasu dojazdu i kogoś, kto odbierze telefon. Większość stron agencji ochrony mówi tonem pierwszego, a prawie cały popyt w wyszukiwarce pochodzi od drugiego. Rozdzielenie strony na dwie wyraźne części to zwykle pierwsza zmiana warta zrobienia:"),
        li("ochrona fizyczna: obsługiwane branże, koncesja i ubezpieczenie, kwalifikacje pracowników, obsada zmian, referencje"),
        li("montaż i monitoring: jakie systemy, od jakiej ceny, jak szybko, kto monitoruje i skąd"),
        li("osobna podstrona dla każdego typu obiektu, bo magazyn i budowa to różne problemy"),
        li("osobna podstrona dla ochrony imprez, bo to jeszcze inny zakup: z datą, krótki i planowany z wyprzedzeniem"),

        h3("Przetargi na ochronę: czego pozycjonowanie nie załatwi"),
        p("Wolę to powiedzieć przed wystawieniem faktury. Duże kontrakty na ochronę rozstrzyga postępowanie: zamówienie publiczne albo zapytanie ofertowe z listą firm ustaloną wcześniej. Dział zakupów nie szuka wykonawcy w Google i żadna treść tego nie zmieni."),
        p("Wyszukiwarka daje trzy rzeczy warte pieniędzy: przynosi montaż i monitoring, czyli zwykle bardziej marżową część firmy; przynosi mniejsze umowy, o których decyduje jedna osoba, a nie komisja; i sprawia, że wyglądacie poważnie dla osoby, która ma Waszą nazwę z polecenia i sprawdza firmę przed zaproszeniem do przetargu."),

        h2("Czas dojazdu grupy interwencyjnej i parametry, które klient porównuje"),
        p("Ochronę kupuje się na parametrach, a rozstrzygający jest zwykle czas dojazdu. Większość stron pisze „szybka reakcja” bez liczby, co klient czyta jako liczbę zbyt słabą, żeby ją pokazać. Obszar działania z deklarowanym czasem dojazdu działa lepiej niż każdy przymiotnik i oszczędza rozmowy, w której klient odkrywa, że jesteście czterdzieści minut od obiektu."),
        p("To samo dotyczy innych parametrów: kto i skąd prowadzi monitoring, co się dzieje przy utracie łączności, kto przechowuje klucze, czy obchody są rejestrowane i jak klient widzi ten rejestr, jaki jest minimalny okres umowy. Ludzie tego szukają, a opublikowanie odróżnia firmę, która przemyślała usługę, od firmy z szablonową stroną."),

        h2("Koncesja MSWiA i kwalifikowani pracownicy ochrony na stronie agencji"),
        p("Działalność w zakresie usług ochrony osób i mienia wymaga w Polsce koncesji wydawanej przez ministra właściwego do spraw wewnętrznych, a część zadań mogą wykonywać tylko kwalifikowani pracownicy ochrony fizycznej. Numer koncesji i jej zakres zapisane tekstem na stronie to sygnał zaufania, który poważni klienci sprawdzają, i fraza, której szukają osoby poproszone o zweryfikowanie wykonawcy."),

        h2("Monitoring wizyjny i RODO: obowiązki klienta, o których nikt nie mówi"),
        p("Gdy kamera zostaje zamontowana, klient zyskuje obowiązki: co kamery mogą obejmować, jak oznakować teren, jak długo przechowywać nagrania i kto ma do nich dostęp. W rozumieniu RODO administratorem jest zwykle klient, a nie instalator, i większość klientów dowiaduje się o tym dopiero, gdy coś pójdzie nie tak."),
        p("Podstrona, która wyjaśnia to wprost — za co odpowiada instalator, co musi zrobić klient, jaki okres przechowywania da się obronić, gdzie kamery nie powinny patrzeć — to jedna z najbardziej przydatnych podstron, jakie agencja ochrony może opublikować. Pozycjonuje się na pytania zadawane tymi słowami i przekonuje, bo firma, która ostrzega przed obowiązkiem, nie wygląda na taką, która oszczędza na montażu. To ogólny opis przepisów, a nie porada prawna, i podstrona powinna to mówić."),

        h2("Pozycjonowanie lokalne agencji ochrony: mapa Google i podstrony obiektów"),
        p("Montaż i mniejsze umowy zachowują się jak każda usługa lokalna: mapa Google i dobrze zbudowana wizytówka dają pierwszy kontakt, a podstrony obiektów decydują, czy coś z niego wyjdzie. Tu branża ma najwięcej niewykorzystanego miejsca, bo prawie każda konkurencyjna firma ma jedną podstronę „usługi” z magazynami, budowami, sklepami, osiedlami i imprezami naraz — i nie pozycjonuje się na żadne z nich."),
        p(
          "Podstawy widoczności w mieście i na obszarze działania opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ", a jeśli chcecie najpierw poznać stan własnej strony, to ",
          link("audyt SEO", "/pl/oferty/audyt-seo-strony-internetowej"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony agencji ochrony"),
        li("Audyt SEO strony, wizytówki Google i odpowiedzi AI: od 1000 zł jednorazowo."),
        li("Jednorazowe prace — podstrony usług i obiektów, czas dojazdu, koncesja, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie agencji ochrony: od 3500 zł miesięcznie, przy dużym obszarze i wielu branżach od 5500 zł."),
        p(
          "Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Audyt SEO strony agencji ochrony",
      subtitle: "Wyślijcie stronę, a odpowiem w ciągu dnia roboczego: co ją blokuje i co zrobiłbym najpierw.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o audyt",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co jest główną usługą?", options: ["Ochrona fizyczna", "Alarmy i monitoring", "Montaż kamer", "Wszystko"] },
        { _key: k("z"), question: "Kogo chcecie więcej?", options: ["Umowy z firmami", "Domy prywatne", "Imprezy", "Budowy"] },
        { _key: k("z"), question: "Czy podajecie czas dojazdu?", options: ["Nie", "„Szybka reakcja”", "Tak, liczbą", "Tylko w umowach"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Agencja ochrony w odpowiedziach ChatGPT i AI (GEO, AEO)"),
        p("„Kto zamontuje monitorowany alarm w magazynie w mojej okolicy, z dojazdem do piętnastu minut, i ile to kosztuje” to dziś jedno pytanie do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google, a nie cztery wyszukiwania. Asystent odpowiada z tekstu, który potrafi przeczytać, więc o wskazaniu firmy decydują te same rzeczy: branże i systemy wypisane zamiast „kompleksowych rozwiązań”, czasy dojazdu i ceny do zacytowania, koncesja i obszar działania oraz ta sama nazwa, adres i telefon wszędzie."),
        p(
          "Przygotowanie strony do tego to osobna usługa: ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ". A jeśli asystenci opisują firmę błędnie — usługa, której już nie ma, obszar, którego nie obsługujecie — to ",
          link("poprawa błędnych danych w AI", "/pl/oferty/poprawa-blednych-danych-w-ai"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony agencji ochrony: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony agencji ochrony?", "Audyt kosztuje od 1000 zł, jednorazowe prace 1000–3000 zł, stałe pozycjonowanie od 3500 zł miesięcznie. Cenę podnosi to, czy trzeba objąć obie części firmy — ochronę fizyczną i montaż — ile branż obsługujecie i jak duży jest obszar działania."],
          ["Czy pozycjonowanie pomoże wygrywać przetargi?", "Nie, i mówię to przed fakturą, a nie po niej. Przetarg to procedura, często z listą firm ustaloną wcześniej. Wyszukiwarka przynosi montaż i monitoring, mniejsze umowy, o których decyduje jedna osoba, i sprawia, że firma wygląda poważnie dla kogoś, kto ją sprawdza."],
          ["Czy ochrona fizyczna i alarmy powinny być na jednej stronie?", "Na jednej stronie, ale w dwóch wyraźnie oddzielonych częściach. To różni klienci z różnym czasem decyzji i przeciwnymi potrzebami: dokumenty i dowody z jednej strony, ceny i czas dojazdu z drugiej."],
          ["Czy podawać na stronie czas dojazdu?", "Tak, jako zakres przypisany do obszaru. „Szybka reakcja” bez liczby wygląda jak liczba zbyt słaba, żeby ją pokazać, a to właśnie ją klienci porównują."],
          ["Po co pisać o RODO, skoro tylko montujemy kamery?", "Bo obowiązki przechodzą na klienta, który zwykle o nich nie wie: oznakowanie, okres przechowywania nagrań, dostęp do zapisu. Podstrona, która to wyjaśnia, jest przydatna, rzadka u konkurencji i pokazuje firmę, która nie idzie na skróty. To nie jest porada prawna i strona powinna to mówić."],
          ["Czy wizytówka Google ma znaczenie przy umowach z firmami?", "Przy montażu i mniejszych umowach — ogromne. Przy dużych kontraktach mniejsze, ale uboga albo niespójna wizytówka zostaje zauważona przez każdego, kto firmę sprawdza."],
          ["Kiedy pozycjonowanie zacznie przynosić zlecenia?", "Pierwszy ruch po około półtora miesiąca, wzrost w horyzoncie trzech do sześciu miesięcy. Zapytania o montaż przychodzą pierwsze, bo decyzja jest szybka; umowy przychodzą później i zwykle zaczynają się od sprawdzania firmy."],
          ["Czy agencja ochrony może pojawiać się w odpowiedziach ChatGPT?", "Tak, jeśli jest co zacytować: usługi, branże, czasy dojazdu i ceny zapisane tekstem, dane strukturalne i te same dane firmy wszędzie. Postęp mierzę stałym zestawem pytań do ChatGPT, Perplexity i Gemini przed pracą i po niej."],
          ["Kto pisze podstrony obiektów?", "Ja przygotowuję szkic, Wy go poprawiacie. O wiarygodności podstrony magazynu decyduje to, co wie tylko praktyk: którędy wchodzą intruzi, jak wygląda trasa obchodu, dlaczego jedno ustawienie kamery nic nie daje."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów audyt SEO agencji ochrony: co mi wysłać"),
        p("Wyślijcie stronę, napiszcie, czy firma zajmuje się głównie ochroną fizyczną, montażem, czy jednym i drugim, i wymieńcie branże, w których chcecie więcej zleceń. Odpowiem w ciągu dnia roboczego: co blokuje stronę, których podstron obiektów brakuje i co zrobiłbym najpierw — razem z informacją, w której części firmy wyszukiwarka nie pomoże, żebyście za to nie płacili."),
      ],
    },
  ],
};
