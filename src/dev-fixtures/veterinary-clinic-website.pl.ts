// Landing page fixture: Tworzenie strony dla przychodni weterynaryjnej (PL),
// group «veterinary-clinic». Rewrite of the existing old-template page on the
// landing template, same address /pl/strona-dla-przychodni-weterynaryjnej.
// Phrases: strona dla przychodni weterynaryjnej, strona gabinetu
// weterynaryjnego, strona kliniki weterynaryjnej (H1, title, H2, FAQ). No PL
// design sibling, so the look gets one short H2. SEO:
// /pl/pozycjonowanie-strony-kliniki-weterynaryjnej — linked once.
// PL angles: dyżury i całodobowe lecznice, czipowanie, paszport dla psa,
// szczepienie przeciw wściekliźnie, zgody RODO.
// Kept from the old page: emergency first, open status, species, procedure
// prices, prevention, booking, local markup, end-of-life pages; all 6 old FAQ
// questions. Portfolio facts as in the EN fixture.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const veterinaryClinicWebsitePl = {
  lang: "pl",
  group: "veterinary-clinic",
  slug: "strona-dla-przychodni-weterynaryjnej",
  title: "Tworzenie strony dla przychodni weterynaryjnej",
  heading: "Tworzenie strony internetowej dla przychodni weterynaryjnej",
  excerpt:
    "Tworzę strony dla przychodni i gabinetów weterynaryjnych: telefon, informacja „otwarte teraz” i dojazd na pierwszym ekranie, podstrony według gatunków i specjalizacji, ceny zabiegów, kalendarz szczepień, zapisy online na wizyty planowe i fakty, które ChatGPT i Google cytują, gdy ktoś szuka weterynarza w pobliżu.",
  seo: {
    metaTitle: "Strona dla przychodni weterynaryjnej od 3000 zł | Bandziuk",
    metaDescription:
      "Strona przychodni weterynaryjnej: pilny kontakt na górze, „otwarte teraz”, gatunki i zabiegi, ceny, zapisy online, Mapy Google i odpowiedzi AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Otwarte teraz · do 20:00", "Nagły przypadek? Zadzwoń", "Psy · Koty · Króliki", "Umów wizytę"],
  heroVisual: "site",
  heroSite: {
    tone: "teal",
    brand: "Weterynarz Łapa",
    domain: "przychodnia-lapa.example",
    nav: ["Usługi", "Lekarze", "Cennik"],
    navCta: "Umów wizytę",
    title: "Weterynarz dla psów, kotów i królików na Bałutach",
    subline: "Nagły przypadek? Najpierw zadzwoń, powiemy, gdzie jechać od razu.",
    phoneLine: "Otwarte teraz · do 20:00",
    primary: "Zadzwoń",
    secondary: "Umów wizytę",
    banner: "Szczepienia szczeniąt i kociąt",
    bannerNote: "Pełny kalendarz szczepień na naszej stronie",
    rows: ["Szczepienie | w tym tygodniu", "Kontrola zębów | w przyszłym tygodniu"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona przychodni weterynaryjnej z pilnym kontaktem, usługami, cenami, godzinami i prośbą o wizytę, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona kliniki weterynaryjnej z zapisami online, podstronami gatunków i zabiegów, kilkoma językami lub placówkami, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona przychodni weterynaryjnej?",
      answer: "Strona przychodni weterynaryjnej potrzebuje telefonu, informacji „otwarte teraz” i dojazdu na pierwszym ekranie, podstron według gatunków i specjalizacji, podstron zabiegów z widełkami cen, profilaktyki i kalendarza szczepień, zapisów online na wizyty planowe z komunikatorem oraz danych dla Map Google i asystentów AI. Mniejsza strona kosztuje 3000–6000 zł, strona z zapisami, gatunkami i językami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "phone", title: "Pilny kontakt na górze", text: "Telefon, „otwarte teraz” i dojazd bez przewijania" },
        { _key: k("o"), iconName: "footprints", title: "Gatunki i specjalizacje", text: "Psy, koty, króliki, egzotyki, chirurgia, stomatologia" },
        { _key: k("o"), iconName: "tag", title: "Zabiegi z widełkami cen", text: "Na czym polega, jak wygląda rekonwalescencja i ile kosztuje" },
        { _key: k("o"), iconName: "calendar-check", title: "Zapisy na wizyty planowe", text: "Szczepienia i kontrole online, telefon wolny dla pilnych" },
        { _key: k("o"), iconName: "check", title: "Profilaktyka i szczepienia", text: "Kalendarz szczepień, czipowanie, paszport" },
        { _key: k("o"), iconName: "sparkles", title: "Fakty, które AI może zacytować", text: "Gatunki, godziny i dyżury zapisane tekstem" },
      ],
      prices: [
        { _key: k("r"), label: "Strona przychodni weterynaryjnej", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Zapisy online, gatunki, języki", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony otwierane w pośpiechu i edytowane przez właścicieli",
      subtitle:
        "Te strony robią to, co strona przychodni w najgorszym momencie tygodnia: od razu mówią, czy jest otwarte, przyjmują zgłoszenie bez telefonu i łatwo je zmienić. Warszawska pracownia felg ma informację „otwarte / zamknięte” liczoną z prawdziwych godzin, a klienci sprawdzają status zlecenia po numerze telefonu zamiast dzwonić. Dwujęzyczna strona psychoterapeuty z Mediolanu spokojnie mówi do osób, które się wahają, i pojawia się w odpowiedziach ChatGPT. Stronę przechowalni opon właściciel edytuje na jednym ekranie, strona nieruchomości pozbyła się spamu z formularzy bez CAPTCHA, a zespół agencji edukacyjnej sam edytuje swoją wielojęzyczną stronę.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "felgilab-wordpress-rebuild",
        "psychotherapist-website-milan",
        "tyre-storage-landing-page-with-editable-seo",
        "anti-spam-protection-for-website-forms",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla przychodni weterynaryjnej",
      subtitle: "W ciągu dnia roboczego dostajecie propozycję podstron, opis tego, jak zapisy zadziałają z Waszą recepcją, i stałą cenę.",
      contextLabel: "Nazwa przychodni lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Co macie teraz?", options: ["Jeszcze nie mamy strony", "Stronę z szablonu z numerem telefonu", "Starszą stronę na WordPressie", "Otwieramy drugą placówkę"] },
        { _key: k("z"), question: "Co strona ma robić najpierw?", options: ["Pokazywać godziny i dyżury", "Przyjmować zapisy na wizyty planowe", "Przyciągać na konkretne zabiegi", "Docierać do właścicieli zwierząt egzotycznych"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony internetowe dla przychodni, gabinetów i klinik weterynaryjnych: sam planuję strukturę, projektuję i programuję stronę, podłączam zapisy i oddaję panel, z którego korzysta recepcja, za cenę ustaloną przed startem prac. Stronę przychodni odwiedza się w warunkach, jakich nie zna większość firm: często późnym wieczorem, na telefonie, w strachu o zwierzę. Ten jeden fakt wyznacza całą strukturę."),

        h2("Pilny kontakt na stronie przychodni weterynaryjnej: telefon, godziny i dojazd na górze"),
        p("Właściciel, którego zwierzę źle się czuje o jedenastej w nocy, potrzebuje od razu trzech rzeczy: czy jesteście otwarci, numeru telefonu i drogi do Was. Jeśli trzeba ich szukać w menu albo przewijać, znajdzie je na stronie innej lecznicy. Dlatego pierwszy ekran na telefonie pokazuje:"),
        li("linijkę, czy przychodnia jest teraz otwarta i do której, liczoną z prawdziwych godzin"),
        li("telefon jako przycisk „zadzwoń” i jasną informację, co robić poza godzinami — Wasz dyżur albo najbliższa lecznica całodobowa"),
        li("adres z linkiem, który otwiera nawigację w telefonie, i informację, gdzie zaparkować ze zwierzęciem w transporterze"),
        p("Taki wskaźnik „otwarte teraz” zbudowałem dla warszawskiej pracowni, której klienci sprawdzają godziny przed przyjazdem. W przychodni ma jeszcze większe znaczenie."),

        h2("Podstrony według gatunków i specjalizacji na stronie kliniki weterynaryjnej"),
        p("Właściciele nie szukają najpierw zabiegu, tylko zwierzęcia. Ktoś z królikiem, papugą albo gadem szuka lecznicy, która je przyjmuje, bo wiele tego nie robi. Jeśli przyjmujecie, a nie napisaliście tego na osobnej podstronie, nie ma Was w tych wynikach. Strona dostaje:"),
        li("podstronę dla każdej grupy zwierząt: psy, koty, króliki i gryzonie, ptaki, gady"),
        li("podstrony specjalizacji: chirurgia, stomatologia, dermatologia, kardiologia, diagnostyka obrazowa"),
        li("profile lekarzy z kwalifikacjami, zainteresowaniami i zwierzętami, które leczą"),

        h2("Ceny zabiegów na stronie przychodni weterynaryjnej"),
        p("Za leczenie zwierząt płaci się bezpośrednio, często niespodziewanie, a właściciele szukają zabiegu razem z ceną. Przychodnia, która podaje widełki dla typowych zabiegów — sterylizacja, kastracja, czipowanie, usuwanie kamienia, USG — robi dwie rzeczy naraz: pojawia się w tych wyszukiwaniach i ogranicza telefony tylko o cenę. Każda podstrona zabiegu wyjaśnia, na czym polega, jak przygotować zwierzę, jak długo trwa rekonwalescencja i ile mniej więcej kosztuje, z dopiskiem, że ostateczna cena wynika z badania."),

        h2("Profilaktyka, szczepienia i czipowanie na stronie weterynarza"),
        p("Szczepienia, kontrole i rutynowa opieka zamieniają jednorazową wizytę w długą relację. Podstrony z kalendarzem szczepień szczeniąt i kociąt, obowiązkowym szczepieniem przeciw wściekliźnie, czipowaniem, paszportem na wyjazd za granicę, kontrolami według wieku i ochroną przed pasożytami trafiają do właścicieli, zanim coś się stanie. To moment, w którym zaczyna się relacja z przychodnią, i jednocześnie treści, których właściciele i asystenci AI szukają najczęściej."),

        h2("Zapisy online na wizyty planowe w przychodni weterynaryjnej"),
        p(
          "Kontrole, szczepienia i inne wizyty planowe można umawiać online, co zostawia telefon dla spraw, które go potrzebują. Zapisy działają na stronie z rodzajami wizyt i lekarzami albo przez moduł programu, w którym prowadzicie przychodnię, żeby dostępność była w jednym miejscu. Przypomnienie wychodzi przed wizytą, a obok formularza jest przycisk WhatsApp dla tych, którzy wolą napisać. Formularz pyta o właściciela, zwierzę i powód z krótkiej listy, nic więcej. Ogólnie o zapisach piszę na stronie ",
          link("strona z rezerwacją online", "/pl/strona-z-rezerwacja-online"),
          ".",
        ),

        h2("Spokojny wygląd strony weterynaryjnej i podstrony o pożegnaniu ze zwierzęciem"),
        p("Strona przychodni powinna być ciepła, ale czytelna: prawdziwe zdjęcia zespołu i pacjentów za zgodą właścicieli zamiast zdjęć z banku, duży tekst, wyraźne przyciski. Każda przychodnia oferuje też usługi związane z końcem życia zwierzęcia i te podstrony potrzebują innego tonu niż reszta strony: cichego, rzeczowego, bez języka marketingu. Co się dzieje, czy możliwa jest wizyta domowa, jakie są możliwości potem, jak umówić to telefonicznie. Dobrze napisane mówią o przychodni więcej niż jakakolwiek inna podstrona."),

        h2("Przychodnia weterynaryjna w Mapach Google: godziny, dyżury i dane strukturalne"),
        p(
          "Większość właścicieli zaczyna od wyszukania weterynarza w pobliżu. Strona to wspiera danymi strukturalnymi VeterinaryCare — adres, telefon, godziny, dyżury, leczone zwierzęta — zgodnymi słowo w słowo z wizytówką Google, oraz podstroną każdej placówki, jeśli macie kilka. Stała praca nad pozycją w mapach, opiniami i wizytówką jest opisana na stronie ",
          link("pozycjonowanie strony kliniki weterynaryjnej", "/pl/pozycjonowanie-strony-kliniki-weterynaryjnej"),
          ".",
        ),

        h2("Strona przychodni weterynaryjnej, którą czytają ChatGPT, Perplexity i Gemini"),
        p("Właściciele pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „weterynarza w pobliżu, który leczy króliki” czy „lecznicę otwartą w niedzielę”. Asystent odpowiada z tego, co może przeczytać. Dlatego gatunki, specjalizacje, godziny, dyżury, zabiegi i widełki cen trafiają do HTML jako tekst, z danymi strukturalnymi, które je nazywają. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie przychodni przez asystentów generatywnych to GEO. Tak zbudowałem stronę psychoterapeuty z Mediolanu i jej nowe podstrony pojawiają się już w odpowiedziach ChatGPT."),
        p(
          "Utrzymanie się w tych odpowiedziach miesiąc po miesiącu opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Szablon strony weterynaryjnej czy strona przychodni na zamówienie"),
        p("Szablony i strony dołączane do programów dla lecznic pozwalają szybko pojawić się w sieci i dla nowego gabinetu z jednym lekarzem to rozsądny start. Ich ograniczenia widać przy podstronach gatunków, cenach zabiegów, pilnym kontakcie ułożonym pod telefon, zapisach dopasowanych do recepcji i danych strukturalnych. Strona na zamówienie powstaje na WordPressie albo Next.js wokół Waszej przychodni, a domena, kod i treści zostają u Was."),

        h2("Ile kosztuje strona internetowa dla przychodni weterynaryjnej"),
        li("Strona przychodni z pilnym kontaktem, usługami, widełkami cen, godzinami, dojazdem i prośbą o wizytę: 3000–6000 zł."),
        li("Strona kliniki z zapisami online, podstronami gatunków i zabiegów, kilkoma językami lub placówkami: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Po starcie płacicie za hosting i domenę, bez miesięcznej opłaty dla mnie. Etapy pracy opisuję na stronie ",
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
      title: "Strona dla przychodni weterynaryjnej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona dla przychodni weterynaryjnej?", "3000–6000 zł za stronę z pilnym kontaktem, usługami, widełkami cen, godzinami i prośbą o wizytę; od 8500 zł z zapisami online, podstronami gatunków i zabiegów oraz kilkoma językami lub placówkami. Projekt jest w cenie. Opiszcie przychodnię, a podam stałą cenę."],
          ["Czy strona może pokazywać, czy jesteśmy teraz otwarci?", "Tak, z prawdziwych godzin, łącznie z osobnymi dyżurami. Taki wskaźnik zbudowałem dla warszawskiej pracowni, której klienci sprawdzają godziny przed przyjazdem; w przychodni to jedna z najważniejszych rzeczy na stronie."],
          ["Czy powinniśmy publikować ceny zabiegów?", "Pełny cennik nie jest konieczny, ale widełki dla typowych zabiegów warto podać. Właściciele szukają zabiegów razem z ceną, więc milczenie wyklucza Was z tych wyszukiwań, a widełki ograniczają telefony tylko o cenę."],
          ["Po co osobne podstrony według gatunków?", "Bo tak szukają właściciele, zwłaszcza zwierząt mniej typowych. Ktoś z królikiem, gadem albo ptakiem szuka lecznicy, która je przyjmuje; jeśli przyjmujecie, a nie ma tego na osobnej podstronie, nie ma Was w wynikach."],
          ["Czy właściciele mogą zapisywać się online na wizyty planowe?", "Tak. Kontrole, szczepienia i inne wizyty planowe umawia się bez telefonu, co zostawia linię dla pilnych przypadków. Obok formularza może działać przycisk komunikatora dla tych, którzy wolą napisać."],
          ["Czy będziemy mogli sami zmieniać godziny i ceny?", "Tak. Godziny, dyżury, ceny, lekarzy i teksty zmieniacie w panelu bez programisty. Najważniejsze są godziny: błędna godzina otwarcia na stronie jest gorsza niż jej brak."],
          ["Czy tworzysz strony przychodni w kilku językach?", "Tak, z każdym językiem pod własnymi adresami i hreflang, żeby każda wersja trafiała do swoich właścicieli. To ważne w dużych miastach, gdzie mieszka wielu obcokrajowców."],
          ["Czy właściciele znajdą przychodnię przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: gatunki, specjalizacje, godziny i dyżury zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać, więc fakty na zdjęciach są dla nich niewidoczne."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę dla przychodni weterynaryjnej: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony albo wizytówki Google, listę leczonych zwierząt i specjalizacji, godziny i dyżury, opis tego, jak recepcja dziś umawia wizyty i z jakiego programu korzysta, oraz potrzebne języki. Odpowiem propozycją podstron i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
