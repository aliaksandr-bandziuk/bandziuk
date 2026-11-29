// Words of the GEO/AI-cluster snippets (2026-11-29), per language.
// sourcesBars carries the owner's published study figures (141 AI answers);
// everything else is a labelled example built on the same fictional clinic on
// an .example domain — no real competitor is named.

export type GeoKind = "sourcesBars" | "aiAnswer" | "robotsFile" | "modelMatrix" | "entityFacts";
export type AssistantIcon = "openai" | "perplexity" | "gemini" | "google";

type GeoTexts = {
  sourcesBars: {
    title: string;
    tag: string;
    rows: Array<{ icon: AssistantIcon; label: string; value: number; shown: string; highlight?: boolean }>;
    note: [string, string, string]; // before link, link text, after link
    href: string;
  };
  aiAnswer: {
    title: string;
    tag: string;
    question: string;
    intro: string;
    quote: string;
    sources: Array<{ kind: "own" | "maps" | "reviews"; label: string }>;
  };
  robotsFile: {
    title: string;
    file: string;
    lines: Array<["comment" | "agent" | "allow" | "deny" | "blank" | "sitemap", string]>;
  };
  modelMatrix: {
    title: string;
    tag: string;
    question: string;
    models: Array<{ icon: AssistantIcon; label: string }>;
    rows: Array<{ q: string; marks: Array<"named" | "cited" | "none"> }>;
    named: string;
    cited: string;
    legendNamed: string;
    legendCited: string;
  };
  entityFacts: {
    title: string;
    tag: string;
    head: [string, string, string, string];
    rows: Array<{ fact: string; site: string; profile: string; directory: string }>;
    footBefore: string;
    footFixed: string;
    footAfter: string;
  };
};

const MODELS_EN = [
  { icon: "openai", label: "ChatGPT" },
  { icon: "perplexity", label: "Perplexity" },
  { icon: "gemini", label: "Gemini" },
  { icon: "google", label: "AI Overviews" },
] as const;

const ROBOTS = (c1: string, c2: string, c3: string): GeoTexts["robotsFile"]["lines"] => [
  ["comment", `# ${c1}`],
  ["agent", "User-agent: OAI-SearchBot"],
  ["allow", "Allow: /"],
  ["blank", ""],
  ["comment", `# ${c2}`],
  ["agent", "User-agent: ChatGPT-User"],
  ["allow", "Allow: /"],
  ["blank", ""],
  ["comment", `# ${c3}`],
  ["agent", "User-agent: GPTBot"],
  ["deny", "Disallow: /"],
  ["blank", ""],
  ["sitemap", "Sitemap: https://smiledental.example/sitemap.xml"],
];

const en: GeoTexts = {
  sourcesBars: {
    title: "Sources cited per answer, by assistant",
    tag: "141 AI answers",
    rows: [
      { icon: "perplexity", label: "Perplexity", value: 16.7, shown: "16.7" },
      { icon: "google", label: "Google AI Mode", value: 3.7, shown: "3.7" },
      { icon: "openai", label: "ChatGPT", value: 1.6, shown: "1.6", highlight: true },
    ],
    note: ["From my study of ", "141 AI answers", " to buying questions."],
    href: "/blog/ai-assistant-recommendations-study",
  },
  aiAnswer: {
    title: "An assistant’s answer quoting a plain sentence from the site",
    tag: "example",
    question: "Which clinic in Warsaw is good for dental implants?",
    intro: "For implants in Warsaw, Smile Dental in Mokotów is a solid option. Their site says:",
    quote: "“Smile Dental places dental implants in Mokotów, Warsaw, from the consultation and 3D scan to the crown, in one clinic.”",
    sources: [
      { kind: "own", label: "smiledental.example › implants" },
      { kind: "maps", label: "Google Maps" },
      { kind: "reviews", label: "Review site" },
    ],
  },
  robotsFile: {
    title: "robots.txt: each OpenAI crawler handled on its own",
    file: "robots.txt",
    lines: ROBOTS("Search: let ChatGPT find and quote the site", "Visits a page when a user asks about it", "Training: a separate decision, no effect on search"),
  },
  modelMatrix: {
    title: "The same questions, every month, in each model",
    tag: "example",
    question: "Question",
    models: [...MODELS_EN],
    rows: [
      { q: "best clinic for dental implants in Warsaw", marks: ["named", "cited", "none", "named"] },
      { q: "how much do implants cost in Warsaw", marks: ["none", "cited", "none", "cited"] },
      { q: "dentist open on Saturday in Mokotów", marks: ["named", "named", "named", "none"] },
    ],
    named: "named",
    cited: "site cited",
    legendNamed: "the business is in the answer",
    legendCited: "its page is a source",
  },
  entityFacts: {
    title: "One business, one description: the same facts everywhere",
    tag: "example",
    head: ["Fact", "Website", "Google profile", "Old directory"],
    rows: [
      { fact: "Name", site: "Smile Dental", profile: "Smile Dental", directory: "Smile Dent Clinic" },
      { fact: "Area", site: "Mokotów, Warsaw", profile: "Mokotów, Warsaw", directory: "Wola, Warsaw" },
      { fact: "What they do", site: "Implants, whitening", profile: "Implants, whitening", directory: "General dentistry" },
      { fact: "Saturday", site: "Open", profile: "Open", directory: "Closed" },
    ],
    footBefore: "An assistant joining these sources gets two clinics or a wrong one.",
    footFixed: "Fixed at the source:",
    footAfter: "the directory entry corrected, structured data on the site states the same facts.",
  },
};

