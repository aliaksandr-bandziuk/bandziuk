// Shared by next.config.mjs (redirects) and src/app/sitemap-old.xml/route.ts,
// which lists these sources so Google recrawls them and sees the redirect.
// One list, so a page moved here is automatically offered for recrawl.

// ─── Manual one-off redirect overrides ────────────────────────────────────────
// Add entries here when a page moves between parents (old-parent → new-parent),
// because Option B can only see the CURRENT parent and cannot derive the old path.
// Format: { source: '/old-path', destination: '/new-path', permanent: true }
// Locale-prefixed: { source: '/ru/old-slug', destination: '/ru/new-parent/old-slug', permanent: true }
// Static entries take precedence over dynamic ones (first-match wins in Next.js).
// ──────────────────────────────────────────────────────────────────────────────
export const STATIC_REDIRECTS = [

  // Слияние статей «фрилансер или агентство» (03.12.2026). Июльская статья
  // /blog/freelancer-vs-agency-web-development собрала за три месяца 730 показов,
  // в том числе по «should i use a freelancer or an agency for my website?»;
  // ноябрьская, написанная под этот запрос, — 11, Google так и показывал старую.
  // Разделы, которых не было в старой (B2B-редизайн, договор, FAQ, а в PL и RU
  // свои), перенесены в неё скриптом scripts/merge-freelancer-articles.cjs.
  // После выката удалить документы новой статьи: тот же скрипт с --delete-merged.
  { source: '/blog/freelancer-or-agency-for-your-website', destination: '/blog/freelancer-vs-agency-web-development', permanent: true },
  { source: '/pl/blog/freelancer-czy-agencja-strona-internetowa', destination: '/pl/blog/freelancer-czy-agencja', permanent: true },
  { source: '/ru/blog/frilanser-ili-studiya-dlya-saita', destination: '/ru/blog/frilanser-ili-agentstvo', permanent: true },

  // Сведение кипрского куста (24.11.2026). /web-design-cyprus и
  // /web-development-cyprus боролись за одни и те же запросы: за 28 дней по
  // Кипру основная страница собрала 1771 показ на позиции 29,3, а страница
  // дизайна — 330 показов на 56,2, и за восемнадцать дней с момента создания
  // не выросла. Её материал — утверждение дизайна, вёрстка под три языка,
  // фотосъёмка — перенесён в основную страницу отдельными разделами. Ссылок
  // внутри сайта на неё не было, языковых версий тоже (только en).
  //
  // После выката редиректа документ /web-design-cyprus нужно удалить в Sanity,
  // иначе он останется в карте сайта и Google будет ходить на редирект.
  { source: '/web-design-cyprus', destination: '/web-development-cyprus', permanent: true },

  // Dead URLs found in the Search Console «Not found (404)» drilldown, 29.10.2026.
  // Both were crawled this month, so a 301 passes their signals on instead of
  // letting Google keep a 404 in the report.
  { source: '/ru/politika-privatnosti', destination: '/ru/politika-konfidencialnosti', permanent: true },
  { source: '/ru/website-development-for-beauty-professionals', destination: '/ru/sozdanie-saitov-dlya-byuti-uslug', permanent: true },

  // Polish SEO pages renamed to the owner's form «pozycjonowanie strony X» (27.10.2026,
  // scripts/rename-pl-seo-slugs.cjs). The old slugs were live for 1–6 days.
  { source: '/pl/pozycjonowanie-biura-podrozy', destination: '/pl/pozycjonowanie-strony-biura-podrozy', permanent: true },
  { source: '/pl/pozycjonowanie-domu-opieki', destination: '/pl/pozycjonowanie-strony-domu-opieki', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-bram-garazowych', destination: '/pl/pozycjonowanie-strony-firmy-bram-garazowych', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-budujacej-domy', destination: '/pl/pozycjonowanie-strony-firmy-budujacej-domy', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-ddd', destination: '/pl/pozycjonowanie-strony-firmy-ddd', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-montazu-podlog', destination: '/pl/pozycjonowanie-strony-firmy-montazu-podlog', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-odbiorow-mieszkan', destination: '/pl/pozycjonowanie-strony-firmy-odbiorow-mieszkan', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-osuszania-po-zalaniu', destination: '/pl/pozycjonowanie-strony-firmy-osuszania-po-zalaniu', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-prania-dywanow', destination: '/pl/pozycjonowanie-strony-firmy-prania-dywanow', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-przeprowadzkowej', destination: '/pl/pozycjonowanie-strony-firmy-przeprowadzkowej', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-wycinki-drzew', destination: '/pl/pozycjonowanie-strony-firmy-wycinki-drzew', permanent: true },
  { source: '/pl/pozycjonowanie-firmy-wywozu-gruzu', destination: '/pl/pozycjonowanie-strony-firmy-wywozu-gruzu', permanent: true },
  { source: '/pl/pozycjonowanie-gabinetu-dermatologicznego', destination: '/pl/pozycjonowanie-strony-gabinetu-dermatologicznego', permanent: true },
  { source: '/pl/pozycjonowanie-gabinetu-fizjoterapii', destination: '/pl/pozycjonowanie-strony-gabinetu-fizjoterapii', permanent: true },
  { source: '/pl/pozycjonowanie-gabinetu-ortodontycznego', destination: '/pl/pozycjonowanie-strony-gabinetu-ortodontycznego', permanent: true },
  { source: '/pl/pozycjonowanie-kliniki-medycyny-estetycznej', destination: '/pl/pozycjonowanie-strony-kliniki-medycyny-estetycznej', permanent: true },
  { source: '/pl/pozycjonowanie-kwiaciarni', destination: '/pl/pozycjonowanie-strony-kwiaciarni', permanent: true },
  { source: '/pl/pozycjonowanie-projektanta-wnetrz', destination: '/pl/pozycjonowanie-strony-projektanta-wnetrz', permanent: true },
  { source: '/pl/pozycjonowanie-restauracji', destination: '/pl/pozycjonowanie-strony-restauracji', permanent: true },
  { source: '/pl/pozycjonowanie-salonu-optycznego', destination: '/pl/pozycjonowanie-strony-salonu-optycznego', permanent: true },
  { source: '/pl/pozycjonowanie-salonu-samochodowego', destination: '/pl/pozycjonowanie-strony-salonu-samochodowego', permanent: true },
  { source: '/pl/pozycjonowanie-serwisu-agd', destination: '/pl/pozycjonowanie-strony-serwisu-agd', permanent: true },
  { source: '/pl/pozycjonowanie-silowni', destination: '/pl/pozycjonowanie-strony-silowni', permanent: true },
  { source: '/pl/pozycjonowanie-winnicy', destination: '/pl/pozycjonowanie-strony-winnicy', permanent: true },
  { source: '/pl/pozycjonowanie-wypozyczalni-samochodow', destination: '/pl/pozycjonowanie-strony-wypozyczalni-samochodow', permanent: true },
  // Orphan blog URL — no blog document exists with this slug; the correct page is under /portfolio/.
  // Google had it indexed at position ~95 from a previous crawl; redirect closes the loop.
  { source: '/blog/build-and-optimize-a-multilingual-real-estate-platform',    destination: '/portfolio/build-and-optimize-a-multilingual-real-estate-platform',    permanent: true },
  // The PL and RU cases have their own translated slugs — the portfolio slug is
  // NOT the English one with a locale prefix. Both of these pointed at
  // /<lang>/portfolio/build-and-optimize-… which is a 404 page (200 + noindex),
  // so an indexed URL led nowhere. Found in the Search Console export of
  // 2026-09-24; fixed 2026-09-26. When adding a locale-prefixed redirect, read
  // the slug for that language out of Sanity instead of reusing the EN one.
  { source: '/pl/blog/build-and-optimize-a-multilingual-real-estate-platform', destination: '/pl/portfolio/rozwoj-wielojezycznej-platformy-nieruchomosci-premium', permanent: true },
  { source: '/ru/blog/build-and-optimize-a-multilingual-real-estate-platform', destination: '/ru/portfolio/razrabotka-saita-dlya-agentstva-elitnoi-nedvizhimosti-na-kipre', permanent: true },

  // Merged into the core Website Development service page (2026-08-03 hub/orphan cleanup):
  // no niche, no location, no differentiating angle from the core service — direct duplicate.
  // Unique "strategic process" framing was folded into the destination page before this redirect.
  { source: '/business-website-development',                    destination: '/services/website-development',                  permanent: true },
  { source: '/pl/tworzenie-stron-internetowych-dla-firm',        destination: '/pl/oferty/tworzenie-stron-internetowych',       permanent: true },
  { source: '/ru/razrabotka-saita-dlya-biznesa',                 destination: '/ru/uslugi/razrabotka-saitov',                   permanent: true },

  // PL geo pages ended up indexed under two URL families at once —
  // /pl/lokalizacje/<country> and /pl/oferty/lokalizacje/<country> — because the
  // [...slug] route resolved a page by its last segment alone. The real chain is
  // oferty/lokalizacje (the hub /pl/lokalizacje already redirects there). Both
  // variants carry impressions in Search Console, so the flat family gets a 301
  // rather than the 404 the new path check would otherwise return.
  { source: '/pl/lokalizacje/:slug',                             destination: '/pl/oferty/lokalizacje/:slug',                   permanent: true },

  // ── Устаревшие адреса из отчёта «Excluded by noindex» (GSC, 07.09.2026) ──
  // Все восемь отдавали 404 со встроенным noindex фреймворка, из-за чего Google
  // числил их как исключённые тегом. У каждого есть живой аналог, поэтому 301,
  // а не 404: адрес уже известен Google и может нести хоть какой-то сигнал.

  // Русские слаги без языкового префикса — следы структуры до локалей.
  { source: '/kontakty',                                        destination: '/ru/kontakty',                                   permanent: true },
  { source: '/uslugi',                                          destination: '/ru/uslugi',                                     permanent: true },
  { source: '/sozdanie-saita-dlya-advokata',                    destination: '/ru/sozdanie-saita-dlya-advokata',               permanent: true },

  // Опечатка и старые английские адреса.
  { source: '/blogs',                                           destination: '/blog',                                          permanent: true },
  { source: '/contact',                                         destination: '/contacts',                                      permanent: true },
  { source: '/web-development',                                 destination: '/services/website-development',                  permanent: true },
  { source: '/seo-management',                                  destination: '/services/seo-optimization-and-strategy',        permanent: true },
  { source: '/custom-business-solutions',                       destination: '/services',                                      permanent: true },

  // Английский слаг под русским префиксом: русская версия статьи существует.
  { source: '/ru/blog/real-estate-website-cyprus-case-study',   destination: '/ru/blog/sait-agentstva-nedvizhimosti-kipr-keis', permanent: true },

  // Слаг статьи про lastmod сменён в день публикации: прежний адрес повторял
  // газетную рамку заголовка. Редирект на случай, если Google успел его увидеть.
  { source: '/blog/google-stopped-reading-sitemap-lastmod',         destination: '/blog/sitemap-lastmod',            permanent: true },
  { source: '/pl/blog/google-przestal-czytac-mape-witryny-lastmod', destination: '/pl/blog/lastmod-w-mapie-witryny', permanent: true },
  { source: '/ru/blog/google-perestal-chitat-kartu-saita-lastmod',  destination: '/ru/blog/lastmod-v-karte-saita',   permanent: true },

  // Multilingual development moved from the site root into the services tree
  // (2026-09-13). It was a root-level orphan with pageType "page", one inbound
  // link, no breadcrumbs, absent from the hub's ItemList schema and served a
  // plain WebPage instead of Service — which is why the strongest service page
  // on the site, price and client results included, had zero impressions.
  { source: '/multilingual-website-development',   destination: '/services/multilingual-website-development',      permanent: true },
  { source: '/pl/tworzenie-stron-wielojezycznych', destination: '/pl/oferty/tworzenie-stron-wielojezycznych',      permanent: true },
  { source: '/ru/razrabotka-multiyazychnogo-saita', destination: '/ru/uslugi/razrabotka-multiyazychnogo-saita',    permanent: true },

  // A Polish slug under the English prefix. Nothing emits it — not the sitemap,
  // not a document, not an hreflang tag — but Google crawled it on 8 September
  // and got the 404 page (200 + noindex). Point it at the English translation
  // of the same post, in the language its own prefix promises.
  { source: '/blog/jak-zautomatyzowalem-tworzenie-stron-w-cms', destination: '/blog/how-i-automated-website-page-production', permanent: true },

  // English has no prefix (localePrefix: "as-needed"), so /en/... is never a
  // real address — but next-intl answers the redundant prefix with a TEMPORARY
  // 307, which tells Google the move is provisional: it keeps /en/... in the
  // index and consolidates nothing. Twelve such URLs sat in "Page with
  // redirect" in the export of 2026-09-24. A redirect declared here runs
  // before the proxy, so these answer 308 instead. The wildcard sources are
  // skipped by /sitemap-old.xml, which only lists literal paths.
  { source: '/en',         destination: '/',       permanent: true },
  { source: '/en/:path*',  destination: '/:path*', permanent: true },
];
