// CMS & API page rewrite (2026-11-30, text approved by the owner): new intro,
// feature cards, problem table, the "connected website" and "how a project
// runs" chapters, renamed "keeping an integration working" heading, FAQ and
// meta, in EN, PL and RU. The Zapier/Make chapter and both chapters' body text
// are kept; the cost answers in EN and PL are kept as they are.
//
//   node scripts/cms-page-rewrite.cjs           dry run
//   node scripts/cms-page-rewrite.cjs --apply   writes to Sanity
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const key = () => crypto.randomBytes(6).toString("hex");
const span = (text) => ({ _type: "span", _key: key(), text, marks: [] });
const block = (style, text, listItem) => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [],
  children: [span(text)],
  ...(listItem ? { listItem, level: 1 } : {}),
});
const h2 = (t) => block("h2", t);
const p = (t) => block("normal", t);
const li = (t) => block("normal", t, "bullet");
const answer = (...paras) => paras.map((t) => p(t));

const PAGES = {
  en: {
    slug: "cms-integration-and-api-work",
    metaTitle: "CMS and API Integration: CRM, Payments, Headless CMS",
    metaDescription:
      "Sanity, Strapi or WordPress connected to HubSpot, Pipedrive, Stripe and WhatsApp: forms create CRM leads, payments match orders. From €500, fixed price.",
    excerpt:
      "I connect websites to the systems behind them: a headless CMS your team edits, forms that create records in your CRM, payments tied to the right order, notifications in WhatsApp or email. Sanity, Strapi and WordPress on the content side; HubSpot, Pipedrive, Stripe, PayPal and custom REST or GraphQL APIs on the other.",
    featuresTitle: "CMS, CRM, payment and API integrations for a website",
    features: [
      ["Headless CMS setup in Sanity, Strapi or WordPress", "A content model and an admin panel built around what your team actually edits: pages, prices, people, cases. Editors change text without breaking the layout."],
      ["CRM integration with HubSpot, Pipedrive or Monday", "A form on the site creates the lead in your CRM together with the page it came from. Nobody copies data by hand."],
      ["Payments and notifications through Stripe, PayPal, WhatsApp and email", "A payment is linked to the order and the client record, and the team gets a message the moment it arrives."],
      ["Custom REST and GraphQL APIs", "Connections between the site, the CMS and external services where no ready-made plugin exists."],
      ["Error handling, logs and retries", "Authentication checked, failed calls logged and retried, and someone notified when a provider stops answering."],
    ],
    problemsH2: "Website problems solved by CMS and API integration",
    columns: ["Problem", "Solution"],
    rows: [
      ["Leads from the website are copied by hand", "The form writes straight into your CRM through its API"],
      ["Payments don’t match orders or clients", "Stripe or PayPal linked to the order in the CMS and the CRM"],
      ["The same content is updated in several places", "One source in the CMS, everything else updated from it"],
      ["Notifications arrive late or not at all", "WhatsApp, Telegram and email alerts sent the moment a request arrives"],
      ["A developer is needed for every small change", "A CMS where your team edits text, prices and photos itself"],
    ],
    connected: [
      h2("A website connected to CRM, payments and notifications: one flow instead of manual work"),
      p("A website that is not connected to anything leaves the work to people: someone copies a form into the CRM, checks a payment against an order, forwards a message to whoever is on duty. Each step is small, and each one fails now and then."),
      p("Connected, the same chain runs on its own. A client fills in a form, the lead appears in the CRM with the page it came from, the manager gets a WhatsApp message, the payment goes through Stripe and the record is stored in the CMS."),
      p("I build these connections so they stay readable: you can see what each one sends and where, and another developer can maintain them without me."),
      p("Every project runs under a contract with an invoice, and you talk directly to the person who writes the code."),
      h2("How a CMS or API integration project runs"),
      li("Brief: your goals, the systems you already use, and what should happen without manual work."),
      li("Data flow plan: which system sends what, where it is stored, and what happens when one of them is unavailable."),
      li("Build: connections set up with secure authentication and tested on real data."),
      li("Testing: every scenario checked, including errors and repeated submissions."),
      li("Launch and support: the integration goes live, and I stay available when a provider changes its API."),
    ],
    keepRe: /keep working after launch/i,
    keepH2: "Keeping an integration working after launch: retries, alerts and logs",
    costRe: /cost/i,
    faq: [
      ["Which CMS do you work with?", answer("Mostly Sanity, Strapi and WordPress. Other modern CMS can be connected through their APIs.")],
      ["Can you connect several services at once?", answer("Yes. A typical project connects the CMS, the CRM, payments and notifications as one flow.")],
      ["Do you work with existing websites?", answer("Yes. Integrations are added to the current site without rebuilding it.")],
      ["How long does an integration take?", answer("Usually one to three weeks, depending on how many systems are involved and how much data moves between them.")],
      "COST",
      ["Do you provide contracts and invoices?", answer("Yes. I work officially from the EU: every project has a contract, an invoice and a written note of what was connected.")],
    ],
  },
  pl: {
    slug: "integracja-cms-i-api",
    metaTitle: "Integracja CMS i API: CRM, płatności, headless CMS",
    metaDescription:
      "Sanity, Strapi lub WordPress połączone z HubSpot, Pipedrive, Stripe i WhatsApp: formularze trafiają do CRM, płatności do zamówień. Od 2000 zł, stała cena.",
    excerpt:
      "Łączę strony z systemami, które za nimi stoją: headless CMS, w którym zespół sam edytuje treści, formularze tworzące rekordy w CRM, płatności przypisane do właściwego zamówienia i powiadomienia na WhatsApp lub e-mail. Po stronie treści Sanity, Strapi i WordPress, po drugiej stronie HubSpot, Pipedrive, Stripe, PayPal i własne API REST lub GraphQL.",
    featuresTitle: "Integracje CMS, CRM, płatności i API dla strony internetowej",
    features: [
      ["Konfiguracja headless CMS w Sanity, Strapi lub WordPress", "Model treści i panel zbudowane wokół tego, co zespół naprawdę edytuje: podstron, cen, ludzi, realizacji. Redakcja zmienia tekst bez psucia układu."],
      ["Integracja z CRM: HubSpot, Pipedrive lub Monday", "Formularz na stronie tworzy zgłoszenie w CRM razem z podstroną, z której przyszło. Nikt nie przepisuje danych ręcznie."],
      ["Płatności i powiadomienia: Stripe, PayPal, WhatsApp i e-mail", "Płatność jest powiązana z zamówieniem i kartą klienta, a zespół dostaje wiadomość w chwili, gdy wpłynie."],
      ["Własne API REST i GraphQL", "Połączenia między stroną, CMS i zewnętrznymi usługami tam, gdzie nie ma gotowej wtyczki."],
      ["Obsługa błędów, logi i ponowienia", "Sprawdzone uwierzytelnianie, nieudane wywołania zapisane i ponowione, powiadomienie, gdy dostawca przestaje odpowiadać."],
    ],
    problemsH2: "Problemy strony rozwiązywane integracją CMS i API",
    columns: ["Problem", "Rozwiązanie"],
    rows: [
      ["Zgłoszenia ze strony przepisywane ręcznie", "Formularz zapisuje dane prosto do CRM przez jego API"],
      ["Płatności nie zgadzają się z zamówieniami i klientami", "Stripe lub PayPal powiązane z zamówieniem w CMS i CRM"],
      ["Te same treści aktualizowane w kilku miejscach", "Jedno źródło w CMS, reszta aktualizuje się z niego"],
      ["Powiadomienia przychodzą z opóźnieniem albo wcale", "Alerty na WhatsApp, Telegram i e-mail w chwili zgłoszenia"],
      ["Każda drobna zmiana wymaga programisty", "CMS, w którym zespół sam zmienia teksty, ceny i zdjęcia"],
    ],
    connected: [
      h2("Strona połączona z CRM, płatnościami i powiadomieniami: jeden przepływ zamiast ręcznej pracy"),
      p("Strona, która nie jest z niczym połączona, zostawia pracę ludziom: ktoś przepisuje formularz do CRM, sprawdza płatność z zamówieniem, przekazuje wiadomość osobie na dyżurze. Każdy krok jest drobny i każdy od czasu do czasu zawodzi."),
      p("Po połączeniu ten sam łańcuch działa sam. Klient wypełnia formularz, zgłoszenie pojawia się w CRM z podstroną, z której przyszło, opiekun dostaje wiadomość na WhatsApp, płatność przechodzi przez Stripe, a rekord zapisuje się w CMS."),
      p("Buduję te połączenia tak, żeby dało się je odczytać: widać, co każde z nich wysyła i dokąd, a inny programista może je utrzymywać beze mnie."),
      p("Każdy projekt prowadzę na umowę i fakturę, a rozmawiasz bezpośrednio z osobą, która pisze kod."),
      h2("Jak przebiega projekt integracji CMS lub API"),
      li("Brief: cele, systemy, których już używacie, i to, co ma się dziać bez ręcznej pracy."),
      li("Plan przepływu danych: który system co wysyła, gdzie to jest zapisywane i co się dzieje, gdy któryś jest niedostępny."),
      li("Wdrożenie: połączenia z bezpiecznym uwierzytelnianiem, przetestowane na prawdziwych danych."),
      li("Testy: każdy scenariusz sprawdzony, także błędy i powtórzone zgłoszenia."),
      li("Start i wsparcie: integracja działa na produkcji, a ja pozostaję dostępny, gdy dostawca zmieni swoje API."),
    ],
    keepRe: /przestają działać/i,
    keepH2: "Utrzymanie integracji po wdrożeniu: ponowienia, alerty i logi",
    costRe: /kosztuje/i,
    faq: [
      ["Z jakimi CMS pracujesz?", answer("Najczęściej z Sanity, Strapi i WordPress. Inne nowoczesne CMS łączę przez ich API.")],
      ["Czy można połączyć kilka usług naraz?", answer("Tak. Typowy projekt łączy CMS, CRM, płatności i powiadomienia w jeden przepływ.")],
      ["Czy można dodać integrację do istniejącej strony?", answer("Tak. Integracje dodaję do obecnej strony bez jej przebudowy.")],
      ["Ile trwa integracja?", answer("Zwykle od jednego do trzech tygodni, w zależności od liczby systemów i ilości przesyłanych danych.")],
      "COST",
      ["Czy wystawiasz faktury i pracujesz na umowę?", answer("Tak. Działam oficjalnie w UE: każdy projekt ma umowę, fakturę i pisemny opis tego, co zostało połączone.")],
    ],
  },
  ru: {
    slug: "integraciya-cms-i-api",
    metaTitle: "Интеграция CMS и API: CRM, оплата, headless CMS",
    metaDescription:
      "Sanity, Strapi или WordPress в связке с HubSpot, Pipedrive, Stripe и WhatsApp: заявки сразу в CRM, оплаты — в заказах. От 500 €, фиксированная цена.",
    excerpt:
      "Подключаю сайт к системам, которые за ним стоят: headless CMS, в которой команда сама правит тексты, формы, создающие записи в CRM, оплату, привязанную к нужному заказу, и уведомления в WhatsApp, Telegram или на почту. Со стороны контента — Sanity, Strapi и WordPress, с другой стороны — HubSpot, Pipedrive, Stripe, PayPal и собственные REST или GraphQL API.",
    featuresTitle: "Интеграция CMS, CRM, оплаты и API для сайта",
    features: [
      ["Настройка headless CMS на Sanity, Strapi или WordPress", "Модель контента и админка под то, что команда правит на самом деле: страницы, цены, сотрудники, кейсы. Тексты меняются без поломки вёрстки."],
      ["Интеграция с CRM: HubSpot, Pipedrive или Monday", "Форма на сайте создаёт заявку в CRM вместе со страницей, с которой она пришла. Никто не переносит данные руками."],
      ["Оплата и уведомления: Stripe, PayPal, WhatsApp, Telegram и почта", "Платёж привязан к заказу и карточке клиента, а команда получает сообщение в момент оплаты."],
      ["Собственные REST и GraphQL API", "Связи между сайтом, CMS и внешними сервисами там, где готового плагина нет."],
      ["Обработка ошибок, логи и повторные попытки", "Проверенная авторизация, неудачные запросы записываются и повторяются, а когда сервис перестаёт отвечать, приходит уведомление."],
    ],
    problemsH2: "Проблемы сайта, которые решает интеграция CMS и API",
    columns: ["Проблема", "Решение"],
    rows: [
      ["Заявки с сайта переносят в CRM вручную", "Форма пишет данные прямо в CRM через её API"],
      ["Оплаты не совпадают с заказами и клиентами", "Stripe или PayPal привязаны к заказу в CMS и CRM"],
      ["Одни и те же данные правят в нескольких местах", "Один источник в CMS, остальное обновляется из него"],
      ["Уведомления приходят с опозданием или не приходят", "WhatsApp, Telegram и почта в момент заявки"],
      ["Каждая мелкая правка требует разработчика", "CMS, в которой команда сама меняет тексты, цены и фото"],
    ],
    connected: [
      h2("Сайт, связанный с CRM, оплатой и уведомлениями: один процесс вместо ручной работы"),
      p("Сайт, который ни с чем не связан, оставляет работу людям: кто-то переносит заявку в CRM, сверяет оплату с заказом, пересылает сообщение дежурному менеджеру. Каждый шаг мелкий, и каждый время от времени срывается."),
      p("Со связями та же цепочка работает сама. Клиент заполняет форму, заявка появляется в CRM со страницей, с которой пришла, менеджер получает сообщение в WhatsApp, оплата проходит через Stripe, а запись сохраняется в CMS."),
      p("Я строю эти связи так, чтобы их можно было прочитать: видно, что каждая отправляет и куда, а другой разработчик может поддерживать их без меня."),
      p("Каждый проект идёт по договору со счётом, а общаетесь вы напрямую с тем, кто пишет код."),
      h2("Как проходит проект интеграции CMS или API"),
      li("Бриф: ваши цели, системы, которыми вы уже пользуетесь, и что должно происходить без ручной работы."),
      li("План потоков данных: какая система что отправляет, где это хранится и что происходит, если одна из них недоступна."),
      li("Разработка: связи с защищённой авторизацией, проверенные на реальных данных."),
      li("Тестирование: каждый сценарий, включая ошибки и повторные отправки."),
      li("Запуск и поддержка: интеграция работает на сайте, а я остаюсь на связи, когда сервис меняет своё API."),
    ],
    keepRe: /ломаются/i,
    keepH2: "Поддержка интеграции после запуска: повторные попытки, оповещения и логи",
    costRe: /стоит/i,
    faq: [
      ["Какие CMS вы интегрируете?", answer("Чаще всего Sanity, Strapi и WordPress. Другие современные CMS подключаю через их API.")],
      ["Можно ли подключить несколько сервисов сразу?", answer("Да. Обычный проект связывает CMS, CRM, оплату и уведомления в один процесс.")],
      ["Настраиваете ли вы интеграции для существующих сайтов?", answer("Да. Интеграции добавляются к текущему сайту без его переделки.")],
      ["Сколько длится интеграция?", answer("Обычно от одной до трёх недель, в зависимости от числа систем и объёма данных, которые между ними передаются.")],
      ["Сколько стоит интеграция?", answer(
        "Одна интеграция, например форма в CRM, уведомления или одно внешнее API, стоит от 500 €. Платежи или двусторонняя синхронизация между сайтом, заказами и CRM — от 1000 €. Перевод существующего сайта на headless CMS с моделью контента, админкой и переносом материалов — от 1500 €.",
        "Итоговая сумма зависит от числа систем и объёма данных. Фиксированную цену вы получаете письменно до начала работы.",
      )],
      ["Работаете ли вы официально?", answer("Да. Я работаю официально в ЕС: у каждого проекта есть договор, счёт и письменное описание того, что подключено.")],
    ],
  },
};

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const text = (b) => (b.children || []).map((c) => c.text || "").join("");

