// Landing page fixture: pozycjonowanie ośrodka leczenia uzależnień (PL),
// group «rehab-seo».
// Source: claude/gsc-dec22-queries.md, priority 1. GSC: «pozycjonowanie kliniki
// uzależnień» at 11.8 on /pl/pozycjonowanie-strony-psychologa (6 impressions).
// Demand (DataForSEO, PL, 22.12.2026) on the patient side: ośrodek leczenia
// uzależnień 5400, ośrodek terapii uzależnień 2400, klinika uzależnień 140 —
// the phrases the center's own pages rank for. The B2B phrases are below 10.
// Market: private and NFZ-funded centers in Poland; Warsaw section for the
// owner's geo intent. Health information rule: art. 14 ustawy o działalności
// leczniczej (information without the features of advertising).
// NOT on this page: psychologists in private practice
// (/pl/pozycjonowanie-strony-psychologa), medical sites in general
// (/pl/pozycjonowanie-stron-medycznych).
import { p, h2, h3, li, link, k } from "./pt";

export const rehabSeoPl = {
  lang: "pl",
  group: "rehab-seo",
  slug: "pozycjonowanie-strony-osrodka-leczenia-uzaleznien",
  title: "Pozycjonowanie ośrodka leczenia uzależnień",
  heading: "Pozycjonowanie ośrodka leczenia uzależnień i kliniki uzależnień",
  excerpt:
    "Pozycjonuję strony ośrodków leczenia uzależnień, klinik uzależnień i poradni: podstrony detoksu, terapii stacjonarnej i ambulatoryjnej, podstrony uzależnień, wizytówki Google każdej placówki i fakty, które ChatGPT może zacytować, żeby osoba szukająca pomocy dla siebie lub bliskiego trafiła do Twojego ośrodka i zadzwoniła.",
  seo: {
    metaTitle: "Pozycjonowanie kliniki uzależnień w Polsce | Bandziuk",
    metaDescription:
      "Pozycjonowanie ośrodka leczenia uzależnień: detoks, terapia stacjonarna i ambulatoryjna, wizytówki Google, NFZ i odpłatne pobyty, ChatGPT. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Detoks, terapia, mapy, AI", "Audyt od 1000 zł", "Odpowiedź w 1 dzień roboczy"],
  heroPhonePoints: ["Ośrodek terapii uzależnień", "Detoks alkoholowy Warszawa", "Specjaliści psychoterapii uzależnień", "Zadzwoń do rejestracji"],
  heroVisual: "serp",
  heroSerp: {
    query: "ośrodek leczenia uzależnień mazowieckie",
    brand: "Ośrodek Brzozowy Dwór",
    category: "Ośrodek leczenia uzależnień",
    status: "Rejestracja czynna całą dobę",
    actions: ["Zadzwoń", "Witryna", "Trasa"],
    other: "Centrum Terapii Przystań",
    otherCategory: "Poradnia leczenia uzależnień",
    question: "Który ośrodek pod Warszawą prowadzi detoks alkoholowy i terapię stacjonarną?",
    intro: "Ośrodek Brzozowy Dwór pisze na stronie:",
    quote: "„detoks i terapia stacjonarna pod Warszawą, specjaliści psychoterapii uzależnień, przyjęcie w ciągu kilku dni”",
    source: "brzozowydwor.example › detoks-alkoholowy",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO ośrodka leczenia uzależnień: strona, wizytówki Google i odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace SEO dla ośrodka uzależnień: podstrony form leczenia, uzależnień i placówek, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie ośrodka leczenia uzależnień", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Pozycjonowanie ośrodka terapii uzależnień: zakres prac",
      answer: "Pozycjonowanie ośrodka leczenia uzależnień obejmuje podstronę każdej formy leczenia i każdego uzależnienia, stronę przyjęć z kosztami lub informacją o NFZ, wizytówkę Google każdej placówki, teksty sprawdzone przez Twoich terapeutów i fakty zapisane dla ChatGPT. Raporty liczą telefony i zgłoszenia; audyt od 1000 zł, stała praca od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Podstrona każdej formy leczenia", text: "Detoks, terapia stacjonarna, dzienna i ambulatoryjna" },
        { _key: k("o"), iconName: "file-text", title: "Podstrony uzależnień i programów", text: "Alkohol, narkotyki, leki, hazard, programy dla rodzin" },
        { _key: k("o"), iconName: "calendar-check", title: "Przyjęcia, koszty i NFZ", text: "Jak wygląda przyjęcie, ile trwa pobyt, co zabrać" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google każdej placówki", text: "Właściwa kategoria, godziny i numer rejestracji" },
        { _key: k("o"), iconName: "sparkles", title: "Widoczność w ChatGPT i AI Overviews", text: "Formy leczenia i kwalifikacje zespołu jako fakty" },
        { _key: k("o"), iconName: "phone", title: "Raporty w telefonach i zgłoszeniach", text: "Kontakty z wyszukiwarki, nie tylko pozycje" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO ośrodka: strona, wizytówki, odpowiedzi AI", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie ośrodka leczenia uzależnień", value: "od 3500 zł / mies.", note: "podstrony, mapy, AI, raporty", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: gabinet psychoterapii i inne strony, które pozycjonowałem",
      subtitle:
        "Najpierw praktyka medyczna z surowymi zasadami reklamy: Giuseppe, psychoterapeuta z Mediolanu, którego panel ostrzega przed zakazanymi sformułowaniami, a nowe podstrony już pojawiają się w odpowiedziach ChatGPT. Pozostałe pokazują resztę pracy, której potrzebuje ośrodek: pozycjonowanie lokalne i Mapy Google dla warszawskiego warsztatu, przebudowę, po której ruch organiczny firmy skanowania laserowego 3D wzrósł 29 razy, platformę nieruchomości w pięciu językach, którą pozycjonuję co miesiąc, oraz stronę agencji edukacyjnej rozbudowaną z jednego kraju do dziesięciu.",
      picks: [
        "psychotherapist-website-milan",
        "auto-repair-seo-and-ux-boost",
        "architecture-website-rebuild-and-seo-scan",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania ośrodka leczenia uzależnień",
      subtitle: "Odpowiadam w ciągu jednego dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówkach Twojego ośrodka i za jaką stałą cenę.",
      contextLabel: "Nazwa ośrodka lub strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakie formy leczenia prowadzi ośrodek?", options: ["Detoks i terapia stacjonarna", "Terapia dzienna lub ambulatoryjna", "Pełna ścieżka leczenia", "Kilka placówek"] },
        { _key: k("z"), question: "Jak finansowane jest leczenie?", options: ["Prywatnie, odpłatnie", "Kontrakt z NFZ", "Częściowo NFZ, częściowo odpłatnie", "Jeszcze nie wiem"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Pozycjonuję strony ośrodków leczenia uzależnień, klinik uzależnień i poradni: detoks, terapię stacjonarną, dzienną i ambulatoryjną, programy dla osób z podwójną diagnozą i dla rodzin. Praca obejmuje podstronę każdej formy leczenia i każdego uzależnienia, stronę przyjęć, wizytówki Google wszystkich placówek, teksty sprawdzone przez Twoich lekarzy i terapeutów oraz widoczność w ChatGPT, Perplexity, Gemini i Google AI Overviews. Robię to sam, z Warszawy, a wynik liczę w telefonach i zgłoszeniach."),

        h2("Ośrodek leczenia uzależnień w Google: jak szukają pacjenci i ich bliscy"),
        p("Fraza „ośrodek leczenia uzależnień” ma kilka tysięcy wyszukiwań miesięcznie, „ośrodek terapii uzależnień” kolejne tysiące. Często szuka nie sam pacjent, tylko żona, matka albo dorosłe dziecko, wieczorem, po trudnym dniu. Pytania są konkretne: „detoks alkoholowy Warszawa”, „prywatny ośrodek leczenia uzależnień mazowieckie”, „ile trwa terapia stacjonarna”, „leczenie uzależnień bez kolejki”. Pozycjonowanie ma sprawić, że w tym momencie znajdą stronę, która odpowiada wprost, i numer, pod którym ktoś odbiera."),
        p("Ośrodek jest widoczny w czterech miejscach i pozycjonowanie obejmuje wszystkie:"),
        li("wyniki mapy dla zapytań z miastem i „w pobliżu”"),
        li("własna strona, dla zapytań o formę leczenia, uzależnienie, program albo koszt"),
        li("katalogi i wyszukiwarki placówek, w tym informatory o placówkach finansowanych przez NFZ"),
        li("odpowiedzi ChatGPT, Perplexity, Gemini i Google AI Overviews, które coraz częściej wskazują konkretne ośrodki"),

        h2("Podstrony form leczenia: detoks, terapia stacjonarna, dzienna i ambulatoryjna"),
        p("Na większości stron ośrodków jest jedna zakładka „Oferta”. Rzadko pojawia się w wynikach, bo ludzie szukają jednej formy leczenia naraz. Każda forma dostaje swoją podstronę: dla kogo jest, ile zwykle trwa, jak wygląda dzień, kto pracuje na miejscu, co dzieje się po zakończeniu i jak wygląda przyjęcie."),
        h3("Podstrony uzależnień: alkohol, narkotyki, leki i hazard"),
        p("Alkohol, opioidy, amfetamina i metamfetamina, leki uspokajające i nasenne, hazard i uzależnienia behawioralne, współwystępujące zaburzenia psychiczne. Podstrona o detoksie alkoholowym odpowiada na inne pytania niż podstrona o leczeniu uzależnienia od leków, i wyszukiwania dzielą się tak samo."),
        h3("Podstrony dla rodzin i bliskich"),
        p("Jak rozmawiać z bliskim o leczeniu, co zabrać do ośrodka, zasady odwiedzin, terapia dla osób współuzależnionych. Te podstrony przyciągają osoby, które zwykle dzwonią pierwsze."),

        h2("Prywatny ośrodek leczenia uzależnień czy kontrakt z NFZ: strona przyjęć i koszty"),
        p("Koszt i termin to pytania stojące za większością telefonów. Ośrodek z kontraktem NFZ odpowiada na stronie, jak wygląda kolejka i jakie dokumenty są potrzebne. Ośrodek prywatny pisze, ile kosztuje pobyt albo w jakich granicach i co jest w cenie, bo bez tego dzwoniący przechodzi do następnego wyniku. Strona przyjęć opisuje kroki od pierwszego telefonu do przyjazdu, potrzebne dokumenty, co zabrać i jak szybko jest wolne miejsce."),
        p("Kwalifikacje zespołu też należą na tę stronę: lekarze psychiatrzy, specjaliści i instruktorzy terapii uzależnień z certyfikatem Krajowego Centrum Przeciwdziałania Uzależnieniom, psychoterapeuci, każdy z imieniem i nazwiskiem. Rodziny sprawdzają to przed telefonem."),

        h2("Pozycjonowanie ośrodka uzależnień w Warszawie i w całej Polsce"),
        p("Wiele prywatnych ośrodków stacjonarnych leży poza miastem, a pacjenci przyjeżdżają z całego kraju. Dlatego strona pracuje na dwóch poziomach: na zapytania lokalne, takie jak „poradnia leczenia uzależnień Warszawa” czy „detoks Warszawa”, i na zapytania ogólnopolskie i regionalne, takie jak „ośrodek leczenia uzależnień mazowieckie” albo „ośrodek terapii uzależnień nad morzem”. Ośrodek z poradnią w Warszawie i ośrodkiem stacjonarnym poza miastem ma osobne wizytówki i osobne podstrony dla każdej placówki."),
        p(
          "W Warszawie część pacjentów szuka pomocy po ukraińsku, rosyjsku albo angielsku. Wersja językowa ze swoimi podstronami form leczenia przyciąga ich lepiej niż tłumacz w przeglądarce. Więcej o mapach na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Strona ośrodka leczenia w granicach przepisów: E-E-A-T i rzetelna informacja"),
        p("Podmiot leczniczy może informować o zakresie i rodzajach świadczeń, ale treść i forma tej informacji nie mogą mieć cech reklamy. Google z kolei ocenia strony o zdrowiu surowiej i szuka oznak doświadczenia, wiedzy i wiarygodności. Oba wymagania prowadzą do tego samego:"),
        li("zespół z kwalifikacjami na osobnych podstronach"),
        li("autor lub osoba sprawdzająca i data przy każdej podstronie o leczeniu"),
        li("numer wpisu do rejestru podmiotów leczniczych w tekście i w danych strukturalnych"),
        li("bez obietnic trwałej abstynencji, bez „skuteczności 95%” i bez opinii pacjentów jako dowodu wyników"),
        p("Strukturę i szkice piszę ja, każde stwierdzenie medyczne zatwierdzają Twoi lekarze i terapeuci. Google ogranicza też reklamy usług leczenia uzależnień, dlatego wyniki organiczne i mapy mają w tej branży większą wagę niż w innych."),

        h2("Pozycjonowanie kliniki uzależnień w ChatGPT i Google AI Overviews (GEO, AEO)"),
        p("Ludzie pytają asystenta, zanim zadzwonią: „jaki ośrodek leczenia uzależnień od alkoholu na Mazowszu ma wolne miejsca”, „czym różni się detoks od terapii”, „ośrodek terapii uzależnień, w którym mówią po ukraińsku”. Praca nad tym, żeby Twój ośrodek pojawiał się w takich odpowiedziach, nazywa się GEO lub AEO. Dla ośrodka oznacza to:"),
        li("formy leczenia, uzależnienia, programy, finansowanie, kwalifikacje i lokalizacje zapisane jako zwykłe fakty"),
        li("dane strukturalne opisujące placówkę, kierownika medycznego i świadczenia"),
        li("te same dane na stronie, w wizytówkach Google i w katalogach"),
        li("plik robots.txt, który pozwala robotom AI czytać podstrony, które mają być cytowane"),
        p(
          "Przed rozpoczęciem i po zakończeniu prac zapisuję, co ChatGPT, Perplexity i Gemini mówią o Twoim ośrodku i jakie ośrodki wskazują zamiast niego. Więcej na stronie ",
          link("pozycjonowanie w AI i ChatGPT", "/pl/oferty/pozycjonowanie-w-ai-i-chatgpt"),
          ".",
        ),

        h2("Pomiar wyników ośrodka uzależnień bez danych pacjentów i zgodnie z RODO"),
        p("Wynik dla ośrodka to telefony i zgłoszenia, a nie ruch. Liczę kontakty z wyszukiwarki i pokazuję, z których podstron przyszły. Informacja o leczeniu uzależnienia to dane o zdrowiu, szczególna kategoria w RODO. Dlatego na stronie przyjęć i w formularzach nie ma pikseli reklamowych, formularz pyta o minimum, a śledzenie połączeń ustawiamy razem z osobą odpowiedzialną za ochronę danych."),

        h2("Ile kosztuje pozycjonowanie ośrodka leczenia uzależnień"),
        li("Audyt SEO strony, wizytówek Google i odpowiedzi AI: od 1000 zł, jednorazowo; dostajesz listę zmian, od najważniejszej."),
        li("Jednorazowe prace — podstrony form leczenia, uzależnień i placówek, dane strukturalne, poprawki techniczne: od 1000 do 3000 zł."),
        li("Stałe pozycjonowanie ośrodka — nowe podstrony, mapy, widoczność w AI, raporty w telefonach: od 3500 zł miesięcznie, przy kilku placówkach lub silnej konkurencji od 5500 zł."),
        p(
          "Gabinety psychologiczne znajdą więcej na stronie ",
          link("pozycjonowanie strony psychologa", "/pl/pozycjonowanie-strony-psychologa"),
          ", a przychodnie wielospecjalistyczne na stronie ",
          link("pozycjonowanie stron medycznych", "/pl/pozycjonowanie-stron-medycznych"),
          ". Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie ośrodka leczenia uzależnień: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Czym pozycjonowanie ośrodka uzależnień różni się od pozycjonowania przychodni?", "Często szuka bliska osoba, w pośpiechu; reklamy Google są ograniczone; o telefonie decyduje koszt albo kolejka NFZ; a ośrodki stacjonarne przyjmują pacjentów z całej Polski. Dlatego praca skupia się na podstronach form leczenia, stronie przyjęć, wizytówkach każdej placówki i tekstach sprawdzonych przez zespół."],
          ["Czy ośrodek z kontraktem NFZ potrzebuje pozycjonowania?", "Tak, jeśli ma wolne miejsca w części odpłatnej albo chce, żeby pacjenci trafiali do niego, a nie do placówki obok. Strona z jasną informacją o kolejce i dokumentach zmniejsza też liczbę telefonów, które nic nie wnoszą."],
          ["Czy można publikować ceny pobytu w ośrodku?", "Tak, cena to informacja, a nie reklama. Jeśli koszt zależy od długości pobytu i formy leczenia, wystarczą widełki i opis tego, co jest w cenie."],
          ["Ile trwa pozycjonowanie ośrodka leczenia uzależnień?", "Poprawki wizytówek Google mogą przynieść telefony w ciągu kilku tygodni. Nowa podstrona formy leczenia zwykle potrzebuje od trzech do sześciu miesięcy."],
          ["Ile kosztuje pozycjonowanie kliniki uzależnień?", "Audyt od 1000 zł jednorazowo, pojedyncze prace od 1000 do 3000 zł, stałe pozycjonowanie od 3500 zł miesięcznie, przy kilku placówkach lub silnej konkurencji od 5500 zł. Po kilku zdaniach o ośrodku dostajesz stałą cenę."],
          ["Kto pisze teksty o leczeniu uzależnień?", "Sprawdzam wyszukiwania, planuję podstrony i piszę szkice. Każde stwierdzenie medyczne zatwierdza Twój lekarz lub terapeuta, a jego nazwisko jest podpisane jako osoba sprawdzająca. Nie udzielam porad medycznych."],
          ["Czy pracujesz z ośrodkami spoza Warszawy?", "Tak. Pracuję z Warszawy, ale całość odbywa się zdalnie, a wyniki wyszukiwania i mapy sprawdzam tam, gdzie leży ośrodek."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie ośrodka leczenia uzależnień: co mi wysłać"),
        p(
          "Wyślij stronę, wizytówki Google wszystkich placówek, formy leczenia, sposób finansowania (NFZ, odpłatnie albo oba) i skąd teraz przychodzą pacjenci. Danych pacjentów nie potrzebuję. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
