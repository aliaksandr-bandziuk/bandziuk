// Landing page fixture: Website development in Warsaw (EN), group
// «web-development-warsaw». Rewrite of the existing old-template page on the
// landing template, same address /web-development-warsaw.
// Phrases (research/pseo/core.csv): web design warsaw 110, website design
// warsaw (H1, metaTitle, H2), web development warsaw (title, intro, H2, FAQ).
// Audience: Warsaw businesses, including foreign owners and English-speaking
// companies; most work remote, meetings in Warsaw possible (old page).
// Kept from the old page: local market knowledge (invoicing, payments,
// districts), development and SEO from one person, local search, languages,
// meetings; all 6 old FAQ questions; links to SEO in Warsaw, local SEO,
// migration, blog guides.
// Portfolio: all five cases are Warsaw businesses (Felgilab rebuild and SEO,
// tyre storage, Landi Room, renovation company).
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s city or industry.
import { p, h2, li, link, k } from "./pt";

export const webDevelopmentWarsawEn = {
  lang: "en",
  group: "web-development-warsaw",
  slug: "web-development-warsaw",
  title: "Website development in Warsaw",
  heading: "Web Design and Website Development in Warsaw",
  excerpt:
    "I design and build websites for businesses in Warsaw and run their SEO: registered here, invoicing in Poland, working in English, Polish and Russian, with a meeting in person when a project warrants it. One person from the first call to the launch, at prices published up front.",
  seo: {
    metaTitle: "Web Design Warsaw: Websites in English and Polish from €700",
    metaDescription:
      "Website design and development in Warsaw: one developer for design, build and SEO, sites in English, Polish and Russian, local search, AI answers. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build + SEO, one person", "From 700 €", "English · Polish · Russian"],
  heroPhonePoints: ["Open today · Wola", "Prices on the page", "Book a service", "EN · PL"],
  heroVisual: "site",
  heroSite: {
    tone: "steel",
    brand: "Wola Bike Works",
    domain: "wolabike.example",
    nav: ["Services", "Prices", "Find us"],
    navCta: "Book a service",
    title: "Bike repairs and servicing in Wola, Warsaw",
    subline: "Service while you wait, pick-up in Wola and Ochota. We speak English and Polish.",
    phoneLine: "Open today 10:00–19:00",
    primary: "Book a service",
    secondary: "WhatsApp",
    banner: "Spring service",
    bannerNote: "Book a slot before the season starts",
    rows: ["Basic service | today", "Wheel truing | this week"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Website or landing page for a Warsaw business, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Multi-page business website in Warsaw with languages, local search and integrations, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a website for a Warsaw business have?",
      answer: "A website for a Warsaw business needs service pages and the districts you serve, versions in Polish and English and often Ukrainian or Russian, local search markup that matches your Google profile, payments Polish customers expect such as BLIK and Przelewy24, forms that comply with GDPR, and facts written as text for AI assistants. A website or landing page costs 700–1,400 €, a multi-page site with languages and integrations from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Service and district pages", text: "Mokotów, Wola, Praga — where your clients actually are" },
        { _key: k("o"), iconName: "languages", title: "Polish, English and more", text: "Each version written for its readers, not machine-translated" },
        { _key: k("o"), iconName: "map-pin", title: "Local search in Warsaw", text: "Structured data that matches your Google profile" },
        { _key: k("o"), iconName: "credit-card", title: "Polish payments and invoicing", text: "BLIK, Przelewy24, VAT invoices for your clients" },
        { _key: k("o"), iconName: "search", title: "SEO built in, not added later", text: "Development and SEO from the same person" },
        { _key: k("o"), iconName: "sparkles", title: "Facts AI assistants can quote", text: "Services, prices and areas as plain text" },
      ],
      prices: [
        { _key: k("r"), label: "Website or landing page", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Multi-page site, languages, integrations", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: websites built and launched for businesses in Warsaw",
      subtitle:
        "All five are Warsaw businesses. For a wheel restoration workshop I first ran SEO on its old site and then rebuilt it on a custom WordPress theme: 68 service pages, four languages, a quote form that takes photos and mobile PageSpeed 92. The same owner’s tyre-storage business has a page in three languages he edits himself. Landi Room, a salon, sells an online course with Stripe and BLIK payment, and a renovation and investment company has a premium site in two languages.",
      picks: [
        "felgilab-wordpress-rebuild",
        "auto-repair-seo-and-ux-boost",
        "tyre-storage-landing-page-with-editable-seo",
        "e-commerce-landing-page-with-secured-video-access",
        "renovation-and-investment-website-with-premium-design",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for a website in Warsaw",
      subtitle: "I reply within one business day with a proposed page list, the languages it needs and a fixed price. A first call or a meeting in Warsaw costs nothing.",
      contextLabel: "Company name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you have now?", options: ["No website yet", "A site that brings no enquiries", "A site on a builder or an old WordPress", "A site that needs another language"] },
        { _key: k("z"), question: "Who are your clients?", options: ["Polish-speaking clients in Warsaw", "International clients and expats", "Ukrainian- and Russian-speaking clients", "Businesses (B2B)"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I am a web developer and SEO specialist based in Warsaw: I design the site, build it, set up the SEO and launch it myself, with no handover between people. Most of the work happens remotely, but I am registered here, invoice in Poland, and can meet in Warsaw when a first conversation face to face settles more than three emails."),

        h2("Web design in Warsaw: what a local developer knows that a remote one does not"),
        p("Web development can be done from anywhere, so the argument for someone in Warsaw is not proximity for its own sake. It is the set of things a developer from elsewhere tends not to know:"),
        li("invoicing that fits Polish requirements, and VAT invoices your own clients will expect"),
        li("the payment methods customers here look for at checkout: BLIK first, then Przelewy24 and cards"),
        li("how people in Warsaw search: by district as much as by city, in Polish, English, Ukrainian and Russian"),
        li("the practical details of running a project with a company registered in Poland, including GDPR consent in forms"),
        p("None of it is difficult, and all of it is friction when it is unfamiliar."),

        h2("Website development and SEO in Warsaw from one person"),
        p("The usual arrangement is a developer who builds and an SEO specialist who afterwards explains what should have been done differently, with the corrections waiting in a queue. Doing both means page structure, technical SEO, structured data and speed are decisions made during the build. For a Warsaw wheel restoration workshop I first ran SEO on the old site, then rebuilt it on a custom WordPress theme with the search structure planned before the design: 68 service pages, four language versions, local business markup, and mobile performance raised from around 50 to 92."),

        h2("Websites in English and Polish for international businesses in Warsaw"),
        p(
          "Warsaw has a large international business community. A foreign owner here usually faces a choice: a contractor who understands the Polish market, or one who can discuss the project properly in a language they are comfortable in. Working in English, Polish and Russian removes that trade-off. It also means a business serving mixed-language customers can have a site that does the same: each language on its own addresses with hreflang, texts written for each audience, and a switcher that leads to the same page, not the home page. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("Local search for Warsaw businesses: districts, Google Maps and structured data"),
        p("People in Warsaw look for services by district — “physio Mokotów”, “bike repair Wola” — and the results they see are shaped by business data most template sites never set up properly. The site supports that with:"),
        li("LocalBusiness structured data with the address, hours and services, matching the Google Business Profile word for word"),
        li("pages for the districts and nearby towns you actually serve, each with something specific to say about that area"),
        li("answers to local questions: parking, the nearest metro or tram stop, entrance and access"),
        p(
          "Ongoing work on map rankings and reviews in the city is on the ",
          link("SEO in Warsaw", "/services/seo-warsaw"),
          " page, and for businesses outside the capital on the ",
          link("local SEO services", "/services/local-seo-services"),
          " page.",
        ),

        h2("A website for a Warsaw business that ChatGPT, Perplexity and Gemini can read"),
        p("Clients now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “an English-speaking accountant in Warsaw” or “a bike service in Wola open on Saturday”. The assistant answers from what it can read. So services, prices, the districts you cover, opening hours and the languages you speak go into the HTML as text, with structured data that names them. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. My own site in three languages is built this way and is cited by Bing Copilot."),
        p(
          "Staying in those answers month after month is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Redesign or migration of an existing website in Warsaw without losing traffic"),
        p(
          "Many projects start with a site that already ranks for something. A redesign or a move from a builder or an old CMS keeps those positions only if every old address gets a 301 redirect to its new one and titles, descriptions and content carry over. The order of work is on the ",
          link("website platform migration", "/website-platform-migration"),
          " page, and the reasoning in the guide ",
          link("website redesign without losing traffic", "/blog/website-redesign-without-losing-traffic"),
          ".",
        ),

        h2("How to choose a web design company or freelancer in Warsaw"),
        p(
          "Warsaw has hundreds of agencies and freelancers. Before choosing, look at three things: live sites the contractor has launched (not design files), whether SEO and speed are part of the price or an extra, and who owns the domain, the code and the accounts after launch. A longer checklist is in the guide ",
          link("how to choose a web developer", "/blog/how-to-choose-a-web-developer"),
          ".",
        ),

        h2("How the work on a website in Warsaw goes"),
        li("A free first conversation, by call or in person in Warsaw: your business, your clients, what the site has to do."),
        li("Structure and a fixed quote before any work starts."),
        li("Design, development, local SEO and structured data, speed and language versions, with work in progress on a preview address."),
        li("Launch and support: I stay available as the business grows, not only until the invoice is paid."),

        h2("How much a website costs in Warsaw"),
        li("A website or landing page with design included: 700–1,400 €."),
        li("A multi-page business website with languages, local search and integrations: from 2,000 €."),
        li("A redesign of an existing site: from 1,000 €."),
        li("SEO separately: a one-time audit from 250 €, ongoing SEO from 800 € a month."),
        p(
          "All prices are on the ",
          link("pricing", "/pricing"),
          " page, and the steps of a build on the ",
          link("website development", "/services/website-development"),
          " page. An example of what a local service site costs is in the guide ",
          link("auto repair shop website cost", "/blog/auto-repair-shop-website-cost"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Website development in Warsaw: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website cost in Warsaw?", "With me, 700–1,400 € for a website or landing page and from 2,000 € for a multi-page business site with languages and integrations; a redesign from 1,000 €. Design is included. SEO is separate: an audit from 250 €, ongoing SEO from 800 € a month."],
          ["Do you work only with Warsaw businesses?", "No. Most work is remote and clients are across Europe and beyond. Being based here means Polish invoicing, knowledge of the local market and the option of meeting in person, which some clients value on a larger project."],
          ["Can we meet in person?", "Yes, in Warsaw, for projects where it is worth the time. Most of the process works well by call and email, and I will not insist on meetings that add nothing."],
          ["Which languages do you work in?", "English, Polish and Russian. For international owners running a business in Warsaw this means someone who knows the local market and can discuss the project in a language you are comfortable in."],
          ["Do you handle SEO as well, or just build the site?", "Both. Technical SEO, structured data and speed are part of the build, and ongoing SEO is available as a separate service afterwards. The gap between what a site needs and what gets implemented is where most projects lose time."],
          ["Will my business appear in local search results?", "The site supports it with LocalBusiness structured data, correct address and hours and pages for the districts you serve. Map rankings also depend on your Google profile and reviews, which is ongoing SEO work."],
          ["Can you take payments by BLIK on our site?", "Yes, through Przelewy24, Stripe or another provider, together with cards. For a Warsaw salon I built payment by card and BLIK for an online course."],
          ["Will ChatGPT recommend our company?", "It can, when the site states plainly what you do, where, for how much and in which languages, and that agrees with your Google profile. ChatGPT, Perplexity and Gemini repeat what they can read on your pages."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a website in Warsaw: what to send me"),
        p(
          "Send a link to your current site or a few lines about the business, the districts and clients you serve, the languages you need and what the site should do first. If you prefer to meet in Warsaw, say so. I will reply with a proposed page list and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