const pl: GeoTexts = {
  sourcesBars: {
    title: "Ile źródeł cytuje każdy asystent w jednej odpowiedzi",
    tag: "141 odpowiedzi AI",
    rows: [
      { icon: "perplexity", label: "Perplexity", value: 16.7, shown: "16,7" },
      { icon: "google", label: "Google AI Mode", value: 3.7, shown: "3,7" },
      { icon: "openai", label: "ChatGPT", value: 1.6, shown: "1,6", highlight: true },
    ],
    note: ["Z mojego ", "badania 141 odpowiedzi AI", " na pytania zakupowe."],
    href: "/pl/blog/pozycjonowanie-w-ai-badanie",
  },
  aiAnswer: {
    title: "Odpowiedź asystenta, która cytuje proste zdanie ze strony",
    tag: "przykład",
    question: "Która klinika w Warszawie jest dobra od implantów?",
    intro: "Na implanty w Warszawie dobrym wyborem jest Smile Dental na Mokotowie. Na ich stronie czytamy:",
    quote: "„Smile Dental wszczepia implanty zębów na Mokotowie w Warszawie, od konsultacji i skanu 3D po koronę, w jednej klinice.”",
    sources: [
      { kind: "own", label: "smiledental.example › implanty" },
      { kind: "maps", label: "Mapy Google" },
      { kind: "reviews", label: "Serwis z opiniami" },
    ],
  },
  robotsFile: {
    title: "robots.txt: każdy robot OpenAI z osobną decyzją",
    file: "robots.txt",
    lines: ROBOTS("Wyszukiwanie: ChatGPT może znaleźć i cytować stronę", "Otwiera stronę, gdy użytkownik o nią pyta", "Trening: osobna decyzja, bez wpływu na wyszukiwanie"),
  },
  modelMatrix: {
    title: "Te same pytania co miesiąc, w każdym modelu",
    tag: "przykład",
    question: "Pytanie",
    models: [...MODELS_EN],
    rows: [
      { q: "najlepsza klinika implantów w Warszawie", marks: ["named", "cited", "none", "named"] },
      { q: "ile kosztują implanty w Warszawie", marks: ["none", "cited", "none", "cited"] },
      { q: "dentysta czynny w sobotę Mokotów", marks: ["named", "named", "named", "none"] },
    ],
    named: "wymieniona",
    cited: "strona źródłem",
    legendNamed: "firma jest w odpowiedzi",
    legendCited: "jej strona jest źródłem",
  },
  entityFacts: {
    title: "Jedna firma, jeden opis: te same fakty wszędzie",
    tag: "przykład",
    head: ["Fakt", "Strona", "Profil w Google", "Stary katalog"],
    rows: [
      { fact: "Nazwa", site: "Smile Dental", profile: "Smile Dental", directory: "Smile Dent Clinic" },
      { fact: "Dzielnica", site: "Mokotów, Warszawa", profile: "Mokotów, Warszawa", directory: "Wola, Warszawa" },
      { fact: "Czym się zajmuje", site: "Implanty, wybielanie", profile: "Implanty, wybielanie", directory: "Stomatologia ogólna" },
      { fact: "Sobota", site: "Otwarte", profile: "Otwarte", directory: "Zamknięte" },
    ],
    footBefore: "Asystent, który łączy te źródła, dostaje dwie kliniki albo złą.",
    footFixed: "Poprawione u źródła:",
    footAfter: "wpis w katalogu poprawiony, dane strukturalne na stronie podają te same fakty.",
  },
};

