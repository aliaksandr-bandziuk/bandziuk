// scripts/apply-moveandinvest-screens.cjs
//
// Replaces the screenshots and the cover of the moveandinvest portfolio case
// (EN, PL, RU) with the ones taken from the live site after its December 2026
// redesign. The old 11 screenshots showed the first design; their assets stay
// in Sanity, only the references in the case change.
//
// Sources:
//   drafts/moveandinvest-screens-2026-12/01-…18-….jpg gallery, in this order
//   drafts/moveandinvest-screens-2026-12/cover-moveandinvest.png   cover (transparent device mockup),
//                                                          built by build-cover-from-psd.py
//
//   node scripts/apply-moveandinvest-screens.cjs          → dry run: files and captions
//   node scripts/apply-moveandinvest-screens.cjs --apply  → uploads the images and writes
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@sanity/client");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local"), quiet: true });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-08-04",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});
const APPLY = process.argv.includes("--apply");
const DIR = path.resolve(__dirname, "../drafts/moveandinvest-screens-2026-12");
const COVER = path.resolve(__dirname, "../drafts/moveandinvest-screens-2026-12/cover-moveandinvest.png");
const EN_SLUG = "residency-by-investment-guide-with-sourced-figures";
const key = () => crypto.randomBytes(6).toString("hex");

