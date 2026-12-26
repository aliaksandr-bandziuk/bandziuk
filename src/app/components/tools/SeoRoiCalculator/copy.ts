// All copy of the SEO ROI calculator widget in three languages. The texts of
// the page around it (meta, H1, FAQ) are in pageCopy.ts, so they stay out of
// the browser bundle. Error texts must fit one line at 320px: they cover the
// hint under the question and must not push the form.
//
// The result always names the month SEO pays off, and the only service is
// monthly SEO (owner, 25.12.2026). No text here may say that SEO does not pay
// off or send the visitor to another service.
import type { Rivals } from "@/lib/seoRoi/calc";

export type RoiLang = "en" | "pl" | "ru";
export type FieldKey = "enquiries" | "buy" | "order" | "keep" | "perYear" | "cap" | "source" | "position" | "rivals" | "gpt";
export type RowKey = "now" | "conv" | "order" | "p" | "y" | "cap";

type LabelHint = { label: string; hint: string };

/** Figures the explanation under the result mentions. Money comes already formatted. */
export type SummaryData = { profit: string; perYear: string; fee: string; support: string; first: number; full: number; rivals: Rivals; shift: "second" | "nosite" | null };

export type RoiCopy = {
  locale: string;
  currency: string;
  /** Puts the currency next to an already formatted number. */
  money: (v: string) => string;
  /** Monthly SEO for the first 12 months, support after them, a new website. Also written out in the texts below. */
  prices: { seo: number; support: number; site: number };
  box: string;
  steps: string[];
  stepTitles: string[];
  stepLeads: string[];
  fields: Record<FieldKey, LabelHint>;
  choose: string;
  exact: string;
  list: string;
  under: (s: string) => string;
  over: (s: string) => string;
  lessThanOne: string;
  ofTen: (n: number) => string;
  about: (n: number) => string;
  times: string[];
  unknown: string;
  /** Answers without a number, in the order used by options.ts. */
  choices: Record<"source" | "position" | "rivals" | "gpt", string[]>;
  next: string[];
  prev: string;
  edit: string;
  errors: { required: string; pick: string };
  side: string;
  sideLead: string;
  rows: Record<RowKey, LabelHint>;
  resultTitle: string;
  /**
   * The main line is how few customers pay for SEO, not the payback month: a
   * month in large type reads as "wait half a year" and people leave (owner,
   * 26.12.2026). The month is one of the points on the timeline below.
   */
  answer: { before: (payers: number) => string; after: (payers: number) => string };
  profit: (customers: number, rest: number, net: string) => string;
  timeline: {
    month: (m: number) => string;
    /** From month 13 only support is paid for; `later` replaces it when the payback comes after month 12. */
    year2: string;
    later: string;
    fixes: string;
    site: string;
    first: string;
    back: (low: string) => string;
    after: (net: string, support: string, fee: string) => string;
  };
  slider: { label: string; value: (n: number) => string };
  /** enquiries is null and now is empty when the visitor did not know them. */
  condition: (customers: number, enquiries: number | null, now: string) => string;
  service: { title: string; text: string; site: string; cta: string };
  /** What the visitor misses without SEO, from their own answers. */
  needTitle: (month: string) => string;
  needText: (customers: number, payers: number, fee: string) => string;
  changesTitle: string;
  changes: Record<"source" | "position" | "gpt", string[]>;
  waitTitle: string;
  wait: (loss: string) => string;
  chartTitle: string;
  total: (months: number) => string;
  roi: (months: number) => string;
  whyTitle: string;
  summary: (d: SummaryData) => string;
  /** Lines of the message put into the contact form. */
  /** request goes into the message field; the answers are sent with it, and note says so. */
  message: { head: string; request: string; note: string; payback: (month: number, customers: number) => string };
};

