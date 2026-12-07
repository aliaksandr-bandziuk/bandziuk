// Landing page fixture: SEO in Warsaw (EN), group «pozycjonowanie-warszawa».
// Stage 3 of the GSC marked-queries plan, batch 7e (07.12.2026): the Warsaw SEO
// pages exist in PL (/pl/oferty/pozycjonowanie-stron-warszawa) and RU
// (/ru/uslugi/prodvizhenie-saitov-varshava), EN was missing.
// Demand (research/dataforseo/7e-demand.tsv, Google Ads, Poland, English):
// every «seo … warsaw» wording below the reporting threshold; «seo poland» 50,
// «seo agency poland» 10. GSC showed «seo agency warsaw» on the site. Owner's
// rule: translate even at zero measured demand.
// Spine shared with PL/RU: in Warsaw the map result depends on the district,
// so judge by enquiries and where they come from; specific «service +
// district» searches beat the head terms agencies fight over; audit first.
// EN-only spine: two audiences — customers searching in Polish (most of the
// market) and English-speaking customers inside Warsaw (international staff,
// expats: «english speaking dentist warsaw»); foreign companies entering the
// Polish market need Polish pages written for Polish searches.
// Prices as on the EN site: audit from 250 €, one-off 250–700 €, monthly from
// 800 €, very competitive niches from 1,300 €.
// Warsaw projects (owner's own pages): wheel restoration rebuild — mobile
// performance about 50 → 92 (stated on the RU Warsaw page); renovation and
// investment company; tyre storage; auto repair.
// Neighbour: /web-development-warsaw (websites; linked once).
// Owner's rules: GEO and AEO named; no competitor or directory names; no
// guarantees of positions.
import { p, h2, h3, li, link, k } from "./pt";