// [file, { lang: [title, caption, alt] }]
const SHOTS = [
  ["01-home-departure-board.jpg", {
    en: ["Home page built like a departure board", "The reader picks a life situation, and the board shows the destinations where it works, each marked as checked against the law.", "Home page of the relocation guide with situation buttons and a departure board of checked destinations"],
    pl: ["Strona główna zbudowana jak tablica odlotów", "Czytelnik wybiera sytuację życiową, a tablica pokazuje kierunki, w których ona działa, każdy oznaczony jako sprawdzony w przepisach.", "Strona główna serwisu o relokacji z przyciskami sytuacji i tablicą odlotów ze sprawdzonymi kierunkami"],
    ru: ["Главная страница в виде табло вылетов", "Читатель выбирает жизненную ситуацию, а табло показывает направления, где она решается, и каждое помечено как сверенное с законом.", "Главная справочника по переезду с кнопками ситуаций и табло вылетов с проверенными направлениями"],
  }],
  ["02-interactive-country-map.jpg", {
    en: ["Interactive map of countries", "The reader sets his citizenship and situation, and the map shows where he can go, with a card for each country and a link to its page.", "Interactive world map of relocation destinations filtered by citizenship and situation, with a card for Portugal"],
    pl: ["Interaktywna mapa krajów", "Czytelnik ustawia obywatelstwo i sytuację, a mapa pokazuje, dokąd może wyjechać, z kartą każdego kraju i linkiem do jego strony.", "Interaktywna mapa świata z kierunkami relokacji filtrowanymi według obywatelstwa i sytuacji, z kartą Portugalii"],
    ru: ["Интерактивная карта стран", "Читатель указывает гражданство и ситуацию, а карта показывает, куда он может переехать, с карточкой каждой страны и ссылкой на её страницу.", "Интерактивная карта мира с направлениями переезда по гражданству и ситуации и карточкой Португалии"],
  }],
  ["03-route-quiz-step.jpg", {
    en: ["Route quiz on the home page", "Four short steps: the situation, who is moving, what matters and when. Answers that do not change the match still go into the enquiry.", "Route quiz step asking when the reader plans to move, over a collage of destination photos"],
    pl: ["Quiz doboru ścieżki na stronie głównej", "Cztery krótkie kroki: sytuacja, kto się przeprowadza, co jest ważne i kiedy. Odpowiedzi, które nie zmieniają dopasowania, i tak trafiają do zapytania.", "Krok quizu doboru ścieżki z pytaniem o termin przeprowadzki na tle kolażu zdjęć kierunków"],
    ru: ["Квиз подбора маршрута на главной", "Четыре коротких шага: ситуация, кто переезжает, что важно и когда. Ответы, которые не меняют подбор, всё равно попадают в заявку.", "Шаг квиза подбора маршрута с вопросом о сроках переезда на фоне коллажа фото направлений"],
  }],
  ["04-route-quiz-result.jpg", {
    en: ["Route quiz result", "The best matching countries, each checked against the law, and a button that sends the enquiry with the reader's answers already filled in.", "Route quiz result with Portugal, Greece and Malta as best matches and a button to discuss them"],
    pl: ["Wynik quizu doboru ścieżki", "Najlepiej dopasowane kraje, każdy sprawdzony w przepisach, i przycisk, który wysyła zapytanie z już wypełnionymi odpowiedziami czytelnika.", "Wynik quizu z Portugalią, Grecją i Maltą jako najlepszymi dopasowaniami i przyciskiem do rozmowy"],
    ru: ["Результат квиза подбора маршрута", "Лучше всего подходящие страны, каждая сверена с законом, и кнопка, которая отправляет заявку с уже заполненными ответами читателя.", "Результат квиза: Португалия, Греция и Мальта как лучшие варианты и кнопка, чтобы их обсудить"],
  }],
  ["05-country-hub-programme-table.jpg", {
    en: ["Country hub with a programme table", "Each route in one row: the main condition, state fees, timing, taxes and the law it rests on, with numbered sources under the table.", "Programme table on the Greece page with the condition, fees, timing, taxes and law for each route"],
    pl: ["Hub kraju z tabelą programów", "Każda ścieżka w jednym wierszu: główny warunek, opłaty państwowe, terminy, podatki i przepis, na którym się opiera, z numerowanymi źródłami pod tabelą.", "Tabela programów na stronie Grecji z warunkiem, opłatami, terminami, podatkami i przepisem dla każdej ścieżki"],
    ru: ["Хаб страны с таблицей программ", "Каждый маршрут в одной строке: главное условие, госпошлины, сроки, налоги и норма закона, а под таблицей пронумерованные источники.", "Таблица программ на странице Греции с условием, пошлинами, сроками, налогами и законом для каждого маршрута"],
  }],
  ["06-golden-visa-budget-chart.jpg", {
    en: ["Golden visa budget chart on the home page", "Each bar is the full cost of entry with every fee included; the reader moves the budget and sees which countries are within reach.", "Bar chart comparing the full cost of entry in each country with a €500,000 budget"],
    pl: ["Wykres budżetu złotej wizy na stronie głównej", "Każdy pasek to pełny koszt wejścia ze wszystkimi opłatami; czytelnik przesuwa budżet i widzi, które kraje są w zasięgu.", "Wykres słupkowy porównujący pełny koszt wejścia w każdym kraju z budżetem 500 000 euro"],
    ru: ["График бюджета на золотую визу на главной", "Каждая полоса — полная стоимость входа со всеми сборами; читатель двигает бюджет и видит, какие страны ему доступны.", "Столбчатый график полной стоимости входа в каждой стране на фоне бюджета 500 000 евро"],
  }],
  ["07-entry-cost-calculator.jpg", {
    en: ["Entry cost calculator", "The reader enters a budget and sees which programmes it really covers once taxes and fees are added to the advertised threshold.", "Entry cost calculator comparing a €500,000 budget with the real cost of each programme"],
    pl: ["Kalkulator kosztu wejścia", "Czytelnik wpisuje budżet i widzi, które programy naprawdę pokrywa, gdy do reklamowanego progu dodać podatki i opłaty.", "Kalkulator kosztu wejścia porównujący budżet 500 000 euro z prawdziwym kosztem każdego programu"],
    ru: ["Калькулятор стоимости входа", "Читатель вводит бюджет и видит, какие программы он реально покрывает, когда к рекламному порогу добавлены налоги и сборы.", "Калькулятор стоимости входа: бюджет 500 000 евро против реальной стоимости каждой программы"],
  }],
  ["08-naturalisation-clock.jpg", {
    en: ["Naturalisation clock", "The reader enters the date of the first permit and gets the earliest date to apply for citizenship in each country, with the rule behind it.", "Naturalisation clock showing the earliest citizenship application dates for Argentina and Malta"],
    pl: ["Zegar naturalizacji", "Czytelnik wpisuje datę pierwszego zezwolenia i dostaje najwcześniejszą datę wniosku o obywatelstwo w każdym kraju wraz z przepisem.", "Zegar naturalizacji z najwcześniejszymi datami wniosku o obywatelstwo w Argentynie i na Malcie"],
    ru: ["Часы натурализации", "Читатель вводит дату первого ВНЖ и получает самую раннюю дату подачи на гражданство в каждой стране вместе с нормой, на которой она основана.", "Часы натурализации с самыми ранними датами подачи на гражданство в Аргентине и на Мальте"],
  }],
  ["09-property-transfer-tax-calculator.jpg", {
    en: ["Property transfer tax calculator", "The tax on buying a home in Portugal, Greece, Malta and Dubai, line by line, with the provision and the date it was read.", "Property transfer tax calculator for Portugal showing the total tax on a €400,000 purchase"],
    pl: ["Kalkulator podatku od zakupu nieruchomości", "Podatek przy zakupie mieszkania w Portugalii, Grecji, na Malcie i w Dubaju, pozycja po pozycji, z przepisem i datą jego przeczytania.", "Kalkulator podatku od zakupu nieruchomości w Portugalii z sumą podatku od zakupu za 400 000 euro"],
    ru: ["Калькулятор налога на покупку недвижимости", "Налог при покупке жилья в Португалии, Греции, на Мальте и в Дубае построчно, с нормой закона и датой её прочтения.", "Калькулятор налога на покупку недвижимости в Португалии с итоговым налогом при покупке за 400 000 евро"],
  }],
  ["10-polish-sole-trader-tax-calculator.jpg", {
    en: ["Polish sole trader tax calculator", "Compares the three forms of taxation for a Polish sole trader with the health contribution included and shows which one is cheapest.", "Polish sole trader calculator comparing the tax scale, flat tax and ryczałt for a given revenue"],
    pl: ["Kalkulator podatków JDG", "Porównuje trzy formy opodatkowania jednoosobowej działalności razem ze składką zdrowotną i pokazuje, która jest najtańsza.", "Kalkulator JDG porównujący skalę podatkową, podatek liniowy i ryczałt dla podanego przychodu"],
    ru: ["Калькулятор налогов для ИП в Польше", "Сравнивает три формы налогообложения польского ИП вместе с медицинским взносом и показывает, какая дешевле.", "Калькулятор польского ИП: шкала, линейный налог и ryczałt для заданного дохода"],
  }],
  ["11-retirement-visa-pension-check.jpg", {
    en: ["Retirement visa comparison with a pension check", "The reader picks a monthly pension and sees in which of 12 countries it meets the income threshold.", "Retirement visa comparison with a monthly pension selector and the countries where it qualifies"],
    pl: ["Porównanie wiz emerytalnych ze sprawdzeniem emerytury", "Czytelnik wybiera miesięczną emeryturę i widzi, w których z 12 krajów spełnia ona próg dochodowy.", "Porównanie wiz emerytalnych z wyborem miesięcznej emerytury i krajami, w których ona wystarcza"],
    ru: ["Сравнение пенсионных виз с проверкой пенсии", "Читатель выбирает размер пенсии и видит, в каких из 12 стран она проходит по порогу дохода.", "Сравнение пенсионных виз с выбором размера пенсии и странами, где её достаточно"],
  }],
  ["12-adaptive-enquiry-form.jpg", {
    en: ["Enquiry form that adapts to the reader", "A full form or a single sentence: country, who is moving, when and the budget, so the enquiry arrives with everything needed to answer it.", "Enquiry form with a full form and one sentence mode and choices for country, who is moving, timing and budget"],
    pl: ["Formularz zapytania dopasowany do czytelnika", "Pełny formularz albo jedno zdanie: kraj, kto się przeprowadza, kiedy i budżet, żeby zapytanie przyszło ze wszystkim, co potrzebne do odpowiedzi.", "Formularz zapytania z trybem pełnym i jednym zdaniem oraz wyborem kraju, osób, terminu i budżetu"],
    ru: ["Форма заявки, которая подстраивается под читателя", "Полная форма или одно предложение: страна, кто переезжает, когда и бюджет, чтобы заявка пришла со всем, что нужно для ответа.", "Форма заявки с полным режимом и режимом одного предложения, выбором страны, состава семьи, сроков и бюджета"],
  }],
  ["13-case-review-form.jpg", {
    en: ["Case review form under every tool and guide", "A short form at the end of each calculator and article, so a reader who has just done the maths can ask for help on the spot.", "Case review form with situation buttons, name and contact fields at the end of a calculator page"],
    pl: ["Formularz analizy sprawy pod każdym narzędziem i poradnikiem", "Krótki formularz na końcu każdego kalkulatora i artykułu, żeby czytelnik, który właśnie policzył koszty, mógł od razu poprosić o pomoc.", "Formularz analizy sprawy z przyciskami sytuacji, imieniem i kontaktem na końcu strony kalkulatora"],
    ru: ["Форма разбора ситуации под каждым инструментом и гайдом", "Короткая форма в конце каждого калькулятора и статьи, чтобы читатель, который только что всё посчитал, сразу мог попросить помощи.", "Форма разбора ситуации с кнопками ситуаций, именем и контактом в конце страницы калькулятора"],
  }],
  ["14-sources-page.jpg", {
    en: ["Sources page with verdicts", "Every claim on the site next to the document it rests on, with a verdict and filters by status.", "Sources page with verdict filters and the Portugal section comparing the site's statements with the law"],
    pl: ["Strona źródeł z werdyktami", "Każde twierdzenie z serwisu obok dokumentu, na którym się opiera, z werdyktem i filtrami według statusu.", "Strona źródeł z filtrami werdyktów i sekcją o Portugalii porównującą treść serwisu z przepisami"],
    ru: ["Страница источников с вердиктами", "Каждое утверждение сайта рядом с документом, на котором оно основано, с вердиктом и фильтрами по статусу.", "Страница источников с фильтрами вердиктов и разделом о Португалии, где текст сайта сверен с законом"],
  }],
  ["15-how-a-figure-is-checked.jpg", {
    en: ["How one figure is checked, step by step", "The about page shows the path of a single figure: the source, the date it came into force, the check, the pages it appears on and what changed.", "Step-by-step check of the Greek golden visa threshold from the law to the pages of the site"],
    pl: ["Jak sprawdzana jest jedna liczba, krok po kroku", "Strona o projekcie pokazuje drogę jednej liczby: źródło, datę wejścia w życie, sprawdzenie, podstrony, na których się pojawia, i to, co się zmieniło.", "Sprawdzenie progu greckiej złotej wizy krok po kroku, od przepisu do podstron serwisu"],
    ru: ["Как проверяется одна цифра, шаг за шагом", "Страница о проекте показывает путь одной цифры: источник, дату вступления в силу, проверку, страницы, где она стоит, и что изменилось.", "Пошаговая проверка порога греческой золотой визы от закона до страниц сайта"],
  }],
  ["16-blog-of-guides.jpg", {
    en: ["Blog of guides with search", "About 120 guides grouped by country and by situation, with a search for retirement, citizenship, the residence card and tax.", "Blog page with a guide search and residency guides grouped by country"],
    pl: ["Blog z poradnikami i wyszukiwarką", "Około 120 poradników pogrupowanych według krajów i sytuacji, z wyszukiwarką tematów takich jak emerytura, obywatelstwo, karta pobytu i podatki.", "Strona bloga z wyszukiwarką poradników i poradnikami o rezydencji pogrupowanymi według krajów"],
    ru: ["Блог с гайдами и поиском", "Около 120 гайдов, сгруппированных по странам и ситуациям, с поиском по темам: пенсия, гражданство, карта резидента и налоги.", "Страница блога с поиском по гайдам и гайдами по ВНЖ, сгруппированными по странам"],
  }],
  ["17-polish-article-cyprus-taxes.jpg", {
    en: ["Polish article on taxes in Cyprus", "Written for Polish readers from Polish demand: rates, residence, non-dom, company tax, social contributions and exit tax, each traced to the law.", "Polish article about taxes in Cyprus for Poles with its legal sources listed under the title"],
    pl: ["Artykuł o podatkach na Cyprze dla Polaków", "Napisany dla polskich czytelników pod polski popyt: stawki, rezydencja, non-dom, podatek spółki, składki i exit tax, każdy temat oparty na przepisach.", "Artykuł o podatkach na Cyprze dla Polaka ze źródłami prawnymi wymienionymi pod tytułem"],
    ru: ["Польская статья о налогах на Кипре", "Написана для польских читателей под польский спрос: ставки, резидентство, non-dom, налог компании, взносы и exit tax, каждая тема с опорой на закон.", "Польская статья о налогах на Кипре для поляков с правовыми источниками под заголовком"],
  }],
  ["18-russian-home-page.jpg", {
    en: ["Russian version of the home page", "Written around relocation, the word Russian-speaking readers search with, rather than translated from English.", "Russian version of the relocation guide home page with the departure board"],
    pl: ["Rosyjska wersja strony głównej", "Napisana wokół słowa „przeprowadzka”, którym szukają czytelnicy rosyjskojęzyczni, a nie przetłumaczona z angielskiego.", "Rosyjska wersja strony głównej serwisu o relokacji z tablicą odlotów"],
    ru: ["Русская версия главной страницы", "Построена вокруг слова «переезд», которым ищут русскоязычные читатели, а не переведена с английского.", "Русская версия главной справочника по переезду с табло вылетов"],
  }],
];
const COVER_ALT = {
  en: "Relocation and residency guide on a monitor, laptop, tablet and phone: home page, sources page and cost calculator",
  pl: "Serwis o relokacji i rezydencji na monitorze, laptopie, tablecie i telefonie: strona główna, strona źródeł i kalkulator kosztów",
  ru: "Справочник по переезду и ВНЖ на мониторе, ноутбуке, планшете и телефоне: главная, страница источников и калькулятор стоимости",
};