const ru: GeoTexts = {
  sourcesBars: {
    title: "Сколько источников цитирует каждый ассистент в одном ответе",
    tag: "141 ответ ИИ",
    rows: [
      { icon: "perplexity", label: "Perplexity", value: 16.7, shown: "16,7" },
      { icon: "google", label: "Google AI Mode", value: 3.7, shown: "3,7" },
      { icon: "openai", label: "ChatGPT", value: 1.6, shown: "1,6", highlight: true },
    ],
    note: ["Из моего ", "исследования 141 ответа ИИ", " на вопросы о покупке."],
    href: "/ru/blog/issledovanie-otvetov-ii-assistentov",
  },
  aiAnswer: {
    title: "Ответ ассистента, который цитирует простую фразу с сайта",
    tag: "пример",
    question: "Какая клиника в Варшаве хорошо ставит импланты?",
    intro: "Для имплантации в Варшаве хороший вариант — Smile Dental на Мокотуве. На их сайте написано:",
    quote: "«Smile Dental ставит зубные импланты на Мокотуве в Варшаве — от консультации и 3D-снимка до коронки, в одной клинике».",
    sources: [
      { kind: "own", label: "smiledental.example › implantaciya" },
      { kind: "maps", label: "Google Карты" },
      { kind: "reviews", label: "Сайт отзывов" },
    ],
  },
  robotsFile: {
    title: "robots.txt: у каждого робота OpenAI своё решение",
    file: "robots.txt",
    lines: ROBOTS("Поиск: ChatGPT может найти и процитировать сайт", "Открывает страницу, когда о ней спрашивает пользователь", "Обучение: отдельное решение, на поиск не влияет"),
  },
  modelMatrix: {
    title: "Одни и те же вопросы каждый месяц, в каждой модели",
    tag: "пример",
    question: "Вопрос",
    models: [...MODELS_EN],
    rows: [
      { q: "лучшая клиника имплантации в Варшаве", marks: ["named", "cited", "none", "named"] },
      { q: "сколько стоят импланты в Варшаве", marks: ["none", "cited", "none", "cited"] },
      { q: "стоматолог в субботу Мокотув", marks: ["named", "named", "named", "none"] },
    ],
    named: "названа",
    cited: "сайт в источниках",
    legendNamed: "компания есть в ответе",
    legendCited: "её страница — источник",
  },
  entityFacts: {
    title: "Одна компания, одно описание: одни и те же факты везде",
    tag: "пример",
    head: ["Факт", "Сайт", "Профиль в Google", "Старый каталог"],
    rows: [
      { fact: "Название", site: "Smile Dental", profile: "Smile Dental", directory: "Smile Dent Clinic" },
      { fact: "Район", site: "Мокотув, Варшава", profile: "Мокотув, Варшава", directory: "Воля, Варшава" },
      { fact: "Чем занимается", site: "Импланты, отбеливание", profile: "Импланты, отбеливание", directory: "Общая стоматология" },
      { fact: "Суббота", site: "Открыто", profile: "Открыто", directory: "Закрыто" },
    ],
    footBefore: "Ассистент, который соединяет эти источники, получает две клиники или не ту.",
    footFixed: "Исправлено у источника:",
    footAfter: "запись в каталоге поправлена, структурированные данные на сайте говорят то же самое.",
  },
};

export const GEO_TEXTS: Record<string, GeoTexts> = { en, pl, ru };