export const pozycjonowanieWarszawaEn = {
  lang: "en",
  group: "pozycjonowanie-warszawa",
  parentPath: ["services"],
  pageType: "service",
  slug: "seo-warsaw",
  title: "SEO in Warsaw",
  heading: "SEO Services in Warsaw for Local and International Businesses",
  excerpt:
    "I do SEO for businesses in Warsaw: district-level map visibility, service pages for the searches that bring calls, Polish and English versions for the two audiences a Warsaw business serves, and visibility in AI answers. Audit from 250 €.",
  seo: {
    metaTitle: "SEO Warsaw: Local Search, Polish and English, AI",
    metaDescription:
      "SEO in Warsaw: district-level map visibility, service pages, Polish and English versions, Google Business Profile and AI answers. Audit from 250 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Based in Warsaw", "Audit from 250 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Service + district searches", "Polish and English pages", "Google Maps in Warsaw", "Named by ChatGPT"],
  offers: [
    { _key: "offer1", _type: "offer", name: "SEO audit for a Warsaw business: website, Google Business Profile, languages and AI answers", price: 250, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "One-off SEO work: service and district pages, language versions, profile, structured data", price: 250, maxPrice: 700, currency: "EUR", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Monthly SEO for a business in Warsaw", price: 800, currency: "EUR", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which services does SEO in Warsaw include?",
      answer: "SEO in Warsaw covers an audit that separates what can be changed from what cannot, service pages for the specific searches that bring calls, district-level map visibility judged by real enquiries, Polish and English versions for the two audiences a Warsaw business serves, a consistent Google Business Profile and facts that ChatGPT and AI Overviews can quote. An audit costs from 250 €, monthly SEO from 800 €.",
      items: [
        { _key: k("o"), iconName: "search", title: "Audit before any retainer", text: "What can change and what cannot" },
        { _key: k("o"), iconName: "map-pin", title: "Map visibility by district", text: "Judged by enquiries, not one ranking" },
        { _key: k("o"), iconName: "layers", title: "Service pages for specific searches", text: "Service + district, service + situation" },
        { _key: k("o"), iconName: "languages", title: "Polish and English versions", text: "Two audiences, two sets of searches" },
        { _key: k("o"), iconName: "shield-check", title: "One set of business details", text: "Same name, address and phone everywhere" },
        { _key: k("o"), iconName: "sparkles", title: "Visibility in ChatGPT and AI Overviews", text: "Services, districts and prices as text" },
      ],
      prices: [
        { _key: k("r"), label: "SEO audit for a Warsaw business", value: "from 250 €", note: "one-off" },
        { _key: k("r"), label: "Monthly SEO in Warsaw", value: "from 800 € / month", note: "pages, maps, languages, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "SEO portfolio: Warsaw businesses whose sites I have built and optimised",
      subtitle:
        "A wheel restoration workshop, a tyre storage service, a car repair shop and a renovation and investment company in Warsaw, plus an education agency taken from one country to ten — local search, maps and language versions done in practice.",
      picks: [
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
        "auto-repair-seo-and-ux-boost",
        "renovation-and-investment-website-with-premium-design",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for SEO for your Warsaw business",
      subtitle: "I reply within one business day with what I would check first in your website and Google profile, and a fixed price.",
      contextLabel: "Business name or website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Who are your customers?", options: ["Polish-speaking", "English-speaking", "Both", "Businesses across Poland"] },
        { _key: k("z"), question: "Where do you serve them?", options: ["At our office or shop", "At the customer's address", "Online, across Poland", "A mix"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I do SEO for businesses in Warsaw: the website, the Google Business Profile and the search data for the districts you serve."),
        p("I am based here, register and invoice in Poland and work in Polish, English and Russian. The result is measured in calls and enquiries and where they come from, not in a ranking report."),

        h2("SEO in Warsaw: the map result depends on the district"),
        p("Distance between the business and the person searching is one of the main factors in local results, and nobody controls it. In a city this size it matters: the same phrase shows a different set of businesses to someone in Mokotów and someone in Białołęka."),
        p("“Number one in Warsaw” describes a figure that does not exist as one number; there is only a set of results from different points of the city."),
        p("That changes how the work should be judged. A position taken from one point by a rank tracker is convenient for a report and says little."),
        p("A business can lose a few places in the tracker and get more calls at the same time, if it improved where its customers actually live and work."),

        h2("Warsaw SEO for the searches that bring calls"),
        p("The broadest phrases in Warsaw have been held for years by agencies competing for the same words with full budgets. A single business rarely wins that auction and usually does not need to. The searches that end in a call are more specific:"),
        li("service plus district: “accountant Wola”, “dentist Ursynów”, “bike repair Praga”"),
        li("service plus situation: “emergency plumber at night”, “company registration for foreigners”"),
        li("service plus language: “english speaking lawyer warsaw”, “english speaking dentist warsaw”"),
        p("There are fewer of them, they are less crowded and each is worth far more per visit. Each gets a page that answers it directly, rather than one services page that tries to cover everything."),

        h2("English-speaking customers in Warsaw: a second audience for local SEO"),
        p("Warsaw has a large English-speaking population: international staff, foreign founders, students and families who settled here."),
        p("They search in English, often with the words “english speaking” in the query, and they see different results from Polish searchers. A clinic, law office, accountant or school that serves them needs English pages built for those searches, not a translated home page and a flag icon."),
        li("an English version with its own addresses, so it can rank separately from the Polish one"),
        li("services described the way English speakers ask about them, including what they do not know about the Polish system"),
        li("languages spoken by staff stated in the Google Business Profile and on the site"),
        li("prices, booking and payment explained without assuming a Polish bank or PESEL number"),

        h3("Foreign companies entering the Polish market"),
        p("The other direction is a company from abroad that wants Polish customers. Polish searches need Polish pages written for Polish wording, not a translation of the English site; the words people type here often differ from the dictionary equivalent."),
        p("I write and optimise Polish pages directly, in Polish, and check the search data for each service before writing."),

        h2("Google Business Profile and business details for a Warsaw company"),
        p("Most local calls start on the map. The profile needs the right primary category, services named the way customers name them, real hours, photos of the place and the team, and replies to reviews."),
        p("The name, address and phone must be identical in the profile, on the site, in Apple and Bing maps and in the directories of your industry; mismatches cost more than most businesses expect."),
        p("Businesses that come to the customer — repairs, cleaning, moving, home services — work differently: the profile shows a service area instead of an address, and the site needs pages for the districts and towns around Warsaw where you actually go."),
        p("I run my own business without a public office, so I know this case from both sides."),

        h2("Warsaw projects where I have tested this"),
        p(
          "For a wheel restoration workshop I rebuilt the site on a custom theme instead of a page builder; the mobile performance score rose from about 50 to 92, which for local traffic — almost all of it on phones — changes more than any text edit."),
        p("For a Warsaw renovation and investment company, a tyre storage service and a car repair shop I built the sites and set up the local search groundwork. The website side of this work is described on the ",
          link("website development in Warsaw", "/web-development-warsaw"),
          " page.",
        ),

        h2("SEO in Warsaw for ChatGPT, Perplexity and Google AI Overviews (GEO, AEO)"),
        p("The specific “service plus district” questions are increasingly asked of an assistant rather than a search engine: “who repairs washing machines in Białołęka the same day?”, “recommend an accountant in central Warsaw who works in English”."),
        p("The answer names two or three businesses, with no ten blue links and no map block."),
        p("Generative engine optimization (GEO) is getting the business into the text the AI writes itself; answer engine optimization (AEO) is direct answers on the site that are easy to quote. An assistant needs to read, about any local business:"),
        li("services, districts or service area, guide prices, hours and languages — as text on the site"),
        li("LocalBusiness structured data or a more precise subtype, with the areas served"),
        li("the same name, address and phone across the profile, maps and directories"),
        li("answers on service pages to what customers ask on the phone, in the first sentence"),
        p(
          "For a local business I ask ChatGPT, Perplexity and Google’s AI Overviews the same questions with different Warsaw districts before and after the work and compare the answers. More on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much SEO in Warsaw costs and what decides the price"),
        p("An audit costs from 250 €, one-off work 250–700 €, monthly SEO from 800 €, and from 1,300 € in niches where agencies have held the results for years. The range is explained by the amount of work, which is visible in advance:"),
        li("how many services need their own pages"),
        li("one district or the whole city with a service area"),
        li("one language or two — Polish and English are two different sets of results"),
        li("the state of the site: a page builder with a dozen plugins is often cheaper to rebuild than to fix"),
        li("how crowded your niche is in Warsaw"),
        p(
          "That is why the conversation starts with an audit, not a retainer."),
        p("Sometimes the audit shows that monthly work is not needed: the fixes are made, the profile is in order and the site works on its own."),
        p("Paid links and bought reviews are not part of any quote. The mechanics of map results are on the ",
          link("local SEO", "/services/local-seo-services"),
          " page; full price ranges are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "SEO in Warsaw: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does SEO in Warsaw cost?", "An audit costs from 250 € one-off, single pieces of work 250–700 €, and monthly SEO from 800 €, or from 1,300 € in the most crowded niches. The audit shows what your case needs; sometimes the fixes are the whole job and a retainer is not justified."],
          ["Can you guarantee a top-three map position in Warsaw?", "No, and nobody can. Distance is one of the main factors and cannot be optimised: the same search shows you differently from different parts of the city. Everything else can be fixed, and that is usually enough to change the result for the people who are actually near you."],
          ["How long before results show?", "Profile and business-detail fixes show within weeks; that is the fastest part. Reviews and prominence take months. I would rather give both timelines than average them into one that flatters the slow part."],
          ["Do I need an English version of my website in Warsaw?", "If English-speaking customers are a real part of your business, yes — as a separate version with its own addresses, built for the searches they make. I check the demand in your industry in the audit before proposing it."],
          ["Do you work with businesses without an office that go to customers?", "Yes. The profile and the site work differently in that case, and it has to be planned from the start: a service area instead of an address and pages for the districts you actually cover."],
          ["Can you do SEO in Polish for a foreign company?", "Yes. I write and optimise the Polish pages in Polish, based on the search data for your services, rather than translating the English site."],
          ["Will ChatGPT recommend my Warsaw business?", "Increasingly, when it has something to quote: services, districts, prices, hours and languages written as text and matching your Google profile. ChatGPT, Perplexity and Gemini repeat what they can read and check."],
          ["Do you only work in Warsaw?", "No. Most of my work is remote, across Poland and abroad. Being based in Warsaw means Polish invoicing, knowing the local market and the option of meeting in person when a project warrants it."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order SEO for your Warsaw business: what to send me"),
        p(
          "Send the business name, links to the website and Google Maps profile, the districts you serve, the languages your customers speak and the services you want more of. I will reply with what I would check first and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
