// Landing page fixture: pozycjonowanie strony zespołu muzycznego (PL), group
// «musician-seo». Stage 3 of the GSC marked-queries plan (06.12.2026), batch
// 7b: EN /seo-for-musicians listed «create PL, RU»; no measured PL phrase.
// Polish market version: the paid half of a musician's search in Poland is
// the wedding and event market — «zespół na wesele [miasto]», «DJ na
// wesele», «zespół weselny cena», «oprawa muzyczna ślubu», «muzyka na
// imprezę firmową», «wolne terminy». Spine as on EN: streaming discovery is
// not Google (said plainly); owning the act's name; pages for the occasions
// you are hired for; repertoire and live video as text and links; dates and
// a price «od».
// Neighbour: /pl/strona-internetowa-dla-zespolu-muzycznego (website page).
// Owner's rules: every SEO page covers AI search (GEO, AEO); no invented
// numbers; never say there are no clients from the trade.
import { p, h2, h3, li, link, k } from "./pt";

export const musicianSeoPl = {
  lang: "pl",
  group: "musician-seo",
  slug: "pozycjonowanie-strony-zespolu-muzycznego",
  title: "Pozycjonowanie strony zespołu muzycznego",
  heading: "Pozycjonowanie strony zespołu muzycznego, DJ-a i muzyka: zlecenia, wesela i własne nazwisko w Google",
  excerpt:
    "Zajmuję się pozycjonowaniem stron zespołów, DJ-ów i muzyków: podstrony wesel, imprez firmowych i oprawy ślubu, repertuar i nagrania na żywo, wolne terminy i ceny, własna nazwa na pierwszym ekranie Google i widoczność w odpowiedziach AI — mierzone w zapytaniach o termin.",
  seo: {
    metaTitle: "Pozycjonowanie strony zespołu muzycznego i DJ-a",
    metaDescription:
      "SEO dla zespołu i DJ-a: zespół na wesele, imprezy firmowe, oprawa ślubu, repertuar, wolne terminy, ceny, nazwa w Google, AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Zespoły, DJ-e i muzycy", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Zespół na wesele w moim mieście", "DJ na wesele — cena", "Oprawa muzyczna ślubu", "Wolne terminy"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO strony zespołu muzycznego lub DJ-a", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony okazji, repertuar, terminy, ceny, dane strukturalne, profile", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony zespołu muzycznego", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony zespołu muzycznego?",
      answer: "Pozycjonowanie strony zespołu muzycznego obejmuje porządek z nazwą zespołu w Google, podstrony okazji, na które Was zatrudniają — wesele, impreza firmowa, oprawa ślubu, koncert — repertuar i nagrania na żywo zapisane tekstem, wolne terminy, cenę „od”, region dojazdu, wizytówkę Google i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "search", title: "Nazwa zespołu na pierwszym ekranie", text: "Z kontaktem, którego nie ma Spotify" },
        { _key: k("o"), iconName: "music", title: "Zespół na wesele i DJ na wesele", text: "Podstrony okazji, nie gatunku" },
        { _key: k("o"), iconName: "video", title: "Nagrania na żywo i repertuar", text: "Tekstem i z linkami" },
        { _key: k("o"), iconName: "calendar", title: "Wolne terminy i cena „od”", text: "Dwa pytania przed każdym zapytaniem" },
        { _key: k("o"), iconName: "map-pin", title: "Region dojazdu i wizytówka Google", text: "Miasta, w których naprawdę gracie" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Skład, repertuar i ceny do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO strony zespołu", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie zespołu", value: "od 3500 zł / mies.", note: "podstrony, mapa, profile, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony osób i marek, które sprzedają siebie",
      subtitle:
        "Strony specjalistów i małych marek, w których klient wybiera konkretnych ludzi — ta sama praca, której potrzebuje zespół: jasno nazwana oferta, dowody tekstem i nazwa, która w Google prowadzi do Was, a nie do pośredników.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "consultant-website-design-retail-analytics",
        "develop-and-optimize-a-personal-website-with-seo",
        "seo-case-study-education-agency",
        "proscore-agency-website-development",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony zespołu muzycznego",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa zespołu albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Kim jesteście?", options: ["Zespół weselny", "DJ", "Zespół koncertowy", "Muzyk solo lub duet"] },
        { _key: k("z"), question: "Czego chcecie więcej?", options: ["Wesel", "Imprez firmowych", "Oprawy ślubów", "Koncertów i festiwali"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron zespołów, DJ-ów i muzyków: audyt, poprawki w kodzie i tekstach oraz comiesięczny raport z zapytań o terminy."),

        h2("Pozycjonowanie strony zespołu muzycznego: gdzie Google pomaga, a gdzie nie"),
        p("Zacznę od tego, co strony o SEO dla muzyków zwykle pomijają. Jeśli celem są słuchacze, Google nie jest głównym narzędziem: muzykę odkrywa się w Spotify, YouTube i TikToku, a tam pracuje się metadanymi, playlistami i strategią wydań. To inna praca niż ta i nie będę jej sprzedawał jako pozycjonowania."),
        p("Google rozstrzyga drugą połowę — tę, która płaci. Kogo zatrudnią na wesele, imprezę firmową, oprawę ślubu, festiwal. Kogo znajdzie dziennikarz. Kto ma pierwszy ekran, gdy ktoś usłyszy Was na weselu znajomych i wpisze nazwę zespołu. Tę połowę da się wygrać własną stroną."),

        h2("Nazwa zespołu w Google: pierwsze zadanie dla zespołu i DJ-a"),
        p("Wpiszcie nazwę zespołu. U wielu muzyków pierwszy ekran to Spotify, YouTube, Facebook i portal z ogłoszeniami — wszystkie Was opisują, żaden nie jest Wasz i żaden nie ma prostego kontaktu w sprawie terminu. Osoba, która szuka, już jest zainteresowana; nie może znaleźć Was, tylko Wasze profile."),
        li("ta sama nazwa zespołu wszędzie, łącznie z wielkimi literami"),
        li("kontakt w sprawie rezerwacji tekstem, nie tylko w formularzu"),
        li("linki ze strony do profili i z profili do strony"),
        li("dane strukturalne zespołu z najbliższymi występami"),

        h2("Zespół na wesele, DJ na wesele, impreza firmowa: podstrony okazji, a nie gatunku"),
        p("Para młoda nie szuka gatunku, tylko okazji i miejsca: „zespół na wesele Kraków”, „DJ na wesele Podkarpacie”, „oprawa muzyczna ślubu kościelnego”, „muzyka na imprezę firmową Warszawa”. Każda z tych sytuacji to osobna podstrona, która odpowiada na to, co klient chce wiedzieć przed napisaniem:"),
        li("jak wygląda występ, ile trwa, jaki jest skład i sprzęt"),
        li("repertuar zapisany tekstem — piosenki, które ludzie wpisują w wyszukiwarkę"),
        li("nagrania na żywo z prawdziwych wesel, a nie tylko teledysk"),
        li("cena „od” i co ją podnosi: dojazd, dodatkowe godziny, nagłośnienie ceremonii"),
        li("region dojazdu i miasta, w których naprawdę gracie"),

        h3("Wolne terminy zespołu muzycznego: pytanie, od którego zaczyna się każde zapytanie"),
        p("Wesela rezerwuje się z dużym wyprzedzeniem, a pierwsze pytanie pary brzmi: czy macie wolną sobotę w czerwcu? Kalendarz albo lista wolnych terminów na stronie odpowiada na nie od razu i odsiewa zapytania o daty, których i tak nie macie. Aktualizujcie ją, bo nieaktualny kalendarz kosztuje zaufanie."),

        h3("Podstrona miasta na stronie zespołu muzycznego tylko tam, gdzie naprawdę gracie"),
        p(
          "Podstrona miasta ma sens dla regionu, w którym bierzecie zlecenia, a nie dla każdego miasta w Polsce. Strona o miejscu, w którym usługi realnie nie świadczycie, zostaje daleko w wynikach. Dla regionu, w którym gracie, pomaga też wizytówka Google; mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Strona internetowa dla zespołu muzycznego a pozycjonowanie"),
        p(
          "Pozycjonowanie potrzebuje strony z podstronami okazji, repertuarem, nagraniami i kontaktem. Portale z ogłoszeniami ślubnymi dają zapytania, ale pokazują Was obok konkurencji; własna strona przyprowadza osoby, które szukały Waszej nazwy albo konkretnej okazji. Samą stronę opisuję osobno: ",
          link("strona internetowa dla zespołu muzycznego", "/pl/strona-internetowa-dla-zespolu-muzycznego"),
          ".",
        ),

        h2("Zespół muzyczny i DJ w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Pytanie „polecisz zespół na wesele w okolicach Lublina, który gra też disco polo, i ile kosztuje” coraz częściej trafia do ChatGPT, Perplexity, Gemini albo przeglądu od AI w Google. Dla zespołu optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("skład, repertuar, okazje i region zapisane tekstem"),
        li("cenę „od” i informację o terminach, które da się zacytować"),
        li("dane strukturalne zespołu i wydarzeń"),
        li("tę samą nazwę i dane na stronie, w wizytówce i na profilach"),
        p(
          "Sprawdzam, jak asystenci opisują zespół przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony zespołu muzycznego"),
        li("Audyt SEO strony i profili: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony okazji, repertuar, terminy, ceny, porządek w profilach i dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie zespołu albo DJ-a — nowe podstrony, region, opinie, widoczność w AI i raporty z zapytań: od 3500 zł miesięcznie."),
        p(
          "Zespołowi z jednego regionu często wystarczy audyt, porządek z nazwą i kilka podstron okazji. Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony zespołu muzycznego: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony zespołu muzycznego?", "Audyt strony i profili kosztuje od 1000 zł jednorazowo, pojedyncze prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie. Stałą cenę podaję po krótkim opisie zespołu."],
          ["Czy pozycjonowanie da mi więcej słuchaczy na Spotify?", "Nie. Słuchaczy przyprowadzają Spotify, YouTube i TikTok, a tam pracuje się inaczej. Google rozstrzyga zlecenia: wesela, imprezy firmowe, koncerty i to, czy ktoś znajdzie Wasz kontakt."],
          ["Czy podawać cenę zespołu na wesele?", "Tak, cenę „od” z informacją, co ją podnosi. Pary porównują kilka zespołów naraz, a asystenci AI cytują ceny zapisane tekstem."],
          ["Po co repertuar tekstem, skoro są nagrania?", "Bo pary wpisują tytuły piosenek i style, a wyszukiwarka i asystenci nie słuchają nagrań. Lista utworów tekstem odpowiada na te wyszukiwania."],
          ["Czy robić podstrony dla wielu miast?", "Tylko dla regionu, w którym naprawdę gracie. Podstrona miasta, do którego nie jeździcie, nie przynosi zleceń."],
          ["Ile trwa pozycjonowanie zespołu?", "Porządek z nazwą zespołu bywa widoczny po kilku tygodniach. Podstrony okazji potrzebują kilku miesięcy, a pary rezerwują z wyprzedzeniem, więc lepiej zacząć przed sezonem rezerwacji."],
          ["Czy ChatGPT poleci mój zespół?", "Coraz częściej, jeśli ma co zacytować: skład, repertuar, okazje, region i cenę zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz z zespołami spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, profile i dane o wyszukiwaniach w Waszym regionie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony zespołu muzycznego: co mi wysłać"),
        p(
          "Wyślijcie nazwę zespołu, link do strony i profili, region, okazje, na które gracie, i nagrania na żywo. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
