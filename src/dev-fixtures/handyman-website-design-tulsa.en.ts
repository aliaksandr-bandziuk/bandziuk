// Landing page fixture: Handyman website design in Tulsa (EN), group
// «handyman-website-design-tulsa». New page, EN only. US city pilot,
// 08.12.2026 (claude/us-geo-pilot-2026-12-08.md): Boston, Houston, Miami, Tulsa.
// Demand: «website design for handyman tulsa» 10/mo (Ads floor). SERP 08.12:
// 4 city pages in top 10, 3 on domains under 200 referring domains, median 88;
// Yelp, Facebook, local handymen; AI Overview present.
// What is specific: Oklahoma — no state license for general contractors; the
// Construction Industries Board (CIB) licenses plumbing, electrical and
// mechanical work and registers roofing contractors (residential roofing:
// liability insurance not less than $500,000); local jurisdictions may add
// their own requirements. Spring storms and hail; Tulsa suburbs.
// Facts: oklahoma.gov/cib FAQ (last modified 30.12.2025) and About page (read
// 08.12.2026). HB 1628 residential roofing endorsement not read — not stated.
// Owner’s rules: never say there are no clients from the visitor’s segment;
// every page covers AI search (ChatGPT, Perplexity, Gemini, GEO, AEO); no
// competitor names; no invented figures.
import { p, h2, h3, li, ol, link, k } from "./pt";