const caption = (text) => [{ _type: "block", _key: key(), style: "normal", markDefs: [], children: [{ _type: "span", _key: key(), text, marks: [] }] }];

async function main() {
  for (const [f] of SHOTS) if (!fs.existsSync(path.join(DIR, f))) throw new Error(`Missing ${f}`);
  if (!fs.existsSync(COVER)) throw new Error(`Missing cover ${COVER}`);

  const enId = await client.fetch(`*[_type == "portfolio" && slug.en.current == $s && !(_id in path("drafts.**"))][0]._id`, { s: EN_SLUG });
  const docs = await client.fetch(`*[_type == "translation.metadata" && references($id)][0].translations[].value->{ _id, _rev, language, "n": count(screenshots) }`, { id: enId });
  for (const d of docs) console.log(`${d.language}: ${d._id}, ${d.n} screenshots now → ${SHOTS.length}`);
  for (const [f, t] of SHOTS) {
    console.log(`\n${f} (${(fs.statSync(path.join(DIR, f)).size / 1024).toFixed(0)} KB)`);
    for (const l of ["en", "pl", "ru"]) console.log(`  ${l}: ${t[l][0]} — ${t[l][1]}`);
  }
  console.log(`\ncover: ${path.relative(process.cwd(), COVER)}`);
  if (!APPLY) { console.log("\nDry run: nothing uploaded or written. Apply: --apply"); return; }

  const ids = {};
  for (const [f] of [...SHOTS, ["__cover"]]) {
    const file = f === "__cover" ? COVER : path.join(DIR, f);
    const asset = await client.assets.upload("image", fs.createReadStream(file), { filename: path.basename(file) });
    ids[f] = asset._id;
    console.log(`uploaded ${path.basename(file)} → ${asset._id}`);
  }
  const tx = client.transaction();
  for (const d of docs) {
    const screenshots = SHOTS.map(([f, t]) => ({
      _type: "object",
      _key: key(),
      title: t[d.language][0],
      caption: caption(t[d.language][1]),
      image: { _type: "image", alt: t[d.language][2], asset: { _type: "reference", _ref: ids[f] } },
    }));
    const previewImage = { _type: "image", alt: COVER_ALT[d.language], asset: { _type: "reference", _ref: ids.__cover } };
    tx.patch(d._id, (p) => p.ifRevisionId(d._rev).set({ screenshots, previewImage }));
  }
  await tx.commit({ visibility: "async" });
  console.log("Written.");
}

main().catch((e) => { console.error("Error:", e.message); process.exit(1); });
