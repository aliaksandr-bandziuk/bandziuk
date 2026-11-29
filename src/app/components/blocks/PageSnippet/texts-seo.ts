// Words of the SEO-cluster snippets (2026-11-28), per language. Every value is
// a labelled example of the work — a dental clinic, a car workshop — never a
// claimed result and never a real competitor's name. Search Console reasons
// are the tool's own wording in each language.

export type SeoKind = "queryMap" | "serpPreview" | "gscIndexing" | "trafficDrop" | "mapsCard";

type SeoTexts = {
  queryMap: {
    title: string;
    tag: string;
    head: [string, string, string];
    rows: Array<{ queries: string[]; intent: string; tone: "buy" | "local" | "learn"; page: string; note?: string }>;
  };
  serpPreview: {
    title: string;
    before: string;
    after: string;
    site: string;
    url: string;
    beforeTitle: string;
    beforeDesc: string;
    afterTitle: string;
    afterDesc: string;
  };
  gscIndexing: {
    title: string;
    tag: string;
    legend: [string, string];
    head: [string, string, string];
    rows: Array<{ reason: string; source: string; rule: string }>;
  };
  trafficDrop: {
    title: string;
    tag: string;
    months: string[];
    markerTitle: string;
    markerNote: string;
    legendLine: string;
    legendMarker: string;
  };
  mapsCard: {
    title: string;
    tag: string;
    listings: Array<{ name: string; meta: string; status: string; open: boolean; actions: string[]; stars: number; you?: boolean }>;
  };
};

const en: SeoTexts = {
  queryMap: {
    title: "Keyword map: each query group and the page it belongs to",
    tag: "example",
    head: ["Query group", "Intent", "Page"],
    rows: [
      { queries: ["dental implants warsaw", "implant cost", "implant procedure"], intent: "Buy", tone: "buy", page: "/implants", note: "priority page" },
      { queries: ["teeth whitening price", "whitening at the dentist"], intent: "Compare", tone: "buy", page: "/whitening" },
      { queries: ["emergency dentist", "dentist open saturday"], intent: "Local", tone: "local", page: "Map listing", note: "+ /emergency-dentist" },
      { queries: ["how long does an implant last", "implant vs bridge"], intent: "Learn", tone: "learn", page: "/blog/implant-lifespan", note: "links to /implants" },
    ],
  },
  serpPreview: {
    title: "The same page in Google results, before and after",
    before: "Before",
    after: "After",
    site: "Smile Dental",
    url: "https://smiledental.example › implants",
    beforeTitle: "Implants – Smile Dental",
    beforeDesc: "Welcome to our website! Our team has many years of experience. Contact us to learn more about our services and…",
    afterTitle: "Dental Implants in Warsaw: Cost, Procedure and Recovery",
    afterDesc: "Consultation, 3D scan, placement and crown in one clinic. Prices, how long each step takes and free appointment times on the page.",
  },
  gscIndexing: {
    title: "Search Console: why pages aren’t indexed, and the rule for each",
    tag: "example",
    legend: ["Not indexed", "Indexed"],
    head: ["Reason", "Source", "Rule written for it"],
    rows: [
      { reason: "Duplicate without user-selected canonical", source: "Website", rule: "One canonical address per product" },
      { reason: "Alternate page with proper canonical tag", source: "Website", rule: "Correct: filter → clean category" },
      { reason: "Crawled – currently not indexed", source: "Google systems", rule: "Filters without demand blocked" },
      { reason: "Not found (404)", source: "Website", rule: "Sold out → alternative, not 404" },
    ],
  },
  trafficDrop: {
    title: "Search Console clicks: the day the decline started",
    tag: "example",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    markerTitle: "Decline starts: 14 May",
    markerNote: "Same day: new template deployed",
    legendLine: "Clicks from Google",
    legendMarker: "The date that decides the diagnosis",
  },
  mapsCard: {
    title: "The map block: where a local customer decides",
    tag: "example",
    listings: [
      { name: "Workshop A", meta: "Car repair", status: "Open · closes 18:00", open: true, actions: ["Website", "Directions"], stars: 5 },
      { name: "Your workshop (B)", meta: "Car repair · Tyre service", status: "Open · Mokotów, Puławska St.", open: true, actions: ["Call", "Website", "Directions"], stars: 5, you: true },
      { name: "Workshop C", meta: "Car repair", status: "Closed · opens Mon", open: false, actions: ["Directions"], stars: 4 },
    ],
  },
};