const plur = (n: number, one: string, few: string, many: string) => {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return one;
  return a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const plurPl = (n: number, one: string, few: string, many: string) => {
  const a = n % 10;
  const b = n % 100;
  if (n === 1) return one;
  return a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};

export const ROI_COPY: Record<RoiLang, RoiCopy> = {
  en: {
    locale: "en-GB",
    currency: "€",
    money: (v) => `€${v}`,
    prices: { seo: 800, support: 150, site: 2000 },
    box: "Calculator: 2 steps and the result",
    steps: ["Sales", "Customers and search", "Result"],
    stepTitles: ["Step 1 of 2. Your sales in the last 3 months", "Step 2 of 2. New customers, Google and ChatGPT"],
    stepLeads: [
      "Answer with facts: plans distort the result. If you do not know the exact number, choose the closest option.",
      "Answer as things are now. If you have not checked, choose that option.",
    ],
    fields: {
      enquiries: { label: "How many enquiries do you get a month?", hint: "Calls, messages and forms, on average" },
      buy: { label: "How many out of 10 enquiries buy?", hint: "Roughly, in the same 3 months" },
      order: { label: "How much does a customer pay per order?", hint: "On average, from recent orders" },
      keep: { label: "How much of that is left for you?", hint: "After goods, materials, subcontractors" },
      perYear: { label: "How often does one customer order in a year?", hint: "Including the first order" },
      cap: { label: "How many more new customers a month can you serve?", hint: "On top of those who come now" },
      source: { label: "Where do most customers come from?", hint: "One main source" },
      position: { label: "Where is your site in Google for your main service?", hint: "Search for the service and your city" },
      rivals: { label: "Who ranks highest in Google for this service?", hint: "The timing depends on this" },
      gpt: { label: "Does ChatGPT name you for this service?", hint: "Ask it to recommend a company" },
    },
    choose: "Choose an option",
    exact: "Enter an exact number",
    list: "Back to list",
    under: (s) => `Under ${s}`,
    over: (s) => `Over ${s}`,
    lessThanOne: "Fewer than one",
    ofTen: (n) => `${n} out of 10`,
    about: (n) => `About ${n}%`,
    times: ["1 time", "2 times", "3–4 times", "5–10 times", "Every month"],
    unknown: "Not sure",
    choices: {
      source: ["Word of mouth", "Paid ads", "Social media", "Google search", "AI search, ChatGPT", "Directories and marketplaces", "Not sure"],
      position: ["On the first page", "On page two or later", "Not there", "Have not checked", "No website yet"],
      rivals: ["Small local firms", "Firms from all over the country", "Big brands", "Have not checked"],
      gpt: ["Yes", "No", "Have not checked"],
    },
    next: ["Next: customers and search", "Show the result"],
    prev: "Back",
    edit: "Change answers",
    errors: { required: "Fill in this field", pick: "Choose an answer" },
    side: "Calculated so far",
    sideLead: "Every answer goes straight into the calculation",
    rows: {
      now: { label: "Enquiries now", hint: "a month on average" },
      conv: { label: "Buy", hint: "of those who contact you" },
      order: { label: "Average order", hint: "what a customer pays" },
      p: { label: "Profit per order", hint: "after costs" },
      y: { label: "Profit per customer a year", hint: "with repeat orders" },
      cap: { label: "You can take on", hint: "new customers a month" },
    },
    resultTitle: "Result: SEO payback in your business",
    answer: { before: () => "", after: (k) => (k === 1 ? "customer a month pays for SEO" : "customers a month pay for SEO") },
    profit: (g, rest, net) =>
      rest === 0
        ? `With ${g} customer${g === 1 ? "" : "s"} a month you keep about ${net} after the SEO fee.`
        : rest === 1
          ? `One more of the ${g} is your profit: about ${net} a month.`
          : `The other ${rest} of the ${g} are your profit: about ${net} a month.`,
    timeline: {
      month: (m) => `Month ${m}`,
      year2: "From year 2",
      later: "After that",
      fixes: "Fixes to the website and Google Business Profile",
      site: "Website launch with SEO built in",
      first: "First customers from search",
      back: (low) => `Your money is back. Before that you are out of pocket by about ${low} at most`,
      after: (net, s, f) => `About ${net} a month: support at ${s} replaces the ${f} fee`,
    },
    slider: {
      label: "New customers a month from search",
      value: (n) => `${n} customer${n === 1 ? "" : "s"}`,
    },
    condition: (g, e, now) =>
      `If search brings ${g} new customer${g === 1 ? "" : "s"} a month.${
        e === null ? "" : ` At your conversion that is about ${e} enquir${e === 1 ? "y" : "ies"}${now ? `; you now get ${now}` : ""}.`
      }`,
    service: {
      title: "Monthly SEO and GEO, from €800 a month",
      text: "Google, ChatGPT, Perplexity and Gemini are covered by one service. We fit the scope of work to your budget.",
      site: "I build the website with SEO from day one, from €2,000. Its cost is not included in the payback month.",
      cta: "Discuss SEO for my business",
    },
    needTitle: (v) => `Without SEO you miss out on about ${v} of profit a month`,
    needText: (g, k, fee) =>
      `This is what ${g} new customer${g === 1 ? "" : "s"} a month ${g === 1 ? "brings" : "bring"}. SEO at ${fee} a month is paid for by ${k} of them.`,
    changesTitle: "What SEO will change in your business",
    changes: {
      source: [
        "Most of your customers come by word of mouth. Their number hardly depends on you. Search brings people who have not heard of you yet.",
        "Customers come while you pay for ads. Pages in Google and AI answers also work on the days when the ads are off.",
        "Customers from social media come while you keep posting. In search a person is already looking for your service and comparing prices.",
        "Google already brings you customers. Pages for other services and cities will give it more reasons to show you.",
        "Customers already come to you from AI answers. Pages for other services and cities will give ChatGPT, Perplexity and Gemini more reasons to name you.",
        "On marketplaces a customer sees you in one list with your competitors. On your own site they see only you.",
        "You do not know what brings your customers. I will set up analytics, and you will see what you are paying for.",
      ],
      position: [
        "You are already on the first page for your main service. Further growth comes from related services, other cities and AI answers.",
        "Your site is on page two of Google or later, and few people get that far. Raising such a page is faster than starting from nothing.",
        "You are not in Google for your main service. Whoever searches for it today calls your competitors.",
        "You have not checked whether people find you in Google. If they do not, those customers go to competitors. We will check it together on the call.",
        "Without a website Google and ChatGPT have almost nothing to show about you, and customers choose from firms that have one.",
      ],
      gpt: [
        "ChatGPT already names you. These answers change, so your place in them has to be kept.",
        "ChatGPT does not name you. Whoever asks AI for advice gets the names of your competitors.",
        "Ask ChatGPT about your service. If it names others, those customers never reach you.",
      ],
    },
    waitTitle: "The price of waiting",
    wait: (v) => `If you start six months later, you miss out on about ${v}.`,
    chartTitle: "SEO payback month by month: spend and profit",
    total: (n) => `Result after ${n} months`,
    roi: (n) => `ROI over ${n} months`,
    whyTitle: "How the SEO payback month is calculated",
    summary: (d) =>
      `One order brings you about ${d.profit} of profit, and one customer about ${d.perYear} a year. SEO costs ${d.fee} a month for the first 12 months, then support at ${d.support} a month remains. ${
        { small: "Competition is low", country: "Competition is medium", brands: "Competition is strong" }[d.rivals]
      }, so in the calculation the first customers come in month ${d.first} and the full number from month ${d.full}.${
        d.shift === "second" ? " Your site is already in search, which saves a month." : d.shift === "nosite" ? " A new website needs one more month." : ""
      } The calculation shows what happens if search brings that many customers. How many people search for your service we will check on a free call.`,
    message: {
      head: "SEO ROI calculation",
      request: "I would like to discuss SEO for my business.",
      note: "Your answers from the calculator will be sent with the enquiry.",
      payback: (m, g) => `SEO pays off in month ${m} with ${g} new customer${g === 1 ? "" : "s"} a month from search`,
    },
  },
  pl: {
    locale: "pl-PL",
    currency: "zł",
    money: (v) => `${v} zł`,
    prices: { seo: 3500, support: 600, site: 8500 },
    box: "Kalkulator: 2 kroki i wynik",
    steps: ["Sprzedaż", "Klienci i Google", "Wynik"],
    stepTitles: ["Krok 1 z 2. Twoja sprzedaż z ostatnich 3 miesięcy", "Krok 2 z 2. Nowi klienci, Google i ChatGPT"],
    stepLeads: [
      "Podawaj fakty, plany zniekształcą wynik. Jeśli nie znasz dokładnej liczby, wybierz najbliższą odpowiedź.",
      "Odpowiedz, jak jest teraz. Jeśli nie masz pewności, wybierz „Nie wiem”.",
    ],
    fields: {
      enquiries: { label: "Ile zapytań dostajesz miesięcznie?", hint: "Telefony, wiadomości i formularze, średnio" },
      buy: { label: "Ile z 10 osób, które się odzywają, kupuje?", hint: "Mniej więcej, z tych samych 3 miesięcy" },
      order: { label: "Ile klient płaci za jedno zlecenie?", hint: "Średnio, z ostatnich zleceń" },
      keep: { label: "Ile z tej kwoty zostaje dla Ciebie?", hint: "Po towarze, materiałach, podwykonawcach" },
      perYear: { label: "Ile razy w roku zamawia jeden klient?", hint: "Razem z pierwszym zamówieniem" },
      cap: { label: "Ilu jeszcze nowych klientów miesięcznie zdążysz obsłużyć?", hint: "Ponad tych, którzy przychodzą teraz" },
      source: { label: "Skąd przychodzi najwięcej klientów?", hint: "Jedno główne źródło" },
      position: { label: "Gdzie jest Twoja strona w Google na główną usługę?", hint: "Wpisz w wyszukiwarkę usługę i miasto" },
      rivals: { label: "Kto jest najwyżej w Google na tę usługę?", hint: "Od tego zależy termin" },
      gpt: { label: "Czy ChatGPT wymienia Cię przy tej usłudze?", hint: "Poproś go o polecenie firmy" },
    },
    choose: "Wybierz odpowiedź",
    exact: "Wpiszę dokładną liczbę",
    list: "Do listy",
    under: (s) => `Mniej niż ${s}`,
    over: (s) => `Więcej niż ${s}`,
    lessThanOne: "Mniej niż jedna",
    ofTen: (n) => `${n} z 10`,
    about: (n) => `Około ${n}%`,
    times: ["1 raz", "2 razy", "3–4 razy", "5–10 razy", "Co miesiąc"],
    unknown: "Nie wiem",
    choices: {
      source: ["Polecenia", "Reklama", "Social media", "Wyszukiwarka Google", "Wyszukiwarki AI, ChatGPT", "Katalogi i portale", "Nie wiem dokładnie"],
      position: ["Na pierwszej stronie", "Na drugiej lub dalej", "Nie ma jej", "Nie wiem", "Nie mam strony"],
      rivals: ["Małe lokalne firmy", "Firmy z całego kraju", "Duże marki", "Nie wiem"],
      gpt: ["Tak", "Nie", "Nie wiem"],
    },
    next: ["Dalej: klienci i Google", "Pokaż wynik"],
    prev: "Wstecz",
    edit: "Zmień odpowiedzi",
    errors: { required: "Uzupełnij to pole", pick: "Wybierz odpowiedź" },
    side: "Co już policzone",
    sideLead: "Każda odpowiedź od razu trafia do obliczeń",
    rows: {
      now: { label: "Zapytania teraz", hint: "średnio w miesiącu" },
      conv: { label: "Kupuje", hint: "z osób, które się odzywają" },
      order: { label: "Średnie zlecenie", hint: "ile płaci klient" },
      p: { label: "Zysk ze zlecenia", hint: "po kosztach" },
      y: { label: "Zysk z klienta w rok", hint: "z kolejnymi zamówieniami" },
      cap: { label: "Możesz przyjąć jeszcze", hint: "nowych klientów miesięcznie" },
    },
    resultTitle: "Wynik: opłacalność SEO w Twojej firmie",
    answer: {
      before: (k) => plurPl(k, "SEO opłaca", "SEO opłacają", "SEO opłaca"),
      after: (k) => plurPl(k, "klient miesięcznie", "klienci miesięcznie", "klientów miesięcznie"),
    },
    profit: (g, rest, net) =>
      rest === 0
        ? `Przy ${g} ${g === 1 ? "kliencie" : "klientach"} miesięcznie zostaje Ci około ${net} po opłaceniu SEO.`
        : rest === 1
          ? `Jeszcze jeden z ${g} daje Ci zysk: około ${net} miesięcznie.`
          : `${plurPl(rest, "", "Pozostali", "Pozostałych")} ${rest} z ${g} ${plurPl(rest, "", "dają", "daje")} Ci zysk: około ${net} miesięcznie.`,
    timeline: {
      month: (m) => `${m}. miesiąc`,
      year2: "Od 2. roku",
      later: "Potem",
      fixes: "Poprawki strony i wizytówki Google",
      site: "Start strony z SEO",
      first: "Pierwsi klienci z wyszukiwarki",
      back: (low) => `Koszty się zwróciły. Największy minus do tego czasu to około ${low}`,
      after: (net, s, f) => `Około ${net} miesięcznie: zamiast ${f} zostaje opieka za ${s}`,
    },
    slider: {
      label: "Nowi klienci miesięcznie z wyszukiwarki",
      value: (n) => `${n} ${plurPl(n, "klient", "klientów", "klientów")}`,
    },
    condition: (g, e, now) =>
      `Jeśli wyszukiwarka przyniesie ${g} ${g === 1 ? "nowego klienta" : "nowych klientów"} miesięcznie.${
        e === null ? "" : ` Przy Twojej konwersji to około ${e} ${e === 1 ? "zapytania" : "zapytań"}${now ? `, teraz dostajesz ${now}` : ""}.`
      }`,
    service: {
      title: "Stałe pozycjonowanie i GEO, od 3500 zł miesięcznie",
      text: "Google, ChatGPT, Perplexity i Gemini prowadzę w ramach jednej pracy. Zakres prac dopasujemy do Twojego budżetu.",
      site: "Stronę zrobię z SEO od pierwszego dnia, od 8500 zł. Jej koszt nie jest wliczony w termin zwrotu.",
      cta: "Porozmawiajmy o pozycjonowaniu",
    },
    needTitle: (v) => `Bez SEO co miesiąc omija Cię około ${v} zysku`,
    needText: (g, k, fee) =>
      `Tyle ${plurPl(g, "daje", "dają", "daje")} ${g} ${plurPl(g, "nowy klient", "nowi klienci", "nowych klientów")} miesięcznie. SEO za ${fee} miesięcznie ${plurPl(k, "opłaca", "opłacają", "opłaca")} ${k} z nich.`,
    changesTitle: "Co SEO zmieni w Twojej firmie",
    changes: {
      source: [
        "Większość klientów przychodzi z polecenia. Ich liczba prawie nie zależy od Ciebie. Wyszukiwarka sprowadza tych, którzy jeszcze o Tobie nie słyszeli.",
        "Klienci przychodzą, dopóki płacisz za reklamę. Podstrony w Google i odpowiedziach AI działają też w dni, gdy reklama jest wyłączona.",
        "Klienci z social media przychodzą, dopóki publikujesz posty. W wyszukiwarce człowiek już szuka Twojej usługi i porównuje ceny.",
        "Google już sprowadza Ci klientów. Podstrony innych usług i miast dadzą mu więcej powodów, żeby Cię pokazać.",
        "Klienci już przychodzą do Ciebie z odpowiedzi AI. Podstrony innych usług i miast dadzą ChatGPT, Perplexity i Gemini więcej powodów, żeby Cię wymieniać.",
        "Na portalach klient widzi Cię na jednej liście z konkurencją. Na Twojej stronie widzi tylko Ciebie.",
        "Nie wiesz, co sprowadza klientów. Ustawię analitykę i będzie widać, za co płacisz.",
      ],
      position: [
        "Jesteś już na pierwszej stronie na główną usługę. Dalszy wzrost dają pokrewne usługi, inne miasta i odpowiedzi AI.",
        "Twoja strona jest na drugiej stronie Google lub dalej, a tam dociera niewiele osób. Podnieść taką podstronę jest szybciej, niż zaczynać od zera.",
        "Na główną usługę nie ma Cię w Google. Kto szuka jej dzisiaj, dzwoni do Twojej konkurencji.",
        "Nie wiadomo, czy klienci znajdują Cię w Google. Jeśli nie, trafiają do konkurencji. Sprawdzimy to razem podczas rozmowy.",
        "Bez strony Google i ChatGPT prawie nic o Tobie nie pokażą, a klient wybiera spośród tych, którzy stronę mają.",
      ],
      gpt: [
        "ChatGPT już Cię wymienia. Te odpowiedzi się zmieniają, więc miejsce w nich trzeba utrzymywać.",
        "ChatGPT Cię nie wymienia. Kto pyta AI o radę, dostaje nazwy Twojej konkurencji.",
        "Zapytaj ChatGPT o swoją usługę. Jeśli wymienia innych, ci klienci do Ciebie nie docierają.",
      ],
    },
    waitTitle: "Cena czekania",
    wait: (v) => `Jeśli zaczniesz pół roku później, ominie Cię około ${v}.`,
    chartTitle: "Zwrot z pozycjonowania miesiąc po miesiącu: koszty i zysk",
    total: (n) => `Wynik po ${n} miesiącach`,
    roi: (n) => `ROI po ${n} miesiącach`,
    whyTitle: "Jak policzony jest termin zwrotu z SEO",
    summary: (d) =>
      `Jedno zlecenie daje Ci około ${d.profit} zysku, a jeden klient około ${d.perYear} w rok. SEO kosztuje ${d.fee} miesięcznie przez pierwsze 12 miesięcy, potem zostaje opieka za ${d.support} miesięcznie. ${
        { small: "Konkurencja jest niewielka", country: "Konkurencja jest średnia", brands: "Konkurencja jest silna" }[d.rivals]
      }, więc w obliczeniach pierwsi klienci pojawiają się w ${d.first}. miesiącu, a pełna liczba od ${d.full}.${
        d.shift === "second" ? " Strona już jest w wyszukiwarce, to oszczędza miesiąc." : d.shift === "nosite" ? " Nowa strona potrzebuje jeszcze jednego miesiąca." : ""
      } Obliczenia pokazują, co będzie, jeśli wyszukiwarka przyniesie tylu klientów. Ile osób szuka Twojej usługi, sprawdzimy podczas bezpłatnej rozmowy.`,
    message: {
      head: "Obliczenie zwrotu z SEO",
      request: "Chcę porozmawiać o SEO dla mojej firmy.",
      note: "Twoje odpowiedzi z kalkulatora zostaną wysłane razem z zapytaniem.",
      payback: (m, g) => `SEO zwróci się w ${m}. miesiącu przy ${g} ${g === 1 ? "nowym kliencie" : "nowych klientach"} miesięcznie z wyszukiwarki`,
    },
  },
  ru: {
    locale: "ru-RU",
    currency: "€",
    money: (v) => `${v} €`,
    prices: { seo: 800, support: 150, site: 2000 },
    box: "Калькулятор: 2 шага и результат",
    steps: ["Продажи", "Клиенты и поиск", "Результат"],
    stepTitles: ["Шаг 1 из 2. Ваши продажи за последние 3 месяца", "Шаг 2 из 2. Новые клиенты, Google и ChatGPT"],
    stepLeads: [
      "Отвечайте по факту, планы исказят расчёт. Если точного числа нет, выберите ближайший вариант.",
      "Ответьте, как есть сейчас. Если не проверяли, так и выберите.",
    ],
    fields: {
      enquiries: { label: "Сколько заявок приходит в месяц?", hint: "Звонки, сообщения и формы, в среднем" },
      buy: { label: "Сколько из 10 обратившихся покупают?", hint: "Примерно, по тем же 3 месяцам" },
      order: { label: "Сколько клиент платит за один заказ?", hint: "В среднем, по последним заказам" },
      keep: { label: "Сколько от этой суммы остаётся вам?", hint: "После товара, материалов, подрядчиков" },
      perYear: { label: "Сколько раз в год заказывает один клиент?", hint: "Вместе с первым заказом" },
      cap: { label: "Сколько ещё новых клиентов в месяц вы успеете обслужить?", hint: "Сверх тех, что приходят сейчас" },
      source: { label: "Откуда приходит больше всего клиентов?", hint: "Один главный источник" },
      position: { label: "Где ваш сайт в Google по главной услуге?", hint: "Введите в поиск услугу и город" },
      rivals: { label: "Кто выше всех в Google по этой услуге?", hint: "От этого зависит срок" },
      gpt: { label: "Называет ли вас ChatGPT по этой услуге?", hint: "Попросите его посоветовать компанию" },
    },
    choose: "Выберите вариант",
    exact: "Введу точное число",
    list: "К списку",
    under: (s) => `Меньше ${s}`,
    over: (s) => `Больше ${s}`,
    lessThanOne: "Меньше одного",
    ofTen: (n) => `${n} из 10`,
    about: (n) => `Примерно ${n}%`,
    times: ["1 раз", "2 раза", "3–4 раза", "5–10 раз", "Каждый месяц"],
    unknown: "Не знаю",
    choices: {
      source: ["Рекомендации", "Реклама", "Соцсети", "Поиск Google", "ИИ-поиск, ChatGPT", "Каталоги и площадки", "Точно не знаю"],
      position: ["На первой странице", "На второй или дальше", "Не находится", "Не проверяли", "Сайта пока нет"],
      rivals: ["Небольшие местные", "Компании со всей страны", "Крупные бренды", "Не проверяли"],
      gpt: ["Да", "Нет", "Не проверяли"],
    },
    next: ["Дальше: клиенты и поиск", "Показать результат"],
    prev: "Назад",
    edit: "Изменить ответы",
    errors: { required: "Заполните это поле", pick: "Выберите ответ" },
    side: "Что уже посчитано",
    sideLead: "Каждый ответ сразу попадает в расчёт",
    rows: {
      now: { label: "Заявок сейчас", hint: "в среднем за месяц" },
      conv: { label: "Покупают", hint: "из тех, кто обратился" },
      order: { label: "Средний заказ", hint: "сколько платит клиент" },
      p: { label: "Прибыль с заказа", hint: "после расходов" },
      y: { label: "Прибыль с клиента за год", hint: "с повторными заказами" },
      cap: { label: "Можете принять ещё", hint: "новых клиентов в месяц" },
    },
    resultTitle: "Результат: окупаемость SEO в вашем бизнесе",
    answer: {
      before: (k) => plur(k, "SEO оплачивает", "SEO оплачивают", "SEO оплачивают"),
      after: (k) => plur(k, "клиент в месяц", "клиента в месяц", "клиентов в месяц"),
    },
    profit: (g, rest, net) =>
      rest === 0
        ? `При ${g} ${plur(g, "клиенте", "клиентах", "клиентах")} в месяц вам остаётся около ${net} после оплаты SEO.`
        : rest === 1
          ? `Ещё один из ${g} даёт вам прибыль: около ${net} в месяц.`
          : `Остальные ${rest} из ${g} дают вам прибыль: около ${net} в месяц.`,
    timeline: {
      month: (m) => `${m}-й месяц`,
      year2: "Со 2-го года",
      later: "Дальше",
      fixes: "Правки сайта и карточки в Google",
      site: "Запуск сайта с SEO",
      first: "Первые клиенты из поиска",
      back: (low) => `Вложения вернулись. До этого самый большой минус около ${low}`,
      after: (net, s, f) => `Около ${net} в месяц: вместо ${f} остаётся поддержка за ${s}`,
    },
    slider: {
      label: "Новых клиентов в месяц из поиска",
      value: (n) => `${n} ${plur(n, "клиент", "клиента", "клиентов")}`,
    },
    condition: (g, e, now) =>
      `Если поиск приведёт ${g} ${plur(g, "нового клиента", "новых клиентов", "новых клиентов")} в месяц.${
        e === null ? "" : ` При вашей конверсии это около ${e} ${plur(e, "заявки", "заявок", "заявок")}${now ? `, сейчас у вас ${now}` : ""}.`
      }`,
    service: {
      title: "Ежемесячное SEO и GEO, от 800 € в месяц",
      text: "Веду Google, ChatGPT, Perplexity и Gemini одной работой. Объём работ подберём под ваш бюджет.",
      site: "Сайт сделаю с SEO с первого дня, от 2000 €. Его стоимость в срок окупаемости не входит.",
      cta: "Обсудить продвижение",
    },
    needTitle: (v) => `Без SEO вы недополучаете около ${v} прибыли в месяц`,
    needText: (g, k, fee) =>
      `Столько ${plur(g, "приносит", "приносят", "приносят")} ${g} ${plur(g, "новый клиент", "новых клиента", "новых клиентов")} в месяц. SEO за ${fee} в месяц ${plur(
        k,
        "оплачивает",
        "оплачивают",
        "оплачивают",
      )} ${k} из них.`,
    changesTitle: "Что SEO изменит в вашем бизнесе",
    changes: {
      source: [
        "Большинство клиентов приходит по рекомендациям. Их число от вас почти не зависит. Поиск приводит тех, кто о вас ещё не слышал.",
        "Клиенты приходят, пока вы платите за рекламу. Страницы в Google и ответах ИИ работают и в те дни, когда реклама выключена.",
        "Клиенты из соцсетей приходят, пока вы публикуете посты. В поиске человек уже ищет вашу услугу и готов сравнивать цены.",
        "Google уже приводит вам клиентов. Страницы под другие услуги и города дадут ему больше причин вас показать.",
        "Клиенты уже приходят к вам из ответов ИИ. Страницы под другие услуги и города дадут ChatGPT, Perplexity и Gemini больше поводов вас называть.",
        "На площадках клиент видит вас в одном списке с конкурентами. На вашем сайте он видит только вас.",
        "Вы не знаете, что приводит клиентов. Настрою аналитику, и будет видно, за что вы платите.",
      ],
      position: [
        "Вы уже на первой странице по главной услуге. Дальше рост дают соседние услуги, другие города и ответы ИИ.",
        "Ваш сайт на второй странице Google или дальше, а туда доходят немногие. Поднять такую страницу быстрее, чем начинать с нуля.",
        "По главной услуге вас нет в Google. Кто ищет её сегодня, звонит вашим конкурентам.",
        "Вы не проверяли, находят ли вас в Google. Если нет, эти клиенты уходят к конкурентам. На созвоне проверим при вас.",
        "Без сайта Google и ChatGPT почти нечего о вас показать, и клиент выбирает из тех, у кого сайт есть.",
      ],
      gpt: [
        "ChatGPT вас уже называет. Эти ответы меняются, поэтому место в них надо удерживать.",
        "ChatGPT вас не называет. Кто спрашивает совета у ИИ, получает имена ваших конкурентов.",
        "Спросите ChatGPT о своей услуге. Если он называет других, эти клиенты до вас не доходят.",
      ],
    },
    waitTitle: "Цена ожидания",
    wait: (v) => `Если начать на полгода позже, вы недополучите около ${v}.`,
    chartTitle: "Окупаемость SEO по месяцам: вложения и прибыль",
    total: (n) => `Итог за ${n} ${plur(n, "месяц", "месяца", "месяцев")}`,
    roi: (n) => `ROI за ${n} ${plur(n, "месяц", "месяца", "месяцев")}`,
    whyTitle: "Как посчитан срок окупаемости SEO",
    summary: (d) =>
      `Один заказ приносит вам около ${d.profit} прибыли, а один клиент около ${d.perYear} за год. SEO стоит ${d.fee} в месяц первые 12 месяцев, потом остаётся поддержка за ${d.support} в месяц. ${
        { small: "Конкуренция небольшая", country: "Конкуренция средняя", brands: "Конкуренция сильная" }[d.rivals]
      }, поэтому в расчёте первые клиенты приходят на ${d.first}‑й месяц, а полное число с ${d.full}‑го.${
        d.shift === "second" ? " Сайт уже есть в поиске, это экономит месяц." : d.shift === "nosite" ? " Новому сайту нужен ещё один месяц." : ""
      } Расчёт показывает, что будет, если поиск приведёт столько клиентов. Сколько людей ищет вашу услугу, проверим на бесплатном созвоне.`,
    message: {
      head: "Расчёт окупаемости SEO",
      request: "Хочу обсудить SEO для своего бизнеса.",
      note: "Ваши ответы из калькулятора уйдут вместе с заявкой.",
      payback: (m, g) => `SEO окупится на ${m}-й месяц при ${g} ${plur(g, "новом клиенте", "новых клиентах", "новых клиентах")} в месяц из поиска`,
    },
  },
};