(async () => {
  const tx = client.transaction();
  let n = 0;
  for (const [lang, P] of Object.entries(PAGES)) {
    const doc = await client.fetch(
      `*[_type == "singlepage" && language == $lang && slug[$lang].current == $slug && !(_id in path("drafts.**"))][0]`,
      { lang, slug: P.slug },
    );
    const id = `${lang}/${P.slug}`;
    if (!doc) {
      console.log(`! not found: ${id}`);
      continue;
    }
    if (await client.fetch(`*[_id == $id][0]{_id}`, { id: `drafts.${doc._id}` })) {
      console.log(`! ${id}: a draft exists — publish or discard it in Studio, then run again`);
      continue;
    }
    const blocks = JSON.parse(JSON.stringify(doc.contentBlocks || []));
    const problems = [];

    const feat = blocks.find((b) => b._type === "serviceFeaturesBlock");
    if (feat && (feat.features || []).length === P.features.length) {
      feat.title = P.featuresTitle;
      feat.features.forEach((f, i) => {
        f.title = P.features[i][0];
        f.description = P.features[i][1];
      });
    } else problems.push("feature cards: expected " + P.features.length);

    const texts = blocks.filter((b) => b._type === "textContent");
    if (texts.length !== 3) problems.push(`expected 3 text blocks, found ${texts.length}`);
    else {
      texts[0].content = [h2(P.problemsH2)];
      texts[1].content = P.connected;
      const keep = texts[2].content.find((b) => b.style === "h2" && P.keepRe.test(text(b)));
      if (keep) keep.children = [span(P.keepH2)];
      else problems.push("heading of the 'keeping it working' chapter not found");
    }

    const table = blocks.find((b) => b._type === "tableBlock");
    if (table) {
      table.columns = P.columns;
      table.rows = P.rows.map((cells) => ({ _key: key(), _type: "tableRow", cells }));
    } else problems.push("problem table not found");

    const faqBlock = blocks.find((b) => b._type === "faqBlock");
    if (faqBlock && faqBlock.faq && faqBlock.faq.items) {
      const cost = faqBlock.faq.items.find((it) => P.costRe.test(it.question || ""));
      if (P.faq.includes("COST") && !cost) problems.push("cost question not found");
      faqBlock.faq.items = P.faq.map((q) =>
        q === "COST" ? cost : { _key: key(), question: q[0], answer: q[1] },
      );
    } else problems.push("FAQ not found");

    if (problems.length) {
      console.log(`! ${id}: ${problems.join("; ")} — nothing written for this page`);
      continue;
    }
    console.log(`→ ${id}\n    ${P.metaTitle}\n    ${P.featuresTitle}\n    ${P.problemsH2}\n    ${text(P.connected[0])}\n    ${text(P.connected[5])}\n    ${P.keepH2}\n    FAQ: ${P.faq.length} questions`);
    tx.patch(doc._id, (p) =>
      p.set({ excerpt: P.excerpt, "seo.metaTitle": P.metaTitle, "seo.metaDescription": P.metaDescription, contentBlocks: blocks }),
    );
    n++;
  }
  console.log(`\n${n} pages to write.`);
  if (!n) return;
  if (!APPLY) return console.log("Dry run. Run with --apply to write.");
  await tx.commit();
  console.log("Written.");
})().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
