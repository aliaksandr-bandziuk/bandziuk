// Words of the web-development-cluster snippets (2026-11-29), per language.
// lighthouseScores carries the PageSpeed figures published in the tyre storage
// case (mobile: 100 / 95 / 100 / 100) with a link to it; jsWaterfall carries
// only the page's own "80 ms … four seconds" claim. Everything else is a
// labelled example on the same fictional clinic on an .example domain.

export type DevKind = "lighthouseScores" | "jsWaterfall" | "langSwitch" | "cmsEditor" | "redirectMap";
export type WfType = "html" | "css" | "js" | "data" | "img";

export type WfRow = { file: string; type: WfType; start: number; width: number };

// Bars in percent of one shared time axis, so "after" is visibly shorter.
export const WF_BEFORE: { rows: WfRow[]; usableAt: number } = {
  rows: [
    { file: "index.html", type: "html", start: 0, width: 3 },
    { file: "app.js", type: "js", start: 3, width: 48 },
    { file: "vendor.js", type: "js", start: 3, width: 40 },
    { file: "api/content", type: "data", start: 51, width: 22 },
    { file: "hero.jpg", type: "img", start: 73, width: 22 },
  ],
  usableAt: 96,
};

export const WF_AFTER: { rows: WfRow[]; usableAt: number } = {
  rows: [
    { file: "index.html", type: "html", start: 0, width: 8 },
    { file: "styles.css", type: "css", start: 8, width: 7 },
    { file: "hero.avif", type: "img", start: 8, width: 14 },
    { file: "page.js", type: "js", start: 15, width: 10 },
  ],
  usableAt: 24,
};

export const SITE = "smiledental.example";

type DevTexts = {
  lighthouseScores: {
    title: string;
    tag: string;
    scores: Array<{ label: string; value: number }>;
    note: [string, string, string]; // before link, link text, after link
    href: string;
  };
  jsWaterfall: {
    title: string;
    tag: string;
    before: [string, string]; // label, result
    after: [string, string];
    usable: string;
    legend: Record<WfType, string>;
  };
  langSwitch: {
    title: string;
    tag: string;
    heading: string;
    sub: string;
    options: Array<{ label: string; code: string; path: string; current?: boolean }>;
  };
  cmsEditor: {
    title: string;
    tag: string;
    nav: string[];
    navActive: number;
    doc: string;
    publish: string;
    fields: {
      heading: [string, string];
      price: [string, string];
      steps: [string, string[]];
      description: [string, string];
    };
  };
  redirectMap: {
    title: string;
    tag: string;
    head: [string, string, string];
    rows: Array<[string, string]>;
    foot: string;
  };
};

const en: DevTexts = {
  lighthouseScores: {
    title: "PageSpeed scores on mobile for a landing page I built",
    tag: "from the portfolio",
    scores: [
      { label: "Performance", value: 100 },
      { label: "Accessibility", value: 95 },
      { label: "Best practices", value: 100 },
      { label: "SEO", value: 100 },
    ],
    note: ["Trilingual landing page for a tyre storage business in Warsaw. ", "See the case", "."],
    href: "/portfolio/tyre-storage-landing-page-with-editable-seo",
  },
  jsWaterfall: {
    title: "Loading a page: an empty document versus a rendered one",
    tag: "example",
    before: ["Before: rendered in the browser", "usable after 4 s"],
    after: ["After: rendered on the server", "content in the first response"],
    usable: "usable",
    legend: { html: "HTML", css: "CSS", js: "JavaScript", data: "Data", img: "Image" },
  },
  langSwitch: {
    title: "The language switcher keeps the visitor on the same page",
    tag: "example",
    heading: "Dental implants in Warsaw",
    sub: "Consultation, 3D scan, placement and crown",
    options: [
      { label: "English", code: "en", path: "/en/implants", current: true },
      { label: "Polski", code: "pl", path: "/pl/implanty" },
      { label: "Deutsch", code: "de", path: "/de/implantate" },
    ],
  },
  cmsEditor: {
    title: "The client edits a service page in Sanity, without a developer",
    tag: "example",
    nav: ["Pages", "Services", "Case studies", "Articles", "Team"],
    navActive: 1,
    doc: "Dental implants",
    publish: "Publish",
    fields: {
      heading: ["Heading", "Dental implants in Warsaw: cost, procedure and recovery"],
      price: ["Price", "On consultation"],
      steps: ["Steps", ["Consultation", "3D scan", "Placement", "Crown"]],
      description: ["Short description", "Consultation, 3D scan, placement and crown in one clinic."],
    },
  },
  redirectMap: {
    title: "Redirect map: every old address and the page that takes its place",
    tag: "example",
    head: ["Old address", "New address", "Status"],
    rows: [
      ["/implants.html", "/implants"],
      ["/whitening-offer", "/whitening"],
      ["/news/summer-offer-2023", "/whitening"],
      ["/?p=184", "/blog/implant-recovery"],
    ],
    foot: "Every old URL with impressions or links gets a place in the new structure before launch. A page with no equivalent goes to the closest one, not to the homepage.",
  },
};

