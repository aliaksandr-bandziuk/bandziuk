// Landing page fixture: strona internetowa dla firmy klimatyzacyjnej i
// grzewczej (PL), group «hvac-website-design». Stage 3 of the GSC
// marked-queries plan (06.12.2026): EN /hvac-website-design listed «create
// PL, RU»; no PL phrase in the export. Owner's decision 06.12: one PL/RU
// website page per trade, attached to the EN «website design» page;
// /hvac-websites stays EN-only. This page covers both the build and the design.
//
// Format follows /pl/strona-internetowa-dla-zlotej-raczki: «Ty» voice, prices
// from /pl/cennik (prosta 3000–6000 zł, pełna od 8500 zł, projekt w cenie).
// Polish specifics: a first screen that follows the season (klimatyzacja
// latem, ogrzewanie i pompy ciepła jesienią), awaria / serwis vs montaż,
// umowy serwisowe, raty and dofinansowanie (Czyste Powietrze as an example,
// no amounts), certyfikaty F-gazowe (authority not named), blok + zgoda
// wspólnoty «często».
// Pair: SEO → /pl/pozycjonowanie-strony-firmy-klimatyzacyjnej.
// Owner's rules: never say there are no clients from the visitor's segment;
// every page covers AI search.
import { p, h2, li, ol, link, k } from "./pt";