const pl: SeoTexts = {
  queryMap: {
    title: "Mapa zapytań: każda grupa zapytań i strona, która za nią odpowiada",
    tag: "przykład",
    head: ["Grupa zapytań", "Intencja", "Strona"],
    rows: [
      { queries: ["implanty warszawa", "implanty cena", "zakładanie implantu"], intent: "Zakup", tone: "buy", page: "/implanty", note: "strona priorytetowa" },
      { queries: ["wybielanie zębów cena", "wybielanie u dentysty"], intent: "Porównanie", tone: "buy", page: "/wybielanie" },
      { queries: ["dentysta na dziś", "dentysta czynny w sobotę"], intent: "Lokalnie", tone: "local", page: "Wizytówka w Mapach", note: "+ /pilny-dentysta" },
      { queries: ["ile wytrzymuje implant", "implant czy most"], intent: "Wiedza", tone: "learn", page: "/blog/trwalosc-implantu", note: "link do /implanty" },
    ],
  },
  serpPreview: {
    title: "Ta sama strona w wynikach Google przed i po",
    before: "Przed",
    after: "Po",
    site: "Smile Dental",
    url: "https://smiledental.example › implanty",
    beforeTitle: "Implanty – Smile Dental",
    beforeDesc: "Witamy na naszej stronie! Nasz zespół ma wieloletnie doświadczenie. Skontaktuj się z nami, aby dowiedzieć się więcej o…",
    afterTitle: "Implanty zębów w Warszawie: cena, przebieg i gojenie",
    afterDesc: "Konsultacja, skan 3D, wszczepienie i korona w jednej klinice. Ceny, czas każdego etapu i wolne terminy na stronie.",
  },
  gscIndexing: {
    title: "Search Console: dlaczego strony nie są zindeksowane i reguła dla każdej przyczyny",
    tag: "przykład",
    legend: ["Niezindeksowane", "Zindeksowane"],
    head: ["Przyczyna", "Źródło", "Reguła dla tej przyczyny"],
    rows: [
      { reason: "Duplikat, użytkownik nie oznaczył strony kanonicznej", source: "Witryna", rule: "Jeden adres kanoniczny na produkt" },
      { reason: "Strona alternatywna z prawidłowym tagiem strony kanonicznej", source: "Witryna", rule: "Poprawnie: filtr → czysta kategoria" },
      { reason: "Strona zeskanowana, ale obecnie nie zindeksowana", source: "Systemy Google", rule: "Filtry bez popytu zablokowane" },
      { reason: "Nie znaleziono (404)", source: "Witryna", rule: "Wyprzedany → zamiennik, nie 404" },
    ],
  },
  trafficDrop: {
    title: "Kliknięcia w Search Console: dzień, w którym zaczął się spadek",
    tag: "przykład",
    months: ["sty", "lut", "mar", "kwi", "maj", "cze", "lip"],
    markerTitle: "Spadek od 14 maja",
    markerNote: "Tego dnia: wdrożony nowy szablon",
    legendLine: "Kliknięcia z Google",
    legendMarker: "Data, która rozstrzyga diagnozę",
  },
  mapsCard: {
    title: "Blok mapy: tu klient z okolicy podejmuje decyzję",
    tag: "przykład",
    listings: [
      { name: "Warsztat A", meta: "Warsztat samochodowy", status: "Otwarte · do 18:00", open: true, actions: ["Witryna", "Trasa"], stars: 5 },
      { name: "Wasz warsztat (B)", meta: "Warsztat samochodowy · Wulkanizacja", status: "Otwarte · Mokotów, ul. Puławska", open: true, actions: ["Zadzwoń", "Witryna", "Trasa"], stars: 5, you: true },
      { name: "Warsztat C", meta: "Warsztat samochodowy", status: "Zamknięte · otwarcie w pon.", open: false, actions: ["Trasa"], stars: 4 },
    ],
  },
};