const pl: DevTexts = {
  lighthouseScores: {
    title: "Wyniki PageSpeed na telefonie dla landingu, który zbudowałem",
    tag: "z portfolio",
    scores: [
      { label: "Wydajność", value: 100 },
      { label: "Dostępność", value: 95 },
      { label: "Sprawdzone metody", value: 100 },
      { label: "SEO", value: 100 },
    ],
    note: ["Trójjęzyczny landing przechowalni opon w Warszawie. ", "Zobacz realizację", "."],
    href: "/pl/portfolio/landing-przechowalni-opon-w-warszawie",
  },
  jsWaterfall: {
    title: "Ładowanie strony: pusty dokument a strona gotowa z serwera",
    tag: "przykład",
    before: ["Przed: renderowanie w przeglądarce", "działa po 4 s"],
    after: ["Po: renderowanie na serwerze", "treść w pierwszej odpowiedzi"],
    usable: "działa",
    legend: { html: "HTML", css: "CSS", js: "JavaScript", data: "Dane", img: "Obraz" },
  },
  langSwitch: {
    title: "Przełącznik języka zostawia odwiedzającego na tej samej stronie",
    tag: "przykład",
    heading: "Implanty zębów w Warszawie",
    sub: "Konsultacja, skan 3D, wszczepienie i korona",
    options: [
      { label: "Polski", code: "pl", path: "/pl/implanty", current: true },
      { label: "English", code: "en", path: "/en/implants" },
      { label: "Deutsch", code: "de", path: "/de/implantate" },
    ],
  },
  cmsEditor: {
    title: "Klient sam edytuje stronę usługi w Sanity, bez programisty",
    tag: "przykład",
    nav: ["Strony", "Usługi", "Realizacje", "Artykuły", "Zespół"],
    navActive: 1,
    doc: "Implanty zębów",
    publish: "Opublikuj",
    fields: {
      heading: ["Nagłówek", "Implanty zębów w Warszawie: cena, przebieg i gojenie"],
      price: ["Cena", "Po konsultacji"],
      steps: ["Etapy", ["Konsultacja", "Skan 3D", "Wszczepienie", "Korona"]],
      description: ["Krótki opis", "Konsultacja, skan 3D, wszczepienie i korona w jednej klinice."],
    },
  },
  redirectMap: {
    title: "Mapa przekierowań: każdy stary adres i strona, która go zastępuje",
    tag: "przykład",
    head: ["Stary adres", "Nowy adres", "Kod"],
    rows: [
      ["/implanty.html", "/implanty"],
      ["/promocja-wybielanie", "/wybielanie"],
      ["/aktualnosci/promocja-lato-2023", "/wybielanie"],
      ["/?p=184", "/blog/gojenie-po-implancie"],
    ],
    foot: "Każdy stary adres z wyświetleniami lub linkami dostaje miejsce w nowej strukturze przed startem. Strona bez odpowiednika trafia do najbliższej, a nie na stronę główną.",
  },
};

const ru: DevTexts = {
  lighthouseScores: {
    title: "Оценки PageSpeed на мобильных для лендинга, который я сделал",
    tag: "из портфолио",
    scores: [
      { label: "Производительность", value: 100 },
      { label: "Доступность", value: 95 },
      { label: "Проверенные методы", value: 100 },
      { label: "SEO", value: 100 },
    ],
    note: ["Трёхъязычный лендинг склада хранения колёс в Варшаве. ", "Смотреть кейс", "."],
    href: "/ru/portfolio/lending-sklada-sezonnogo-hraneniya-koles",
  },
  jsWaterfall: {
    title: "Загрузка страницы: пустой документ и готовая страница с сервера",
    tag: "пример",
    before: ["До: страницу собирает браузер", "работает через 4 с"],
    after: ["После: страницу собирает сервер", "контент в первом ответе"],
    usable: "работает",
    legend: { html: "HTML", css: "CSS", js: "JavaScript", data: "Данные", img: "Картинка" },
  },
  langSwitch: {
    title: "Переключатель языка оставляет посетителя на той же странице",
    tag: "пример",
    heading: "Зубные импланты в Варшаве",
    sub: "Консультация, 3D-снимок, установка и коронка",
    options: [
      { label: "Русский", code: "ru", path: "/ru/implantaciya", current: true },
      { label: "English", code: "en", path: "/en/implants" },
      { label: "Polski", code: "pl", path: "/pl/implanty" },
    ],
  },
  cmsEditor: {
    title: "Клиент сам правит страницу услуги в Sanity, без разработчика",
    tag: "пример",
    nav: ["Страницы", "Услуги", "Кейсы", "Статьи", "Команда"],
    navActive: 1,
    doc: "Зубные импланты",
    publish: "Опубликовать",
    fields: {
      heading: ["Заголовок", "Зубные импланты в Варшаве: цена, этапы и восстановление"],
      price: ["Цена", "После консультации"],
      steps: ["Этапы", ["Консультация", "3D-снимок", "Установка", "Коронка"]],
      description: ["Краткое описание", "Консультация, 3D-снимок, установка и коронка в одной клинике."],
    },
  },
  redirectMap: {
    title: "Карта редиректов: каждый старый адрес и страница, которая его заменяет",
    tag: "пример",
    head: ["Старый адрес", "Новый адрес", "Код"],
    rows: [
      ["/implanty.html", "/implanty"],
      ["/akciya-otbelivanie", "/otbelivanie"],
      ["/novosti/letnyaya-akciya-2023", "/otbelivanie"],
      ["/?p=184", "/blog/zazhivlenie-posle-implanta"],
    ],
    foot: "Каждый старый адрес с показами или ссылками получает место в новой структуре до запуска. Страница без аналога ведёт на ближайшую по смыслу, а не на главную.",
  },
};

export const DEV_TEXTS: Record<string, DevTexts> = { en, pl, ru };
