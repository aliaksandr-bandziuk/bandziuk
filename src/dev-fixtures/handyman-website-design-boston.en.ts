// Landing page fixture: Handyman website design in Boston (EN), group
// «handyman-website-design-boston». New page, EN only. US city pilot, 08.12.2026
// (claude/us-geo-pilot-2026-12-08.md): one of four cities with a weak SERP —
// Boston, Houston, Miami, Tulsa. Result checked in GSC in February; if the
// four get impressions, more cities follow, otherwise the US city idea closes.
// Demand: «website design for handyman boston» 10/mo (Google Ads floor),
// «handyman website design boston» — no volume. SERP 08.12: programmatic city
// pages of site builders and small studios (57–180 referring domains), Yelp,
// AI Overview. Our general /handyman-website-design not in top 50 here.
// What makes this page more than a city name swapped in: Massachusetts HIC
// registration (who needs it, the number in advertising and contracts, the
// exempt jobs, CSL for decks/structural/windows, licensed trades), a job list
// for an old housing stock, neighborhoods as the service area.
// Facts: mass.gov «Do I Need to Register as a Home Improvement Contractor?»
// and «Homeowners guide to hiring a home improvement contractor» (read
// 08.12.2026). Guaranty Fund amount NOT stated (sources disagree: $10,000 vs
// $25,000). No Boston-only registration found — none claimed.
// Owner’s rules: never say there are no clients from the visitor’s segment;
// every page covers AI search (ChatGPT, Perplexity, Gemini, GEO, AEO); no
// competitor names; no invented figures.
import { p, h2, h3, li, ol, link, k } from "./pt";