const ru: SeoTexts = {
  queryMap: {
    title: "Карта запросов: группа запросов и страница, которая за неё отвечает",
    tag: "пример",
    head: ["Группа запросов", "Намерение", "Страница"],
    rows: [
      { queries: ["имплантация зубов варшава", "имплант цена", "как ставят имплант"], intent: "Покупка", tone: "buy", page: "/implantaciya", note: "приоритетная страница" },
      { queries: ["отбеливание зубов цена", "отбеливание у стоматолога"], intent: "Сравнение", tone: "buy", page: "/otbelivanie" },
      { queries: ["стоматолог срочно", "стоматолог в субботу"], intent: "Рядом", tone: "local", page: "Профиль в Картах", note: "+ /srochnyi-stomatolog" },
      { queries: ["сколько служит имплант", "имплант или мост"], intent: "Узнать", tone: "learn", page: "/blog/srok-sluzhby-implanta", note: "ссылка на /implantaciya" },
    ],
  },
  serpPreview: {
    title: "Одна и та же страница в выдаче Google: до и после",
    before: "До",
    after: "После",
    site: "Smile Dental",
    url: "https://smiledental.example › implantaciya",
    beforeTitle: "Имплантация – Smile Dental",
    beforeDesc: "Добро пожаловать на наш сайт! Наша команда имеет многолетний опыт. Свяжитесь с нами, чтобы узнать больше о…",
    afterTitle: "Имплантация зубов в Варшаве: цена, этапы и восстановление",
    afterDesc: "Консультация, 3D-снимок, установка и коронка в одной клинике. Цены, сроки каждого этапа и свободное время приёма на странице.",
  },
  gscIndexing: {
    title: "Search Console: почему страницы не в индексе и правило для каждой причины",
    tag: "пример",
    legend: ["Не проиндексированы", "Проиндексированы"],
    head: ["Причина", "Источник", "Правило для этой причины"],
    rows: [
      { reason: "Страница является копией. Канонический вариант не выбран пользователем", source: "Сайт", rule: "Один канонический адрес на товар" },
      { reason: "Альтернативная страница с правильным тегом canonical", source: "Сайт", rule: "Правильно: фильтр → чистая категория" },
      { reason: "Страница просканирована, но пока не проиндексирована", source: "Системы Google", rule: "Фильтры без спроса закрыты" },
      { reason: "Не найдено (404)", source: "Сайт", rule: "Нет в наличии → замена, а не 404" },
    ],
  },
  trafficDrop: {
    title: "Клики в Search Console: день, когда началось падение",
    tag: "пример",
    months: ["янв", "фев", "мар", "апр", "май", "июн", "июл"],
    markerTitle: "Падение с 14 мая",
    markerNote: "В тот же день: выкатили новый шаблон",
    legendLine: "Клики из Google",
    legendMarker: "Дата, которая решает диагноз",
  },
  mapsCard: {
    title: "Блок карты: здесь местный клиент принимает решение",
    tag: "пример",
    listings: [
      { name: "Автосервис A", meta: "Автосервис", status: "Открыто · до 18:00", open: true, actions: ["Сайт", "Маршрут"], stars: 5 },
      { name: "Ваш автосервис (B)", meta: "Автосервис · Шиномонтаж", status: "Открыто · Мокотув, ул. Пулавска", open: true, actions: ["Позвонить", "Сайт", "Маршрут"], stars: 5, you: true },
      { name: "Автосервис C", meta: "Автосервис", status: "Закрыто · откроется в пн", open: false, actions: ["Маршрут"], stars: 4 },
    ],
  },
};

export const SEO_TEXTS: Record<string, SeoTexts> = { en, pl, ru };

// The clicks line for trafficDrop: a fixed drawing (not data) — steady, then a
// drop over a few days at x = 520 of a 760-wide chart.
export const TRAFFIC_PATH = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = 20 + i * 12;
    let base = x < 520 ? 150 : 205;
    if (x >= 520 && x < 560) base = 150 + ((x - 520) / 40) * 55;
    const y = base + 8 * Math.sin(i * 0.9) + 4 * Math.sin(i * 2.3);
    pts.push(`${x},${Math.round(y)}`);
  }
  return `M${pts.join(" L")}`;
})();
