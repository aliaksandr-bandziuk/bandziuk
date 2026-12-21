// Landing page fixture: Strona z rezerwacją online (PL), group
// «online-booking». Rewrite of the existing old-template page on the landing
// template, same address /pl/strona-z-rezerwacja-online.
// Phrases: strona z rezerwacją online, system rezerwacji online na stronę,
// rezerwacja wizyt online (H1, title, H2, FAQ).
// PL angles: Booksy and ZnanyLekarz as platforms next to own booking, BLIK and
// Przelewy24 deposits, SMS reminders, RODO.
// Kept from the old page: what phone booking costs; booking inside the site;
// synced availability; reminders; deposits; messengers; client data;
// platforms vs own booking; all 6 old FAQ questions.
// Portfolio facts as in the EN fixture. Industry pages linked once each.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry; no promised
// percentages for no-shows.
import { p, h2, li, link, k } from "./pt";

export const websiteWithOnlineBookingPl = {
  lang: "pl",
  group: "online-booking",
  slug: "strona-z-rezerwacja-online",
  title: "Tworzenie strony z rezerwacją online",
  heading: "Tworzenie strony internetowej z rezerwacją online",
  excerpt:
    "Tworzę strony z rezerwacją wbudowaną, a nie doklejoną: prawdziwa dostępność z kalendarza, w którym już pracuje Wasz zespół, automatyczne potwierdzenia i przypomnienia, zadatki przez BLIK i kartę, ścieżka przez komunikator dla tych, którzy nie wypełniają formularzy, i dane klientów zbierane z rozmysłem.",
  seo: {
    metaTitle: "Strona z rezerwacją online od 3000 zł | Bandziuk",
    metaDescription:
      "Strona z systemem rezerwacji online: dostępność z kalendarza, przypomnienia SMS i e-mail, zadatki BLIK, zapisy przez WhatsApp, RODO. Projekt w cenie.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Projekt + wykonanie, jedna cena", "Od 3000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Wolne terminy dziś", "Wybierz fryzjerkę", "Zadatek przy rezerwacji", "Przypomnienie dzień wcześniej"],
  heroVisual: "site",
  heroSite: {
    tone: "rose",
    brand: "Studio Fryzur Len",
    domain: "studio-len.example",
    nav: ["Usługi", "Zespół", "Cennik"],
    navCta: "Zarezerwuj",
    title: "Strzyżenie i koloryzacja we Wrzeszczu",
    subline: "Wybierz osobę i wolny termin w minutę. Przypomnienie przyjdzie dzień wcześniej.",
    phoneLine: "Wolne terminy dziś",
    primary: "Zarezerwuj online",
    secondary: "WhatsApp",
    banner: "Konsultacja koloru",
    bannerNote: "Zadatek przy rezerwacji, wliczany w cenę wizyty",
    rows: ["Strzyżenie damskie | dziś", "Koloryzacja | w tym tygodniu"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Strona z kalendarzem rezerwacji, potwierdzeniami i przypomnieniami, projekt w cenie", price: 3000, maxPrice: 6000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Strona z rezerwacją zsynchronizowaną z Waszym systemem, kilkoma osobami i usługami, zadatkami i zapisami przez komunikator, projekt w cenie", price: 8500, currency: "PLN", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie funkcje powinna mieć strona z rezerwacją online?",
      answer: "Strona z rezerwacją online potrzebuje rezerwacji, która należy do strony, prawdziwej dostępności z kalendarza zespołu, automatycznych potwierdzeń i przypomnień, zadatków tam, gdzie mają sens, zapisów przez komunikator obok formularza i przemyślanego podejścia do danych klientów. Strona z prostym kalendarzem kosztuje 3000–6000 zł, z rezerwacją zsynchronizowaną z Waszym systemem, kilkoma osobami, zadatkami i komunikatorami od 8500 zł.",
      items: [
        { _key: k("o"), iconName: "calendar-check", title: "Rezerwacja na Waszej stronie", text: "Wasz wygląd, Wasza domena, bez prowizji od wizyty" },
        { _key: k("o"), iconName: "refresh-cw", title: "Prawdziwa dostępność", text: "Z kalendarza lub programu, w którym już pracujecie" },
        { _key: k("o"), iconName: "mail", title: "Potwierdzenia i przypomnienia", text: "E-mail, SMS albo komunikator, bez niczyjej pomocy" },
        { _key: k("o"), iconName: "credit-card", title: "Zadatki i przedpłaty", text: "BLIK, karta, Przelewy24 albo Stripe" },
        { _key: k("o"), iconName: "whatsapp", title: "Zapisy przez WhatsApp i Telegram", text: "Dla tych, którzy nie wypełniają formularzy" },
        { _key: k("o"), iconName: "file-lock", title: "Dane klientów i RODO", text: "Tylko potrzebne pola, przechowywane tam, gdzie zdecydujecie" },
      ],
      prices: [
        { _key: k("r"), label: "Strona z kalendarzem rezerwacji", value: "3000–6000 zł", note: "projekt w cenie" },
        { _key: k("r"), label: "Synchronizacja, zespół, zadatki, komunikatory", value: "od 8500 zł", note: "projekt w cenie", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: strony, na których wizyta kończy się rezerwacją albo płatnością",
      subtitle:
        "Na tych stronach formularz zastępuje telefon, którego nikt nie lubi wykonywać. Warszawski salon Landi Room sprzedaje kurs przez Stripe i BLIK, a każdy kupujący dostaje po płatności własny link — tak samo działa zadatek. Warszawska pracownia felg przyjmuje zapytania ze zdjęciami, a klienci sprawdzają status zlecenia po numerze telefonu zamiast dzwonić. Strona przechowalni opon ma formularz, który działa bez JavaScriptu i zapisuje każde zgłoszenie przed wysłaniem powiadomień. Strona nieruchomości pozbyła się prawie całego spamu z formularzy dzięki filtrowaniu po stronie serwera, bez CAPTCHA, a strona DJ-a przyjmuje rezerwacje występów przez krótki formularz.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "e-commerce-landing-page-with-secured-video-access",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
        "anti-spam-protection-for-website-forms",
        "official-website-for-dj-and-producer-sasha-dith",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena strony z rezerwacją online",
      subtitle: "Opiszcie, jak klienci zapisują się dziś. W ciągu dnia roboczego odpiszę z propozycją ścieżki rezerwacji, potrzebną integracją i stałą ceną.",
      contextLabel: "Nazwa firmy lub obecna strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napiszcie na WhatsApp — odpowiem równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jak klienci zapisują się teraz?", options: ["Telefonicznie", "Przez komunikatory i Instagram", "Przez Booksy, ZnanyLekarz lub inną platformę", "Przez formularz na stronie"] },
        { _key: k("z"), question: "Co jest najważniejsze?", options: ["Mniej telefonów i wiadomości", "Mniej nieodwołanych wizyt", "Zadatki i przedpłaty", "Rezerwacje bez prowizji platformy"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Tworzę strony z rezerwacją online dla firm usługowych: sam projektuję i programuję stronę, podłączam kalendarz, przypomnienia i płatności i oddaję panel, z którego korzysta Wasz zespół, za cenę ustaloną przed startem prac. Między chęcią umówienia się a umówioną wizytą gubi się najwięcej klientów, a zadaniem strony jest skrócić tę drogę do kilku kliknięć."),

        h2("Ile naprawdę kosztuje rezerwacja przez telefon i wiadomości"),
        p("Zapisy przez telefon i komunikatory wydają się darmowe, bo nikt nie wystawia za nie faktury. Koszt pojawia się gdzie indziej:"),
        li("tracicie wszystkich, którzy nie zadzwonią: tych, którzy nie mogą telefonować w Waszych godzinach, są za granicą albo po prostu nie dzwonią do obcych. Nie próbują później, tylko zapisują się tam, gdzie da się to zrobić online"),
        li("„kiedy macie wolne?” powtarzane kilkadziesiąt razy w tygodniu, każda wymiana na całe popołudnie, to nieopłacona praca kogoś z zespołu zamiast jego właściwych obowiązków"),
        li("bez przypomnień i zadatków umówiona wizyta to tylko obietnica, a każda nieodwołana wizyta to termin, który ktoś inny by wziął"),

        h2("Rezerwacja wbudowana w stronę, a nie widżet innej firmy"),
        p("Osadzone panele platform rezerwacyjnych to typowy skrót i przynoszą trzy koszty, które wychodzą później: spowalniają stronę, wyglądają i działają jak inny produkt, a wiele z nich staje między Wami a klientem — bierze prowizję i zatrzymuje jego dane. Rezerwacja zbudowana w stronie ma jej wygląd, ładuje się razem z nią i zostawia relację z klientem u Was. Jeśli Booksy albo ZnanyLekarz przynoszą Wam nowych klientów, profil zostaje; własna rezerwacja obsługuje tych, którzy już Was wybrali."),

        h2("System rezerwacji online na stronę: prawdziwa dostępność z kalendarza"),
        p("Dostępność musi odpowiadać rzeczywistości, czyli być czytana z systemu, w którym zespół naprawdę pracuje, a nie z drugiego kalendarza aktualizowanego ręcznie:"),
        li("Kalendarz Google albo Outlook dla małego zespołu, z wolnym czasem każdej osoby czytanym z jej kalendarza"),
        li("moduł rezerwacji programu, którego już używacie do wizyt, podłączony do strony"),
        li("usługi z własną długością, przerwą między wizytami i osobami, które je wykonują"),
        li("godziny otwarcia, święta i urlopy, które same zamykają terminy"),
        p("Nic nie nakłada się na siebie i nikt nie potwierdza ręcznie."),

        h2("Automatyczne potwierdzenia i przypomnienia SMS przeciw nieodwołanym wizytom"),
        p("Potwierdzenie wychodzi w chwili rezerwacji, a przypomnienie przed wizytą, e-mailem, SMS-em albo w komunikatorze, z linkiem do odwołania lub przesunięcia terminu. Przypomnienia to najtańszy sposób na nieodwołane wizyty: prawie nic nie kosztują, a klient, który może przesunąć wizytę jednym kliknięciem, przesuwa ją, zamiast po prostu nie przyjść. Nie obiecuję procentów — efekt zależy od branży i klientów — ale przypomnienie to jedna z pierwszych rzeczy, które warto zbudować."),

        h2("Zadatek przy rezerwacji online: BLIK, karta i Przelewy24"),
        p("Tam, gdzie termin powinien być potwierdzony pieniędzmi — długi zabieg, konsultacja, stolik dla grupy, kurs — rezerwacja może pobrać zadatek albo pełną przedpłatę. Płatność idzie przez BLIK, kartę, Przelewy24 albo Stripe, kwota jest wliczana w cenę wizyty, a zasady odwołania widać przed zapłatą. Dla salonu Landi Room w Warszawie zbudowałem dokładnie taką ścieżkę: płatność kartą albo BLIK-iem i własny link dla kupującego zaraz po zapłacie."),

        h2("Zapisy przez WhatsApp i Telegram obok formularza rezerwacji"),
        p("Część osób nigdy nie wypełnia formularzy i pisze tylko w komunikatorze, zwłaszcza klienci z zagranicy. Obie ścieżki działają obok siebie: przycisk rezerwacji i przycisk WhatsApp albo Telegram z gotową wiadomością z nazwą usługi. Komunikator to nie zapasowe wyjście, tylko wybór, który należy do klienta."),

        h2("Dane klientów w formularzu rezerwacji i RODO"),
        p("Formularz rezerwacji zbiera dane osobowe, a w niektórych branżach — gabinety, terapeuci, zabiegi kosmetyczne — zbliża się do informacji o zdrowiu. Co jest zbierane, gdzie przechowywane, jak długo i kto ma do tego dostęp, to decyzje podejmowane w trakcie budowy, a nie ustawienia domyślne wtyczki:"),
        li("tylko pola potrzebne do zapisu; reszta poczeka na samą wizytę"),
        li("zgody i klauzula RODO napisane prostym językiem, a analityka startuje dopiero po zgodzie na cookies"),
        li("każde zgłoszenie zapisywane na serwerze przed wysłaniem powiadomień, żeby nic nie zginęło, gdy e-mail nie dojdzie"),
        li("spam zatrzymywany po stronie serwera, bez zmuszania klientów do rozwiązywania CAPTCHA"),

        h2("Strona z rezerwacją dla gabinetu, salonu, hotelu, restauracji i studia"),
        p(
          "Metoda jest ta sama w każdej branży, zmienia się słownictwo. Gabinet zapisuje na wizyty według rodzaju i lekarza — zobaczcie ",
          link("stronę dla gabinetu stomatologicznego", "/pl/strona-dla-gabinetu-stomatologicznego"),
          ". Hotel przyjmuje rezerwacje przez silnik rezerwacyjny — ",
          link("strona dla hotelu", "/pl/strona-dla-hotelu"),
          ". Restauracja rezerwuje stoliki i imprezy — ",
          link("strona dla restauracji", "/pl/strona-dla-restauracji"),
          ". Studio sprzedaje zajęcia i karnety — ",
          link("strona dla studia fitness", "/pl/strona-dla-studia-fitness"),
          ". Salony, terapeuci, doradcy, warsztaty i korepetytorzy zapisują na usługę do konkretnej osoby.",
        ),

        h2("Strona z rezerwacją, którą czytają ChatGPT, Perplexity i Gemini"),
        p("Ludzie pytają dziś ChatGPT, Perplexity, Gemini albo Przegląd od AI w Google o „fryzjera w pobliżu z rezerwacją online na dziś” czy „fizjoterapeutę przyjmującego w soboty”. Asystent odpowiada z tego, co może przeczytać, a panel rezerwacji ładowany skryptem jest dla niego w większości niewidoczny. Dlatego usługi, ceny, czas trwania, godziny otwarcia i sama informacja o rezerwacji online trafiają do HTML jako tekst, z danymi strukturalnymi firmy i usług. Gdy odpowiedź pojawia się w samej wyszukiwarce, ta praca nazywa się AEO (answer engine optimization), a wymienienie firmy przez asystentów generatywnych to GEO."),
        p(
          "Utrzymanie się w tych odpowiedziach miesiąc po miesiącu opisuję na stronie ",
          link("AI SEO i optymalizacja GEO", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje strona z rezerwacją online"),
        li("Strona z kalendarzem rezerwacji Waszych usług, potwierdzeniami i przypomnieniami: 3000–6000 zł."),
        li("Strona z rezerwacją zsynchronizowaną z Waszym systemem, kilkoma osobami i usługami, zadatkami i zapisami przez komunikator: od 8500 zł."),
        p(
          "Projekt jest w cenie w obu przypadkach. Cena zależy głównie od tego, jak kalendarz łączy się z Waszymi narzędziami, czy potrzebne są płatności i ilu usług i osób dotyczy rezerwacja. Operatorzy płatności i bramki SMS pobierają własne opłaty. Etapy pracy opisuję na stronie ",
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
      title: "Strona z rezerwacją online: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje strona z rezerwacją online?", "3000–6000 zł za stronę z kalendarzem rezerwacji, potwierdzeniami i przypomnieniami; od 8500 zł z rezerwacją zsynchronizowaną z Waszym systemem, kilkoma osobami, zadatkami i komunikatorami. Projekt jest w cenie. Opiszcie, jak dziś zapisujecie klientów, a podam stałą cenę."],
          ["Czy zsynchronizuje się z kalendarzem, którego już używamy?", "W większości przypadków tak. Chodzi o to, żeby zespół pracował tam, gdzie już pracuje, a strona czytała stamtąd prawdziwą dostępność, zamiast stać się drugim kalendarzem, który ktoś musi prowadzić."],
          ["Korzystamy już z platformy rezerwacyjnej. Czym to się różni?", "Rezerwacja jest wewnątrz Waszej strony, a nie w osobnym panelu, który wolno się ładuje i wygląda inaczej, a klient zostaje Wasz, bez prowizji od wizyty. Można prowadzić oba kanały, jeśli platforma przynosi nowych klientów."],
          ["Czy ograniczy nieobecności?", "Przypomnienia i zadatki to dwa sposoby na nieodwołane wizyty i oba da się wbudować. Nie podaję procentów, bo efekt zależy od branży i klientów, ale przypomnienia kosztują niewiele."],
          ["Jak chronione są dane klientów w formularzu rezerwacji?", "Formularz zbiera tylko to, co potrzebne do zapisu. Gdzie dane są przechowywane, jak długo i kto ma do nich dostęp, ustalamy w trakcie budowy, zgody są napisane prostym językiem, a analityka startuje dopiero po zgodzie na cookies."],
          ["Czy klienci mogą rezerwować też przez komunikatory?", "Tak, i warto mieć oba kanały. Część osób pisze tylko na WhatsAppie albo Telegramie, zwłaszcza klienci z zagranicy. Przycisk komunikatora z gotową wiadomością działa obok formularza."],
          ["Czy klient może zapłacić zadatek przy rezerwacji?", "Tak, BLIK-iem, kartą albo przez Przelewy24. Kwota, to, co obejmuje, i zasady odwołania są widoczne przed płatnością, a zadatek jest wliczany w cenę wizyty."],
          ["Czy ludzie znajdą rezerwację przez ChatGPT?", "Jeśli strona jasno mówi, co oferujecie: usługi, ceny, godziny i to, że można zarezerwować online, zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co mogą przeczytać, a panel ładowany skryptem jest dla nich w większości niewidoczny."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów stronę z rezerwacją online: co mi wysłać"),
        p(
          "Wyślijcie link do obecnej strony albo profilu, listę usług z czasem trwania i ceną, liczbę osób przyjmujących klientów, kalendarz albo program, którego używacie, informację, czy chcecie zadatków, i opis tego, jak klienci kontaktują się dziś. Odpowiem propozycją ścieżki rezerwacji i stałą ceną. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