export const hvacWebsiteDesignPl = {
  lang: "pl",
  group: "hvac-website-design",
  slug: "strona-internetowa-dla-firmy-klimatyzacyjnej",
  title: "Tworzenie strony internetowej dla firmy klimatyzacyjnej",
  heading: "Tworzenie strony internetowej dla firmy klimatyzacyjnej i grzewczej (HVAC)",
  excerpt:
    "Projektuję i buduję strony internetowe dla firm klimatyzacyjnych i grzewczych: pierwszy ekran, który zmienia się z sezonem, osobna droga dla awarii i dla montażu, umowy serwisowe, raty i dofinansowanie przy cenach pomp ciepła oraz certyfikaty przy przyciskach — projekt w cenie.",
  seo: {
    metaTitle: "Tworzenie strony dla firmy klimatyzacyjnej — od 3000 zł",
    metaDescription:
      "Strona dla firmy HVAC: sezonowy pierwszy ekran, awarie i montaż, umowy serwisowe, pompy ciepła z ratami i dofinansowaniem, certyfikaty, AI. Od 3000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Widoczność w ChatGPT i AI", "Od 3000 zł", "Klimatyzacja, pompy ciepła, wentylacja"],
  heroPhonePoints: ["Zadzwoń · Awaria", "Montaż klimatyzacji — cena", "Umowa serwisowa", "Certyfikaty F-gazowe"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Prosta strona internetowa dla firmy klimatyzacyjnej i grzewczej, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona firmy HVAC z sezonowym pierwszym ekranem, podstronami usług, umowami serwisowymi, formularzem i pozycjonowaniem lokalnym na start, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie podstrony i funkcje powinna mieć strona internetowa dla firmy klimatyzacyjnej?",
      answer: "Strona internetowa firmy klimatyzacyjnej i grzewczej potrzebuje pierwszego ekranu, który zmienia się z sezonem, dwóch dróg — dla awarii i dla montażu — umów serwisowych porównanych w jednym miejscu, rat i dofinansowania przy cenach pomp ciepła oraz certyfikatów przy przyciskach. Prosta strona kosztuje 3000–6000 zł, wersja z podstronami usług, umowami serwisowymi i SEO lokalnym od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "activity", title: "Pierwszy ekran zmienia się z sezonem", text: "Klimatyzacja latem, ogrzewanie jesienią" },
        { _key: k("o"), iconName: "phone", title: "Awaria i montaż", text: "Dwie drogi od pierwszego ekranu" },
        { _key: k("o"), iconName: "layers", title: "Umowy serwisowe", text: "Pakiety porównane w jednym miejscu" },
        { _key: k("o"), iconName: "credit-card", title: "Raty i dofinansowanie przy cenach", text: "Pompy ciepła bez obiecywania kwot" },
        { _key: k("o"), iconName: "shield-check", title: "Certyfikaty i gwarancja", text: "F-gazy, autoryzacje, obok przycisków" },
        { _key: k("o"), iconName: "sparkles", title: "Usługi i ceny czytelne dla ChatGPT", text: "Tekst i dane strukturalne zamiast grafik" },
      ],
      prices: [
        { _key: k("r"), label: "Prosta strona firmy HVAC", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Sezonowy pierwszy ekran, usługi, umowy serwisowe, SEO lokalne", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Strony lokalnych firm usługowych, które zaprojektowałem i zbudowałem",
      subtitle:
        "Warsztat samochodowy, przechowalnia opon, pracownia renowacji felg, firma remontowo-inwestycyjna i przebudowa strony biura architektonicznego. Ze stroną firmy klimatyzacyjnej łączy je to samo: usługi z cenami, krótka droga do telefonu i zdjęcia prawdziwej pracy.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "architecture-website-rebuild-and-seo-scan",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony internetowej dla firmy klimatyzacyjnej",
      subtitle: "Odpowiadam w ciągu jednego dnia roboczego: proponuję układ strony i podaję stałą cenę.",
      contextLabel: "Nazwa firmy, wizytówka Google lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Czego chcesz więcej?", options: ["Montaży klimatyzacji", "Pomp ciepła", "Rekuperacji", "Umów serwisowych"] },
        { _key: k("z"), question: "Czy masz dziś stronę?", options: ["Nie mam", "Mam starą", "Tylko wizytówka Google", "Profil w mediach społecznościowych"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Projektuję i buduję strony internetowe dla firm klimatyzacyjnych i grzewczych od początku do końca sam — układ, grafikę, teksty i uruchomienie — więc rozmawiasz z jedną osobą i znasz cenę z góry. Strona firmy HVAC sprzedaje różne rzeczy w różnych porach roku: latem klimatyzację, jesienią pompy ciepła i serwis ogrzewania."),

        h2("Tworzenie strony internetowej dla firmy klimatyzacyjnej: pierwszy ekran, który zmienia się z sezonem"),
        p("W czasie upałów klient szuka montażu klimatyzacji i chce wiedzieć, kiedy przyjedziesz. Jesienią pyta o pompę ciepła, dofinansowanie i przegląd przed sezonem grzewczym. Pierwszy ekran strony pokazuje to, czego ludzie szukają w danym miesiącu, z realnym terminem montażu, a zmieniasz go sam jednym kliknięciem w panelu."),

        h2("Awaria czy montaż: dwie drogi na stronie firmy HVAC"),
        p("Na stronę trafiają dwie różne osoby. Pierwszej klimatyzacja przestała chłodzić albo pompa ciepła pokazuje błąd, i chce, żeby ktoś przyjechał szybko. Druga planuje montaż i porównuje oferty przez kilka tygodni."),
        li("awaria i serwis: duży przycisk telefonu, czas reakcji, obszar, cena przyjazdu"),
        li("montaż: podstrony urządzeń i usług z cenami, realizacje, formularz z pytaniami o metraż i budynek"),

        h2("Umowy serwisowe na stronie firmy klimatyzacyjnej: pakiety w jednym miejscu"),
        p("Umowa serwisowa to stały przychód poza sezonem, ale tylko wtedy, gdy klient rozumie ją w kilka sekund. Strona pokazuje dwa–trzy pakiety obok siebie: co obejmuje przegląd, jak często, w jakim czasie przyjeżdżasz przy awarii i ile to kosztuje rocznie. Przycisk przy każdym pakiecie wysyła zgłoszenie od razu, bez rozmowy."),

        h2("Ceny montażu, raty i dofinansowanie do pomp ciepła na stronie"),
        p("Montaż klimatyzacji i pompy ciepła klienci porównują ceną, więc strona podaje widełki z informacją, co obejmują. Przy pompach ciepła obok ceny stoi rata miesięczna, jeśli oferujesz finansowanie, i krótka informacja o dofinansowaniu — na przykład z programu Czyste Powietrze — z datą aktualizacji i bez obiecywania kwot, bo warunki programów się zmieniają."),
        p("Klimatyzacja w mieszkaniu w bloku dostaje osobny akapit: gdzie stanie jednostka zewnętrzna i że często potrzebna jest zgoda wspólnoty albo spółdzielni. To pytanie, które powstrzymuje klienta przed zamówieniem."),

        h2("Certyfikaty F-gazowe, autoryzacje i gwarancja na stronie firmy HVAC"),
        p("Klient sprawdza, czy firma może pracować z czynnikami chłodniczymi i czy montaż nie odbierze mu gwarancji producenta. Te informacje stoją obok przycisków, a nie w stopce:"),
        li("certyfikaty F-gazowe dla pracowników i dla firmy"),
        li("autoryzacje producentów i gwarancja na montaż"),
        li("faktura, raty i sposoby płatności"),
        li("opinie z wizytówki Google, które wymieniają pracę i miejscowość"),

        h2("Prawdziwi technicy i auta zamiast zdjęć z banku"),
        p("Zdjęcia z banku z uśmiechniętym monterem w czystym kombinezonie klienci rozpoznają od razu. Twoja ekipa, Twoje auta i Twoje realizacje — jednostka na elewacji, pompa ciepła przy domu, rekuperator na poddaszu — budują zaufanie i mówią wyszukiwarce, czym naprawdę się zajmujesz."),

        h2("Szablon czy projekt indywidualny strony dla firmy klimatyzacyjnej"),
        p("Gotowy szablon da się uruchomić szybko, ale zwykle nie ma sezonowego pierwszego ekranu, dwóch dróg ani porównania umów serwisowych. Projektuję stronę pod Twoje usługi i zdjęcia, a ceny, pakiety i realizacje zmieniasz sam w prostym panelu, także z telefonu."),

        h2("Strona firmy klimatyzacyjnej, którą ChatGPT i Google AI Overviews potrafią przeczytać"),
        p(
          "Część klientów pyta ChatGPT, Perplexity, Gemini albo podsumowania AI w Google, ile kosztuje klimatyzacja z montażem albo jaka pompa ciepła do domu i kto ją zamontuje w okolicy. Asystent poleca firmy, o których może coś przeczytać. Urządzenia, usługi, ceny, obszar i certyfikaty zapisane tekstem, z danymi strukturalnymi, sprawiają, że ma co zacytować. Obecność w odpowiedziach asystentów ma dwie nazwy: generative engine optimization (GEO) i answer engine optimization (AEO). Dalszą pracę opisuję na stronie ",
          link("pozycjonowanie w AI i ChatGPT", "/pl/oferty/pozycjonowanie-w-ai-i-chatgpt"),
          ".",
        ),

        h2("Pozycjonowanie strony firmy klimatyzacyjnej po uruchomieniu"),
        p(
          "Strona jest od początku przygotowana do wyszukiwarki: podstrony montażu, pomp ciepła, rekuperacji i serwisu, realizacje z miejscowościami, spójne dane z wizytówką Google. Stałą pracę nad widocznością i przygotowanie sezonu opisuję na stronie ",
          link("pozycjonowanie strony firmy klimatyzacyjnej i grzewczej", "/pl/pozycjonowanie-strony-firmy-klimatyzacyjnej"),
          ".",
        ),

        h2("Jak powstaje strona internetowa dla firmy klimatyzacyjnej"),
        ol("Brief. Przesyłasz listę usług i urządzeń, orientacyjne ceny, pakiety serwisowe, obszar i zdjęcia realizacji. Wiadomość głosowa też wystarczy."),
        ol("Projekt na telefon. Sezonowy pierwszy ekran, dwie drogi i pakiety serwisowe uzgadniamy na ekranie telefonu."),
        ol("Wykonanie. Strona jest szybka, a ceny, pakiety i pierwszy ekran zmieniasz sam w prostym panelu."),
        ol("Uruchomienie. Formularz, powiadomienia, analityka i wizytówka Google są połączone; dostajesz krótką instrukcję."),
        p(
          "Ogólnie o tym, jak buduję strony, piszę na stronie ",
          link("tworzenie stron internetowych", "/pl/oferty/tworzenie-stron-internetowych"),
          ".",
        ),

        h2("Ile kosztuje stworzenie strony internetowej dla firmy klimatyzacyjnej"),
        p("Cena obejmuje projekt graficzny i wykonanie:"),
        li("Prosta strona — strona główna, usługi z cenami, realizacje, o firmie, formularz: od 3000 do 6000 zł."),
        li("Pełna strona z sezonowym pierwszym ekranem, podstronami usług, umowami serwisowymi, formularzem i pozycjonowaniem lokalnym na start: od 8500 zł."),
        p(
          "Po uruchomieniu płacisz za hosting i domenę, a mnie tylko za zmiany, o które poprosisz. Widełki są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Tworzenie strony internetowej dla firmy klimatyzacyjnej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje stworzenie strony internetowej dla firmy klimatyzacyjnej?", "Od 3000 do 6000 zł za prostą stronę i od 8500 zł za pełną z sezonowym pierwszym ekranem, podstronami usług, umowami serwisowymi i pozycjonowaniem lokalnym na start. Projekt jest w cenie, a po krótkim opisie firmy podaję stałą cenę."],
          ["Czy sam mogę zmieniać pierwszy ekran na sezon?", "Tak. Pierwszy ekran, ceny, pakiety serwisowe i realizacje edytujesz w prostym panelu, także z telefonu."],
          ["Czy pokazywać ceny montażu na stronie?", "Tak, jako widełki z informacją, co obejmują. Klienci porównują ceny, a ci, którzy znają widełki, chętniej wysyłają zapytanie."],
          ["Czy pisać na stronie o dofinansowaniu do pomp ciepła?", "Tak, krótko i z datą aktualizacji, bez obiecywania kwot. Klienci szukają pompy razem z dofinansowaniem, a warunki programów się zmieniają."],
          ["Po co osobna sekcja umów serwisowych?", "Bo serwis daje przychód poza sezonem, a klient podpisuje umowę tylko wtedy, gdy w kilka sekund rozumie, co obejmuje i ile kosztuje."],
          ["Czy strona pomoże mi pojawić się w Mapach Google?", "Strona jest do tego przygotowana: podstrony usług, realizacje z miejscowościami i spójne dane z wizytówką. Wynik w mapach zależy też od wizytówki i opinii — mogę je skonfigurować i dalej prowadzić."],
          ["Czy ChatGPT i inni asystenci wymienią moją firmę?", "To zależy od tego, co strona mówi wprost. ChatGPT, Perplexity i Gemini wymieniają firmy, których urządzenia, ceny, obszar i certyfikaty stoją tekstem i zgadzają się z wizytówką Google."],
          ["Czy współpraca może być zdalna, jeśli działam poza Warszawą?", "Tak. Pracuję zdalnie z Warszawy, po polsku, z firmami z całej Polski. Brief możesz przesłać jako wiadomość głosową, a projekt oglądasz na telefonie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę internetową dla firmy klimatyzacyjnej: co mi wysłać"),
        p(
          "Wyślij nazwę firmy, link do wizytówki Google albo obecnej strony, listę usług i urządzeń, pakiety serwisowe, obszar i kilka zdjęć realizacji. Odpowiem z propozycją układu i stałą ceną. Skorzystaj z ",
          link("formularza powyżej", "#quote"),
          " albo napisz na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
