// Landing page fixture: SEO for the Polish market (EN), group
// «seo-poland-market». Added on 2026-12-04 as the EN version of
// /ru/uslugi/lokacii/prodvizhenie-na-polskiy-rynok, created with
// create-landing.cjs --add-languages (the RU document already exists).
//
// Why: stage 1 of the plan from the GSC export of 03.12.2026. The RU page had
// no language versions; the owner's rule (03.12.2026) is to make translations
// even when measured demand is low and watch what the page starts ranking
// for. EN head phrases: «seo poland» 250/mo (US), «seo agency warsaw».
// No PL version: a page about entering the Polish market is not for Poles.
//
// Audience: foreign and English-speaking companies working in Poland or
// entering the Polish market. Axis as in RU: Polish search means the Polish
// language, and translation is a condition of being found, not a formality.
// Prices in złoty, as on the RU page: audit 1000 zł, ongoing 3500 zł/month.
// Owner's rules: never mention Russia (the language is fine); every SEO page
// covers AI search (GEO, AEO); no invented numbers.
import { p, h2, li, link, k } from "./pt";

export const seoPolandMarketEn = {
  lang: "en",
  group: "seo-poland-market",
  parentPath: ["services", "locations"],
  slug: "seo-for-polish-market",
  title: "SEO for the Polish market",
  heading: "SEO in Poland: getting customers from Polish search",
  excerpt:
    "I do SEO for the Polish market: a structure for Polish keywords, texts written in Polish, a Google Business Profile, reviews and visibility in AI answers. I work from Warsaw myself. Audit from 1000 zł, ongoing SEO from 3500 zł a month.",
  seo: {
    metaTitle: "SEO in Poland for Foreign Companies | Bandziuk",
    metaDescription:
      "SEO in Poland: Polish keywords and texts, Google Maps, reviews and visibility in ChatGPT and AI Overviews. Audit from 1000 zł, ongoing SEO from 3500 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["I work from Warsaw", "Audit from 1000 zł", "Visible in ChatGPT and AI"],
  heroPhonePoints: ["Polski · English · Русский", "Polish keyword research", "Google Maps and ChatGPT", "Audit from 1000 zł"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Website audit for the Polish market with a work plan", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "One-off SEO tasks for the Polish market", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Ongoing SEO for the Polish market, monthly", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "What the work covers",
      title: "Which tasks does SEO for the Polish market include?",
      answer:
        "SEO for the Polish market covers Polish keyword research, texts written in Polish rather than machine-translated, a Google Business Profile and a page for every service. It also covers reviews answered the way Polish customers expect and visibility in AI answers.",
      items: [
        { _key: k("o"), iconName: "search", title: "Polish keyword research", text: "How people search in Polish, not how the words translate" },
        { _key: k("o"), iconName: "file-text", title: "Texts in Polish", text: "Written, not machine-translated" },
        { _key: k("o"), iconName: "map-pin", title: "Google Business Profile", text: "Categories, photos, questions" },
        { _key: k("o"), iconName: "layers", title: "A page per service", text: "Instead of one list of services" },
        { _key: k("o"), iconName: "message-circle", title: "Reviews and reputation", text: "Where Polish customers leave them and how to reply" },
        { _key: k("o"), iconName: "bot", title: "Visibility in AI answers", text: "So assistants name you when asked" },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: multilingual projects and work for the Polish market",
      subtitle:
        "A renovation and investment company site with a premium look, a multilingual real estate platform with a catalogue and filters, an education agency site that grew from one country to ten, a multilingual student services site and a consultant site built around one area of expertise.",
      picks: [
        "renovation-and-investment-website-with-premium-design",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "seo-case-study-education-agency",
        "full-multilingual-website-development-and-seo-for-student-services",
        "consultant-website-design-retail-analytics",
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        h2("SEO in Poland for foreign companies: an English site is invisible in Polish search"),
        p("I do SEO for the Polish market and work from Warsaw myself. The most common reason a working company gets nothing from search here: the site is in English, and people search in Polish. For Google these are different sites. An English page does not rank for a Polish query, however good it is. It is not a penalty. The page simply does not contain the words the person typed."),
        p("The second reason is translation instead of writing. Polish words change their endings, and queries live in the forms people actually type: not «naprawa samochodów» but «naprawa samochodu warszawa», not «usługi księgowe» but «księgowa dla jdg». A machine translation produces correct Polish that nobody searches for, and the page stays invisible however good the translation is."),
        p("The third is the local side. In Poland a large share of decisions is made on the map and by reviews: the business profile, its category, hours, photos and answers to questions. A company with an empty profile loses to a neighbour with thirty reviews before anyone opens its website."),

        h2("SEO for the Polish market: where the work starts"),
        li("Polish keyword research in the forms people actually type, with a check of whom Google shows for each query"),
        li("site structure: which service gets its own page and which stays a section, so pages do not compete with each other"),
        li("texts written in Polish for a specific query, not translated from English"),
        li("a Google Business Profile: categories, address, hours, photos, services, questions and answers"),
        li("the technical side: speed on a phone, markup, language versions at their own URLs"),
        li("reviews: where to ask for them, how to reply, what to do with negative ones"),

        h2("Polish, English, Ukrainian: how many languages a website in Poland needs"),
        p("A Polish version is required: without it there is nothing to do in Polish search. English makes sense for B2B and for international companies with offices in Warsaw and Kraków. Ukrainian or Russian is worth it where many of your customers speak them: services for people who moved here, healthcare, legal help, schools, beauty, transport, renovation."),
        p("Each language version must be a separate page with its own address, not a switcher that translates the text on the fly. Otherwise one version gets indexed and the others exist only for a visitor who has already found you."),

        h2("Local SEO in Poland: Google Maps, reviews and cities"),
        p("For a business with an address, half the work happens outside the website. A Google Business Profile, the same name, address and phone number in every directory, categories chosen by the words customers use, real photos instead of stock, a filled-in services section and live answers to questions. Then reviews: they are collected steadily, a few at a time, not in a campaign once a year."),
        p("If the website has to be built first, see ", link("web development in Warsaw", "/web-development-warsaw"), "."),

        h2("Polish search results: how they differ from the UK or the US"),
        li("for many commercial queries the top is taken by aggregators and comparison sites, and an «about us» page cannot beat them; you need pages for specific services and situations"),
        li("in retail a large part of demand lives on Allegro, and for a shop the question is usually not «website or marketplace» but how to split the range between them"),
        li("in B2B decisions take longer and buyers check the company: NIP, KRS, address, real people and finished work on the site affect conversion more than design"),
        li("seasonality is stronger than it looks: renovation, heating, tyres, weddings and tutors follow the calendar, and pages have to be published ahead of the season"),

        h2("SEO in Poland pricing: what makes up the cost"),
        p(
          "An audit with a work plan starts at 1000 zł. One-off tasks cost 1000–3000 zł. Ongoing SEO starts at 3500 zł a month. The price depends on how many services need their own pages, how many language versions there are, the state of the site at the start and whether someone on your side can write texts. If the site has to be rebuilt first, that is separate work with a separate invoice; see ",
          link("pricing", "/pricing"),
          ".",
        ),
        p("The general approach is described on the ", link("SEO optimization and strategy", "/services/seo-optimization-and-strategy"), " page."),

        h2("SEO in Poland: when to expect results"),
        p("The first changes usually show after about six weeks: impressions appear for the queries the new pages were built for. Steady growth comes within three to six months. The local side works faster: a complete profile and the first reviews bring calls before the pages reach the top."),
      ],
    },

    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "A website audit for the Polish market",
      subtitle: "I reply within one business day: what is holding the site back, what to do first and what it costs.",
      contextLabel: "Website or company name",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get an answer",
      note: "Or message me on WhatsApp — I reply just as fast.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Where do you work?", options: ["Warsaw", "Another Polish city", "All of Poland", "Entering the Polish market"] },
        { _key: k("z"), question: "Does the site have a Polish version?", options: ["Yes, written in Polish", "Yes, but it is a translation", "No", "No website yet"] },
        { _key: k("z"), question: "Who are your customers?", options: ["Private clients nearby", "Businesses across Poland", "Both", "Not decided yet"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("SEO in Poland for AI assistants: ChatGPT, Perplexity, Gemini and AI Overviews (GEO, AEO)"),
        p("Buyers increasingly ask ChatGPT, Perplexity, Gemini or Google AI Overviews for a contractor or a supplier first, in Polish too. An assistant answers from text it can read and from sources that do not contradict each other. So services and prices must be text, not an image. The name, address and phone must match on the site, in the profile and in directories. And the Polish version must exist as real pages, otherwise the assistant has nothing to quote for a Polish question."),
        p("Getting the site there is separate work: ", link("AI search readiness", "/services/ai-search-readiness"), "."),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "SEO in Poland: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does SEO in Poland cost?", "An audit with a work plan starts at 1000 zł, one-off tasks cost 1000–3000 zł, ongoing SEO starts at 3500 zł a month. The price depends on how many services need their own pages, how many languages there are and the state of the site at the start."],
          ["Can we rank in Poland without a Polish version of the site?", "Practically not. Polish search shows Polish pages. Without them you stay visible only to people who search in English, and that is a narrow part of demand."],
          ["Is it enough to translate our existing site?", "A translation is a starting point, not a solution. Queries live in specific Polish forms, and the text is written for them. A word-for-word translation can be grammatically correct and still contain no phrase that people type."],
          ["Who writes the Polish texts?", "I can, someone on your side can, or we split it: you give the facts, I turn them into text that people read and Google finds. Texts you send ready I check for structure and keywords."],
          ["We work across Poland, not in one city. Does that change the work?", "Yes. For a business with an address, half the result is in the map and reviews. For one working across the country it is in the service structure and content. This is decided at the audit, before any work starts."],
          ["Do you have results on the Polish market?", "Yes, I work from Warsaw and run Polish projects; the portfolio above includes a renovation and investment company site and multilingual projects. I can walk you through what was done and what it changed."],
          ["How soon will we see results?", "The first changes usually after about six weeks, steady growth within three to six months. The local side, the profile and reviews, works sooner."],
          ["Will ChatGPT recommend our company in Poland?", "Nobody can guarantee it. The odds are better when an assistant has something to read: Polish pages with services and prices as text, the same name, address and phone on the site, in the Google profile and in directories, and reviews. Before and after the work I check what ChatGPT, Perplexity, Gemini and Google AI Overviews answer in Polish to questions about your services."],
          ["Do you work with Allegro?", "On the website side: I split the range between your own shop and the marketplace so they do not compete, and build the pages worth keeping on your own site."],
          ["Do we need to rebuild the site before SEO?", "Sometimes, and I say so before the work starts, not three months in. If the site is holding SEO back, the rebuild is priced first, on a separate invoice."],
          ["Who owns the accounts and the results?", "You do: the site, the domain, the texts, analytics and the business profile. Nothing stays with me as leverage."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Start SEO in Poland: what to send me"),
        p("Write what the company does, whether you work in one city or across Poland, whether the site has a Polish version and who your customers are. I reply within one business day: what is holding you back right now, what to do first and what it costs. If an audit and your own hands will solve it, I will say so instead of offering ongoing work."),
      ],
    },
  ],
};