export const handymanWebsiteDesignTulsaEn = {
  lang: "en",
  group: "handyman-website-design-tulsa",
  slug: "handyman-website-design-tulsa",
  title: "Handyman website design in Tulsa",
  heading: "Handyman Website Design in Tulsa",
  excerpt:
    "Handyman website design for Tulsa owner-operators: a job list in line with Oklahoma’s trade licenses, a request form for storm season, and a service area that covers Tulsa and its suburbs town by town.",
  seo: {
    metaTitle: "Website Design for Handymen in Tulsa, OK | Bandziuk",
    metaDescription:
      "Handyman website design in Tulsa: jobs in line with Oklahoma trade licenses, storm-season requests, Tulsa and suburbs with a ZIP check, AI answers. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Jobs in line with Oklahoma licenses", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Call · Text", "Send a photo of the job", "Insured · Reviewed", "Broken Arrow to Jenks"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Simple handyman website for a Tulsa business, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Tulsa handyman website with job pages, photo request form, storm notice, suburb service area and local SEO setup, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features a Tulsa handyman website needs",
      answer: "A Tulsa handyman website lists the jobs you can take under Oklahoma’s trade licenses, says plainly which storm repairs you do and which need a registered roofer, handles a rush of requests after hail and wind, and names the suburbs you cover. A simple site costs 700–1,400 €, one with job pages, storm notice and local SEO from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "list-checks", title: "A job list in line with Oklahoma trade licenses", text: "Plumbing, electrical and mechanical only with a license" },
        { _key: k("o"), iconName: "shield-check", title: "Storm repairs you do, and the ones you don’t", text: "Fences and screens yes, roofs to a registered roofer" },
        { _key: k("o"), iconName: "calendar", title: "A request form ready for hail and wind", text: "Urgent jobs first, a “booked until” notice" },
        { _key: k("o"), iconName: "map-pin", title: "Tulsa and suburbs as text, ZIP check in the form", text: "Broken Arrow, Jenks, Bixby, Owasso" },
        { _key: k("o"), iconName: "image", title: "Photo uploads in every request", text: "Fence boards, screens, siding, broken windows" },
        { _key: k("o"), iconName: "sparkles", title: "Facts ChatGPT, Perplexity and Gemini can read", text: "Jobs, prices, towns and insurance as text" },
      ],
      prices: [
        { _key: k("r"), label: "Simple Tulsa handyman website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Job pages, storm notice, suburbs, local SEO", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Websites for local service businesses I have designed and built",
      subtitle:
        "Four of these are Warsaw service businesses that get work from calls, Google Maps and clear service pages: a renovation company, an auto repair shop, a wheel-renovation workshop and a tyre-storage business. The fifth is a rebuild for a 3D laser scanning company.",
      picks: [
        "renovation-and-investment-website-with-premium-design",
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
        "architecture-website-rebuild-and-seo-scan",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your Tulsa handyman website",
      subtitle: "I reply within one business day with a proposed job list, a request form with photo upload and a fixed price.",
      contextLabel: "Business name, Google profile or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Do you or your team hold an Oklahoma CIB license or registration?", options: ["Plumbing, electrical or mechanical", "Roofing registration", "None"] },
        { _key: k("z"), question: "Where do most of your jobs come from now?", options: ["Calls from Google", "Referrals and neighbors", "Facebook and Nextdoor", "After storms"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I design and build websites for handyman owner-operators and small teams in Tulsa and the towns around it. One person plans, designs and builds the site, at one fixed price."),
        p(
          "This page covers what is specific to Tulsa: Oklahoma’s trade licenses, spring storms and hail, and a service area that spreads across suburbs. The general guide is on the ",
          link("handyman website design", "/handyman-website-design"),
          " page.",
        ),

        h2("Oklahoma licensing rules on a Tulsa handyman website"),
        p("Oklahoma does not require a state license for general contractors, and the state has no separate handyman license. The trades that are licensed are handled by the Construction Industries Board (CIB):"),
        li("plumbing, electrical and mechanical work need a CIB license"),
        li("roofing contractors register with the CIB; for residential roofing they must show general liability insurance of not less than $500,000"),
        li("local jurisdictions, such as the City of Tulsa and the suburbs, may have their own requirements and permits"),
        h3("Which Tulsa handyman jobs the website lists and which go to licensed trades"),
        p("Jobs you can take are listed with “from” prices. Plumbing, electrical and heating or cooling work appear only if you hold the license, or the page names the licensed partner you bring in."),
        p("The same goes for roofs: unless you are a registered roofing contractor, the site says that roof work goes to one. Before launch you confirm what you hold, and the wording is checked against the CIB’s pages."),

        h2("Storm repairs on a Tulsa handyman website"),
        p("Spring brings storms, hail and strong wind to Tulsa, and after a bad one many homeowners need help at once. The site says plainly which storm repairs you do:"),
        li("fence boards, posts and gates blown down or broken"),
        li("window screens, storm doors and torn screen doors"),
        li("small pieces of siding and trim, and loose gutter brackets on one-story houses"),
        li("clean-up of small debris and temporary covers on broken windows"),
        p("Roof replacement and roof repairs are named as work for a registered roofer. Customers who have just met door-to-door storm sellers see a handyman who is clear about limits, and that is a reason to call."),
        h3("A storm-season request form for a Tulsa handyman"),
        p("The form asks whether the job is urgent and takes photos of the damage. You can sort a day of requests in a few minutes and answer the most urgent first."),
        p("When you are booked, a notice at the top of the site says until when and offers a waiting list. Customers stop calling to ask, and nobody waits for an answer that is not coming."),

        h2("Tulsa handyman service area: the city and its suburbs"),
        p("Many Tulsa handymen work across several towns, and customers search by town name: a handyman in Broken Arrow, in Jenks, in Owasso."),
        p("The site lists the places you really drive to as text — for example Midtown, Brookside, South Tulsa, Broken Arrow, Jenks, Bixby, Owasso, Sand Springs, Sapulpa and Glenpool."),
        p("The request form checks the ZIP code first and shows a trip fee for farther towns. A separate town page is added only where you have done jobs and can show them."),

        h2("Local SEO for a Tulsa handyman: Google Maps and “handyman near me”"),
        p("Most handyman customers choose from the map. A handyman without a shop is set up on Google as a service-area business: home address hidden, the towns listed, the Handyman category and the same jobs as on the site."),
        p("Reviews that name the job and the town help more than general praise, and in a city where many customers come from neighbors’ referrals, the site shows them next to the call button."),
        p(
          "The setup is part of the full site. Ongoing work on the map and search results is described on the ",
          link("handyman SEO", "/seo-for-handyman-services"),
          " and ",
          link("local SEO services", "/services/local-seo-services"),
          " pages.",
        ),

        h2("A Tulsa handyman website for ChatGPT, Perplexity and Gemini: GEO and AEO"),
        p("People also ask AI assistants who can fix a fence after a storm in Broken Arrow or hang shelves in Midtown. ChatGPT, Perplexity and Gemini recommend businesses they can read about."),
        p("They read jobs, prices, towns, licenses and insurance written as text, with structured data describing the business. Facts inside images or a booking widget stay invisible to them."),
        p(
          "Making a site citable by AI assistants is called generative engine optimization (GEO); appearing in Google’s AI Overviews and other direct answers is answer engine optimization (AEO). More on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How a Tulsa handyman website project runs"),
        ol("Brief. You send your job list, rough prices, the towns you cover, any CIB license or registration, insurance, reviews and a few photos."),
        ol("Phone layouts. I design the first screen, the job list and the request form on a phone and agree them with you."),
        ol("Build. The site is fast and editable: you change prices, the storm notice and the job list yourself."),
        ol("Launch. Form, analytics and your Google profile are connected; the license wording is checked once more."),
        p("I work remotely from Poland in English. My afternoon overlaps with the Tulsa morning, so calls are easy to schedule; invoices are in EUR."),

        h2("How much a handyman website in Tulsa costs"),
        p("You pay one price for design and build together, the same as for any handyman website I make:"),
        li("A simple handyman website — home page, job list with prices, about, service area, request form: 700–1,400 €."),
        li("A website with a page for each main job, photo request form, storm notice, suburb service area and local SEO setup: from 2,000 €."),
        p(
          "After launch you pay for hosting and the domain, and me only for changes you ask for. Full ranges are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Tulsa handyman website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Does a handyman in Tulsa need a state license?", "Oklahoma does not require a state license for general contractors and has no separate handyman license. Plumbing, electrical and mechanical work need a CIB license, roofers register with the CIB, and the City of Tulsa or a suburb may have its own requirements."],
          ["Can my handyman website offer roof repairs after hail?", "Only if you are a registered roofing contractor. Otherwise the site says that roof work goes to a registered roofer and lists the storm repairs you do yourself, such as fences, screens and small trim."],
          ["What happens to the request form after a big storm?", "You switch on a notice that says how long you are booked and collect a waiting list. Urgent jobs with photos come to the top, so you can pick what to do first."],
          ["Should I make a page for every Tulsa suburb?", "Only for towns where you work and have jobs to show. The rest are listed as text with a ZIP check; copies of one page with a different town name do not help."],
          ["Will customers in Tulsa find me through ChatGPT, Gemini or Google AI Overviews?", "More often when the site gives them something to quote: jobs with prices, towns, licenses and insurance as text. ChatGPT, Perplexity and Gemini repeat what they can read."],
          ["How much does a handyman website in Tulsa cost?", "700–1,400 € for a simple site, from 2,000 € for one with job pages, photo requests, storm notice, suburb service area and local SEO setup. Design is included; after a short description of your business I give a fixed price."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a Tulsa handyman website: what to send me"),
        p(
          "Send your business name, a link to your Google profile or current site, the jobs you take with rough prices, the towns you cover and any CIB license or registration. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