export const handymanWebsiteDesignBostonEn = {
  lang: "en",
  group: "handyman-website-design-boston",
  slug: "handyman-website-design-boston",
  title: "Handyman website design in Boston",
  heading: "Handyman Website Design in Boston",
  excerpt:
    "Handyman website design for Boston owner-operators: the Massachusetts HIC registration number where customers look for it, a job list written for older homes, and a service area described by neighborhood, with photo requests and a ZIP check.",
  seo: {
    metaTitle: "Website Design for Handymen in Boston, MA | Bandziuk",
    metaDescription:
      "Handyman website design in Boston: HIC number where customers check it, a job list for older homes, neighborhoods and ZIP check, AI answers. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["HIC number shown as Massachusetts asks", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Call · Text", "Send a photo of the job", "HIC registered · Insured", "Dorchester to Somerville"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Simple handyman website for a Boston business, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Boston handyman website with job pages, photo request form, neighborhood service area and local SEO setup, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features a Boston handyman website needs",
      answer: "A Boston handyman website shows the Massachusetts HIC registration number in its header and on quotes, lists jobs in line with what the registration and your licenses cover, names the neighborhoods and towns you drive to with a ZIP check, and takes photo requests. A simple site costs 700–1,400 €, one with job pages, service area and local SEO from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "badge-check", title: "HIC registration number in the header and on quotes", text: "Massachusetts asks for it in advertising and contracts" },
        { _key: k("o"), iconName: "list-checks", title: "A job list that follows HIC, CSL and trade licenses", text: "What you take, what you pass to a licensed partner" },
        { _key: k("o"), iconName: "file-text", title: "Jobs for older homes with “from” prices", text: "Plaster, sash windows, sticking doors, drafts" },
        { _key: k("o"), iconName: "map-pin", title: "Neighborhoods and towns as text, ZIP check in the form", text: "Dorchester, Jamaica Plain, Cambridge, Quincy" },
        { _key: k("o"), iconName: "image", title: "Photo uploads in every request", text: "Plaster or drywall, stuck sash or rotten one" },
        { _key: k("o"), iconName: "sparkles", title: "Facts ChatGPT, Perplexity and Gemini can read", text: "Jobs, prices, area and HIC number as text" },
      ],
      prices: [
        { _key: k("r"), label: "Simple Boston handyman website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Job pages, photo requests, neighborhoods, local SEO", value: "from 2,000 €", note: "design included", highlight: true },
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
      title: "Get a quote for your Boston handyman website",
      subtitle: "I reply within one business day with a proposed job list, a request form with photo upload and a fixed price.",
      contextLabel: "Business name, Google profile or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Are you registered as a Home Improvement Contractor?", options: ["Yes, HIC", "HIC and construction supervisor license", "Not yet", "Not sure I need it"] },
        { _key: k("z"), question: "Who are most of your customers?", options: ["Homeowners", "Landlords and property managers", "Both"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I design and build websites for handyman owner-operators and small teams in Boston and the towns around it. One person plans, designs and builds the site, at one fixed price."),
        p(
          "This page is about what is specific to Boston: the Massachusetts registration customers look for, a job list for old houses, and a service area described by neighborhood. The general guide is on the ",
          link("handyman website design", "/handyman-website-design"),
          " page.",
        ),

        h2("Massachusetts HIC registration on a Boston handyman website"),
        p("In Massachusetts, contractors who work on existing owner-occupied homes with one to four units must register as Home Improvement Contractors (HIC). That covers owner-occupied two-family houses and triple-deckers, which are common across Boston."),
        p("The state also requires the active registration number in advertising and contracts. A website is advertising, so the number belongs on it: in the header or footer, on the request confirmation and on every quote."),
        p("It is written as text, not as a badge image, so a customer can copy it into the state’s lookup and an AI assistant can read it."),
        h3("Which Boston handyman jobs need HIC registration, a construction supervisor license or a licensed trade"),
        p("The state’s rules decide what the job list can offer. According to mass.gov:"),
        li("jobs under $500 do not require HIC registration"),
        li("interior painting, wall and floor coverings, fencing and landscaping are exempt from HIC registration; exterior painting is not"),
        li("decks, structural carpentry and window replacement need both HIC registration and a Construction Supervisor License (CSL)"),
        li("plumbing, wiring and central heating are done by licensed trades"),
        li("registration covers owner-occupied homes; investment properties, new construction and buildings with more than four units fall outside it"),
        p("Jobs you can take are listed with prices. Jobs that need a license you do not hold are left out, or the page says that you bring in a licensed partner. Before launch the wording is checked against mass.gov, and you confirm what you hold."),

        h2("A handyman job list for older Boston homes"),
        p("Much of the housing in Boston and the inner suburbs is old, and the jobs follow from that. The list uses the words people type into search:"),
        li("plaster wall and ceiling repair, and hanging heavy mirrors or TVs on plaster"),
        li("sash windows that stick, broken sash cords, storm windows and screens"),
        li("doors that stopped closing after the house settled, new locks and hardware"),
        li("weatherstripping and draft sealing before winter"),
        li("small repairs before a sale or a move, and punch lists for landlords between tenants"),
        h3("Photo requests for old-house repairs"),
        p("In an old house a photo often saves a trip. The form asks for two or three pictures and, if the customer knows it, the age of the house."),
        p("You can tell plaster from drywall and a stuck sash from a rotten one before you call back, and quote or decline in a minute."),

        h2("Boston handyman service area: neighborhoods, towns and ZIP codes"),
        p("Boston customers describe where they live by neighborhood, and they search the same way: a handyman in Dorchester, in Jamaica Plain, in Somerville."),
        p("The site lists the neighborhoods and towns you really drive to as text — for example Dorchester, South Boston, Jamaica Plain, Roslindale, West Roxbury, Brighton, Cambridge, Somerville, Brookline, Newton or Quincy."),
        p("The request form checks the ZIP code first. If some areas take longer to reach, it can show a trip fee instead of turning the job down."),
        p("A separate neighborhood page is added only where you have done jobs and can show them. Twenty pages with the same text and a different name do not help, and Google treats them as doorway pages."),

        h2("Local SEO for a Boston handyman: Google Maps and “handyman near me”"),
        p("Most handyman customers choose from the map. A handyman without a shop is set up on Google as a service-area business: home address hidden, towns listed, the Handyman category, and the same jobs and HIC number as on the site."),
        p("Reviews that name the neighborhood and the job help more than general praise, and the site shows them next to the call button."),
        p(
          "The setup is part of the full site. Ongoing work on the map and search results is described on the ",
          link("handyman SEO", "/seo-for-handyman-services"),
          " and ",
          link("local SEO services", "/services/local-seo-services"),
          " pages.",
        ),

        h2("A Boston handyman website for ChatGPT, Perplexity and Gemini: GEO and AEO"),
        p("People also ask AI assistants who can fix a sash window in Somerville or patch plaster in Dorchester. ChatGPT, Perplexity and Gemini recommend businesses they can read about."),
        p("They can read jobs, prices, neighborhoods, the HIC number and insurance written as text, with structured data describing the business. They cannot read the same facts inside images or a booking widget."),
        p(
          "Making a site citable by AI assistants is called generative engine optimization (GEO); appearing in Google’s AI Overviews and other direct answers is answer engine optimization (AEO). More on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How a Boston handyman website project runs"),
        ol("Brief. You send your job list, rough prices, the neighborhoods you cover, your HIC number and any licenses, insurance, reviews and a few photos."),
        ol("Phone layouts. I design the first screen, the job list and the request form on a phone and agree them with you."),
        ol("Build. The site is fast and editable: you change prices and add jobs yourself."),
        ol("Launch. Form, analytics and your Google profile are connected; the HIC wording is checked once more."),
        p("I work remotely from Poland in English. My afternoon overlaps with the Boston morning, so calls are easy to schedule; invoices are in EUR."),

        h2("How much a handyman website in Boston costs"),
        p("You pay one price for design and build together, the same as for any handyman website I make:"),
        li("A simple handyman website — home page, job list with prices, about, service area, request form: 700–1,400 €."),
        li("A website with a page for each main job, photo request form, neighborhood service area and local SEO setup: from 2,000 €."),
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
      title: "Boston handyman website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Does a Boston handyman need HIC registration?", "Generally yes, if you work on existing owner-occupied homes with one to four units and the job is $500 or more, unless the work is on the state’s exempt list, such as interior painting, wall and floor coverings, fencing and landscaping. Check your case on mass.gov; the site then shows exactly what you hold."],
          ["Where should the HIC number go on the website?", "Massachusetts requires the active registration number in advertising and contracts. On the site it goes in the header or footer, on the request confirmation and on quotes, as text a customer can copy."],
          ["Can the website offer window replacement or deck repairs?", "Only if you hold what they need. In Massachusetts, decks, structural carpentry and window replacement need a Construction Supervisor License as well as HIC registration. Otherwise the site lists the window repairs you do and says who you work with for the rest."],
          ["Should I make a page for every Boston neighborhood?", "Only for neighborhoods where you work and have jobs to show. The rest are listed as text with a ZIP check; copies of one page with a different name do not help."],
          ["Will customers in Boston find me through ChatGPT, Gemini or Google AI Overviews?", "More often when the site gives them something to quote: jobs with prices, neighborhoods, hours and the HIC number as text. ChatGPT, Perplexity and Gemini repeat what they can read."],
          ["How much does a handyman website in Boston cost?", "700–1,400 € for a simple site, from 2,000 € for one with job pages, photo requests, neighborhood service area and local SEO setup. Design is included; after a short description of your business I give a fixed price."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a Boston handyman website: what to send me"),
        p(
          "Send your business name, a link to your Google profile or current site, your HIC number, the jobs you take with rough prices and the neighborhoods you cover. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
