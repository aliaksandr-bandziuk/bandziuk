// Landing page fixture: pozycjonowanie stron medycznych (PL), group «medical-seo».
// Stage 3 of the GSC marked-queries plan (04.12.2026): EN /medical-seo (3,410
// a month across its phrases) and RU /ru/prodvizhenie-medicinskogo-saita
// (81 impressions a week) had no PL version. Market version for Polish
// private practices and clinics — written for this market, not translated.
//
// Axis: the Polish patient chooses between NFZ and private care, and between
// ZnanyLekarz, the clinic chains and the practice's own site; a practice
// publishes information, not advertising. Rules wording as checked in
// claude/medical-ad-claims.md (art. 14 ust. 1 ustawy o działalności
// leczniczej, art. 71 KEL, uchwała NRL 29/11/VI).
//
// Cannibalisation: the individual doctor → /pl/pozycjonowanie-strony-lekarza;
// clinics in Warsaw → /pl/oferty/pozycjonowanie-strony-przychodni-warszawa
// (this page stays national and sends Warsaw clinics there); dentists, aesthetic
// medicine, physiotherapy and hair transplant have their own PL pages; building
// the site → /pl/strona-internetowa-dla-lekarza.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const medicalSeoPl = {
  lang: "pl",
  group: "medical-seo",
  slug: "pozycjonowanie-stron-medycznych",
  title: "Pozycjonowanie stron medycznych",
  heading: "Pozycjonowanie strony przychodni i gabinetu: SEO medyczne w całej Polsce",
  excerpt:
    "Zajmuję się pozycjonowaniem stron medycznych — prywatnych gabinetów, praktyk specjalistycznych i przychodni: podstrony usług i badań, wizytówka Google dla każdej placówki, ZnanyLekarz, rejestracja online, ceny tekstem i informacja bez cech reklamy, mierzone w zapisach na wizyty.",
  seo: {
    metaTitle: "Pozycjonowanie stron medycznych i przychodni | Bandziuk",
    metaDescription:
      "SEO medyczne dla gabinetów i przychodni: podstrony usług, wizytówka Google, ZnanyLekarz, NFZ i ceny, informacja bez cech reklamy, odpowiedzi AI. Od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Gabinety i przychodnie prywatne", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Kardiolog prywatnie", "NFZ i prywatnie", "Umów wizytę online", "Cennik badań"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO placówki medycznej: strona i wizytówka Google", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace SEO: podstrony usług i badań, cennik, dane strukturalne, profile", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony gabinetu lub przychodni", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie stron medycznych?",
      answer: "Pozycjonowanie stron medycznych obejmuje podstronę każdej usługi i badania, które chcecie częściej wykonywać, wizytówkę Google dla każdej placówki, uporządkowane profile w ZnanyLekarz, cennik i informację o NFZ tekstem, rejestrację online i treści zatwierdzone przez lekarzy. Audyt kosztuje od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Podstrona każdej usługi i badania", text: "USG, holter, konsultacja, zabieg — według wyszukiwań" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google dla każdej placówki", text: "Kategoria, usługi, godziny i właściwa podstrona" },
        { _key: k("o"), iconName: "file-text", title: "NFZ i ceny zapisane tekstem", text: "Co na skierowanie, co prywatnie i za ile" },
        { _key: k("o"), iconName: "phone", title: "Rejestracja online w dwóch kliknięciach", text: "Kalendarz z systemu albo prośba o termin" },
        { _key: k("o"), iconName: "shield-check", title: "Informacja bez cech reklamy", text: "Treści zatwierdzone przez lekarzy, z datą" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI w Google", text: "Fakty o placówce, które asystent może zacytować" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO placówki medycznej", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie gabinetu lub przychodni", value: "od 3500 zł / mies.", note: "podstrony, mapy, opinie, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: lokalne firmy usługowe, które pozycjonowałem",
      subtitle:
        "Pozycjonowanie firm usługowych, które zdobywają klientów z wyszukiwarki, map i opinii — ta sama praca, której potrzebuje prywatna placówka medyczna: podstrony usług i lokalizacji, mocna wizytówka Google i raporty w telefonach i zapisach.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony gabinetu lub przychodni",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa placówki albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jaką placówkę prowadzicie?", options: ["Gabinet jednego lekarza", "Praktyka specjalistyczna", "Przychodnia", "Kilka placówek"] },
        { _key: k("z"), question: "Jak przyjmujecie pacjentów?", options: ["Tylko prywatnie", "Tylko NFZ", "NFZ i prywatnie"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron medycznych: prywatnych gabinetów, praktyk specjalistycznych i przychodni w całej Polsce. Robię to sam, od audytu po kod: podstrony usług i badań, wizytówki Google, profile w ZnanyLekarz, cennik i rejestrację online. Wynik liczę w zapisach na wizyty, a nie w ruchu na stronie."),

        h2("Pozycjonowanie stron medycznych: gdzie pacjent wybiera placówkę"),
        p("Pacjent szukający kardiologa albo USG tarczycy zanim się zapisze, zagląda zwykle w cztery miejsca:"),
        li("mapa Google — trzy placówki z oceną, godzinami i telefonem, pokazane jako pierwsze przy „kardiolog prywatnie [miasto]”"),
        li("ZnanyLekarz — kalendarz, opinie i ceny, często wyżej niż strona samej placówki"),
        li("zwykłe wyniki, w których strona gabinetu konkuruje z sieciami przychodni i portalami zdrowotnymi"),
        li("odpowiedzi AI — przegląd od AI w Google i asystenci tacy jak ChatGPT, Perplexity i Gemini, które coraz częściej wskazują placówki z nazwy"),
        p(
          "Pozycjonowanie strony medycznej pracuje na wszystkich czterech. Placówka prywatna ma kilka lokalizacji i krótką listę usług, których chce więcej, więc praca jest skupiona, a efekt łatwo prześledzić. Jeśli chodzi o jednego lekarza i jego nazwisko, a nie o placówkę, właściwa jest strona ",
          link("pozycjonowanie strony lekarza", "/pl/pozycjonowanie-strony-lekarza"),
          ".",
        ),

        h2("NFZ czy prywatnie: podstrony, które odpowiadają na pierwsze pytanie pacjenta"),
        p("Pierwsze pytanie polskiego pacjenta brzmi zwykle nie „gdzie”, tylko „czy na NFZ i jak długo się czeka, a jeśli prywatnie, to za ile”. Strona, która tego nie mówi, traci pacjenta na rzecz ZnanyLekarz albo sieci, która mówi. Dlatego każda podstrona usługi zawiera:"),
        li("czy usługa jest dostępna na NFZ, czy potrzebne jest skierowanie i jak się zapisać"),
        li("cenę wizyty prywatnej albo badania, zapisaną tekstem, a nie na obrazku"),
        li("lekarzy, którzy ją wykonują, z linkiem do ich profili"),
        li("przycisk zapisu albo telefonu na każdej podstronie"),
        p("Ceny na własnej stronie są wprost dopuszczone przez uchwałę Naczelnej Rady Lekarskiej, a dla wyszukiwarki i asystentów AI to jeden z najczęściej cytowanych faktów o placówce."),

        h2("Podstrony usług i badań w pozycjonowaniu strony przychodni"),
        p("Pacjenci wpisują usługę albo problem, a nie „przychodnia”: „holter EKG prywatnie”, „USG piersi Wrocław”, „konsultacja dermatologiczna znamiona”. Jedna strona „Usługi” nie wypozycjonuje się na żadne z nich. Każda usługa, której chcecie więcej, dostaje własną podstronę: dla kogo jest, jak się przygotować, jak wygląda wizyta, kto ją wykonuje, ile kosztuje i jak się zapisać."),
        h3("Specjalizacje lekarskie: kardiologia, endokrynologia, ginekologia i inne"),
        p("Podstrona specjalizacji opisuje, z czym pacjenci przychodzą, jakie badania są na miejscu i którzy lekarze przyjmują. Dla pacjenta to odpowiedź na pytanie, czy nie będzie odsyłany dalej."),
        h3("Badania i diagnostyka: USG, EKG, holter, badania laboratoryjne"),
        p("Badania mają najwięcej wyszukiwań z ceną i miastem. Podstrona badania mówi, jak się przygotować, ile trwa, kiedy jest wynik i ile kosztuje — dokładnie to, o co pacjent pyta rejestrację przez telefon."),
        p(
          "Swoje strony mają gabinety stomatologiczne, ",
          link("kliniki medycyny estetycznej", "/pl/pozycjonowanie-strony-kliniki-medycyny-estetycznej"),
          " i ",
          link("gabinety fizjoterapii", "/pl/pozycjonowanie-strony-gabinetu-fizjoterapii"),
          ", bo pacjenci tych placówek szukają inaczej.",
        ),

        h2("Wizytówka Google przychodni i gabinetu: osobno dla każdej placówki"),
        p("Przy „ginekolog [miasto]” albo „przychodnia otwarta w sobotę” o większości telefonów decyduje mapa. Wynik zależy od wizytówki Google: właściwej kategorii głównej (Przychodnia, Lekarz specjalista, Laboratorium medyczne), listy usług, godzin, prawdziwych zdjęć placówki i linku do odpowiedniej podstrony, a nie do strony głównej. Placówka z dwiema czy trzema lokalizacjami potrzebuje wizytówki i podstrony dla każdej."),
        p(
          "Google pozwala też na osobne wizytówki lekarzy. W przychodni z kilkoma lekarzami trzeba je ustawić świadomie, żeby wspierały wizytówkę placówki, a nie z nią konkurowały. Placówki w Warszawie mają osobną stronę: ",
          link("pozycjonowanie strony przychodni w Warszawie", "/pl/oferty/pozycjonowanie-strony-przychodni-warszawa"),
          ".",
        ),

        h2("ZnanyLekarz a własna strona placówki medycznej"),
        p("ZnanyLekarz daje kalendarz i widoczność wśród pacjentów, którzy szukają w serwisie. To jednak strona serwisu: obok Waszego profilu pojawiają się inne placówki, a zasady ustala platforma. Własna strona nie konkuruje z profilem, tylko go uzupełnia: można osadzić na niej kalendarz z ZnanyLekarz albo z systemu gabinetowego, a profile lekarzy w serwisie linkują do podstron placówki."),
        p("Najważniejsze jest, żeby dane placówki — nazwa, adres, telefon, godziny, lista lekarzy — brzmiały tak samo na stronie, w Google i w ZnanyLekarz. Rozbieżności kosztują pozycje w mapie i zaufanie asystentów AI."),

        h2("Informacja bez cech reklamy na stronie medycznej"),
        p("Treść i forma informacji o udzielanych świadczeniach nie mogą mieć cech reklamy — to art. 14 ust. 1 ustawy o działalności leczniczej, który obejmuje każdy podmiot wykonujący działalność leczniczą, od praktyki jednego lekarza po przychodnię. Od 1 stycznia 2025 roku art. 71 Kodeksu Etyki Lekarskiej pozwala lekarzowi posługiwać się informacją o usługach zgodną z zasadami etyki i czyni go odpowiedzialnym także za informację opublikowaną w jego imieniu przez osoby trzecie, w tym przez agencję i wykonawcę strony."),
        p("W praktyce pozycjonowanie placówki medycznej opiera się na faktach: zakres usług, lekarze z kwalifikacjami, godziny, ceny, NFZ. Bez określeń „najlepsza przychodnia”, obietnic efektów, porównań z innymi placówkami i opinii pacjentów cytowanych na stronie — po opinie odsyłam do Google i ZnanyLekarz. To ogólny opis przepisów, a nie porada prawna; przy wątpliwościach ostatnie słowo ma prawnik albo izba lekarska."),

        h2("Rejestracja online i RODO na stronie gabinetu i przychodni"),
        p("Każdy dodatkowy krok między wynikiem wyszukiwania a zapisem traci pacjentów. Przycisk zapisu i telefonu przypięty na każdej podstronie, kalendarz z systemu gabinetowego albo z ZnanyLekarz i przypomnienie SMS załatwiają większość z nich."),
        p("Formularze wymagają ostrożności: dane o zdrowiu to w RODO szczególna kategoria danych. Formularz zapisu prosi tylko o imię, kontakt i preferowany termin, objawy zostawia na rozmowę, a piksele reklamowe nie stoją na podstronach rejestracji. Ostateczną ocenę daje inspektor ochrony danych albo prawnik."),

        h2("E-E-A-T na stronie medycznej: autor, lekarz zatwierdzający i data"),
        p("Google traktuje strony o zdrowiu jako „Your Money or Your Life” i oczekuje wyraźnego doświadczenia, wiedzy, autorytetu i wiarygodności (E-E-A-T). Dla placówki oznacza to:"),
        li("każda podstrona usługi ma nazwisko lekarza, który ją napisał albo zatwierdził, z tytułem i linkiem do profilu"),
        li("podstrony mają datę publikacji i datę ostatniego przeglądu"),
        li("zabiegi są opisane razem z przeciwwskazaniami, bez gwarancji efektu"),
        li("treści dają informację ogólną, a nie poradę dla konkretnego pacjenta"),
        p("Ja przygotowuję strukturę, dane o wyszukiwaniach i szkice; lekarze sprawdzają i zatwierdzają treści medyczne przed publikacją."),

        h2("Techniczne SEO strony medycznej: szybkość, kalendarze i dane strukturalne"),
        p("Większość stron placówek traci pozycje na podstawach:"),
        li("podstrony spowolnione przez kalendarze, czaty i wideo, które na telefonie ładują treść dłużej niż 2,5 sekundy"),
        li("strony z kreatorów medycznych z tym samym tekstem na setkach placówek"),
        li("nazwa, adres i telefon zapisane inaczej na stronie, w wizytówce i w katalogach"),
        li("brak danych strukturalnych — MedicalClinic albo Physician — z nazwą, specjalizacjami, lokalizacjami i godzinami"),
        p(
          "Jeśli strona wymaga więcej niż poprawek, jak buduję strony placówek, opisuję na stronie ",
          link("strona internetowa dla lekarza i przychodni", "/pl/strona-internetowa-dla-lekarza"),
          ".",
        ),

        h2("Pozycjonowanie stron medycznych w ChatGPT i przeglądzie AI w Google (GEO, AEO)"),
        p("Pacjenci pytają asystenta, która przychodnia w mieście robi holter w sobotę albo gdzie zrobić USG prywatnie bez długiego czekania, zanim otworzą jakąkolwiek stronę. Odpowiedź powstaje z tego, co asystent potrafi przeczytać i sprawdzić: Waszych podstron, wizytówki Google, ZnanyLekarz i opinii. Dla placówki optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("specjalizacje, usługi, badania, lokalizacje, godziny, NFZ, ceny i języki zapisane tekstem"),
        li("odpowiedzi na częste pytania pacjentów na podstronach usług, zatwierdzone przez lekarza"),
        li("te same dane placówki na stronie, w wizytówce i w ZnanyLekarz"),
        li("dane strukturalne łączące placówkę, jej lekarzy i lokalizacje"),
        p(
          "Sprawdzam, jak asystenci opisują placówkę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Pozycjonowanie a marketing medyczny: czego specjalista SEO nie robi"),
        p("Marketing medyczny to szersze pole: reklamy, social media, mailing, czasem infolinia. Wiele firm sprzedających SEO medyczne to agencje, które łączą to wszystko ze stroną na własnej platformie. Ja jestem jednym specjalistą SEO, który buduje też strony. Nie prowadzę reklam ani social mediów; robię podstrony, wizytówki i fakty, na których opierają się wyszukiwarka i odpowiedzi AI, a strona zostaje Wasza."),
        p(
          "Placówki, które chcą przyjmować pacjentów z Niemiec, mają osobną usługę: ",
          link("pozycjonowanie kliniki na pacjentów z Niemiec", "/pl/oferty/pozycjonowanie-kliniki-na-pacjentow-z-niemiec"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony medycznej"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony usług i badań, cennik, profile, dane strukturalne, poprawki techniczne: 1000–3000 zł."),
        li("Stałe pozycjonowanie gabinetu lub przychodni — nowe podstrony, mapy, opinie, widoczność w AI i raporty z zapisów: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Gabinet z jedną lokalizacją w średnim mieście często dostaje większość efektu z audytu i kilku mocnych podstron usług. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie stron medycznych: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony przychodni?", "Audyt strony i wizytówki Google kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie placówki i lokalizacji."],
          ["Ile trwa pozycjonowanie strony medycznej?", "Poprawki w wizytówce Google i na istniejących podstronach bywają widoczne po kilku tygodniach. Nowe podstrony usług zwykle potrzebują dwóch do czterech miesięcy, a w dużych miastach i przy popularnych badaniach dłużej."],
          ["Czy placówka medyczna może się reklamować?", "Może informować o świadczeniach, ale treść i forma tej informacji nie mogą mieć cech reklamy. Strona podaje fakty — zakres usług, lekarzy, godziny, ceny, NFZ — bez obietnic efektów i określeń w rodzaju „najlepsza przychodnia”. To ogólny opis przepisów, a nie porada prawna."],
          ["Czy wystarczy nam ZnanyLekarz?", "Na początek może wystarczyć. Profil należy jednak do serwisu i pokazuje obok inne placówki. Własna strona jest Wasza, pozycjonuje się na usługi i badania z miastem, a kalendarz z ZnanyLekarz można na niej osadzić."],
          ["Czy pisać na stronie, co jest na NFZ?", "Tak. To jedno z pierwszych pytań pacjentów i jedna z informacji, które asystenci AI najczęściej powtarzają. Podstrona usługi mówi, czy jest dostępna na NFZ, czy potrzebne jest skierowanie i ile kosztuje wizyta prywatna."],
          ["Kto pisze treści medyczne?", "Ja przygotowuję dane o wyszukiwaniach, strukturę i szkice. Lekarze sprawdzają i zatwierdzają każde zdanie medyczne, a podstrona podaje, kto ją zatwierdził i kiedy. Nie udzielam porad medycznych."],
          ["Czy formularz zapisu na stronie jest zgodny z RODO?", "Może być. Formularz prosi tylko o imię, kontakt i termin, objawy zostawia na rozmowę, a obok jest klauzula informacyjna. To ogólne wskazówki; ostateczną ocenę daje inspektor ochrony danych."],
          ["Czy pacjenci znajdą przychodnię przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: usługi, lekarze i ceny zapisane tekstem, NFZ, godziny i języki. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać, więc cennik na obrazku wyłącza placówkę z odpowiedzi."],
          ["Czy pracujesz z placówkami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówki i dane o wyszukiwaniach w Waszym mieście. Placówki w Warszawie mają osobną stronę z lokalnymi szczegółami."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony gabinetu lub przychodni: co mi wysłać"),
        p(
          "Wyślijcie nazwę placówki, link do strony i wizytówki Google, specjalizacje, usługi i badania, których chcecie więcej, lokalizacje, informację o NFZ i system rejestracji. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
