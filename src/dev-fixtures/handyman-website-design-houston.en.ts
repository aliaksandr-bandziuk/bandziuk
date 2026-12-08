// Landing page fixture: Handyman website design in Houston (EN), group
// «handyman-website-design-houston». New page, EN only. US city pilot,
// 08.12.2026 (claude/us-geo-pilot-2026-12-08.md): Boston, Houston, Miami, Tulsa.
// Demand: «website design for handyman houston» 10/mo (Ads floor). SERP 08.12:
// «handyman website design houston» — 7 city pages in top 10, 6 of them on
// domains under 200 referring domains (site builders, small studios), median
// 155; AI Overview and map present.
// What is specific: Texas licensing (no state license for general handyman
// work; electricians and A/C contractors licensed by TDLR, plumbers by the
// Texas State Board of Plumbing Examiners; TDLR exemption list has no handyman
// exemption), City of Houston repair permit for structural members, storm
// season, a sprawling service area, English and Spanish.
// Facts: tdlr.texas.gov/electricians/exemptions.htm (read 08.12.2026),
// houstonpermittingcenter.org Residential Repair Permit (hpwcode1133). No
// population figures; «large Spanish-speaking population» without a number.
// Owner’s rules: never say there are no clients from the visitor’s segment;
// every page covers AI search (ChatGPT, Perplexity, Gemini, GEO, AEO); no
// competitor names; no invented figures.
import { p, h2, h3, li, ol, link, k } from "./pt";

export const handymanWebsiteDesignHoustonEn = {
  lang: "en",
  group: "handyman-website-design-houston",
  slug: "handyman-website-design-houston",
  title: "Handyman website design in Houston",
  heading: "Handyman Website Design in Houston",
  excerpt:
    "Handyman website design for Houston owner-operators: a job list that follows Texas licensing, a storm-season request form, drive-time zones across a large metro, and English and Spanish pages where your team speaks both.",
  seo: {
    metaTitle: "Website Design for Handymen in Houston, TX | Bandziuk",
    metaDescription:
      "Handyman website design in Houston: jobs in line with Texas licensing, storm-season requests, drive-time zones, English and Spanish, AI answers. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["English and Spanish pages", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Call · Text", "Send a photo of the job", "Hablamos español", "Heights to Katy"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Simple handyman website for a Houston business, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Houston handyman website with job pages, photo request form, drive-time zones, Spanish pages and local SEO setup, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features a Houston handyman website needs",
      answer: "A Houston handyman website lists the jobs you can take under Texas licensing rules, handles a rush of requests after storms, prices trips by drive time across the metro, and has Spanish pages if your team speaks Spanish. A simple site costs 700–1,400 €, one with job pages, zones, Spanish pages and local SEO from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "list-checks", title: "A job list in line with Texas licensing", text: "Electrical, A/C and plumbing only with the license" },
        { _key: k("o"), iconName: "calendar", title: "A request form ready for storm season", text: "Urgent jobs first, a “booked until” notice" },
        { _key: k("o"), iconName: "map-pin", title: "Drive-time zones and a ZIP check", text: "Inside the Loop, Katy, Sugar Land, Spring" },
        { _key: k("o"), iconName: "message-square", title: "English and Spanish pages", text: "Written by people, linked for search engines" },
        { _key: k("o"), iconName: "image", title: "Photo uploads in every request", text: "Leak stains, fence boards, swollen doors" },
        { _key: k("o"), iconName: "sparkles", title: "Facts ChatGPT, Perplexity and Gemini can read", text: "Jobs, prices, areas and languages as text" },
      ],
      prices: [
        { _key: k("r"), label: "Simple Houston handyman website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Job pages, zones, Spanish pages, local SEO", value: "from 2,000 €", note: "design included", highlight: true },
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
      title: "Get a quote for your Houston handyman website",
      subtitle: "I reply within one business day with a proposed job list, a request form with photo upload and a fixed price.",
      contextLabel: "Business name, Google profile or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Do you or your team hold a Texas trade license?", options: ["Electrician (TDLR)", "Air conditioning and refrigeration (TDLR)", "Plumbing", "No trade license"] },
        { _key: k("z"), question: "Which languages do your customers speak?", options: ["English", "English and Spanish", "Mostly Spanish"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I design and build websites for handyman owner-operators and small teams in Houston and the surrounding cities. One person plans, designs and builds the site, at one fixed price."),
        p(
          "This page covers what is specific to Houston: Texas licensing, storm season, a metro area where drive time matters more than miles, and customers who speak English, Spanish or both. The general guide is on the ",
          link("handyman website design", "/handyman-website-design"),
          " page.",
        ),

        h2("Texas licensing rules on a Houston handyman website"),
        p("Texas does not license general handyman work at state level, which makes it easy to start. It does license the trades a handyman often runs into, and the website has to respect that line."),
        li("Electricians are licensed by the Texas Department of Licensing and Regulation (TDLR). Its list of exemptions from electrician licensing has no general handyman exemption."),
        li("Air conditioning and refrigeration contractors are licensed by TDLR as well."),
        li("Plumbers are licensed by the Texas State Board of Plumbing Examiners."),
        li("In the City of Houston, repairs that replace or repair existing structural members need a residential repair permit, and trade inspections are scheduled by a registered licensed contractor."),
        h3("Which Houston handyman jobs the website lists and which go to licensed trades"),
        p("Jobs you can take are listed with “from” prices. Light fixtures, outlets, A/C work and plumbing beyond simple fixes appear only if you hold the license, or the page names the licensed partner you bring in."),
        p("That keeps the site from promising work you cannot legally do, and it tells customers why some jobs cost more: a licensed trade is involved. Before launch you confirm what you and your team hold."),

        h2("A handyman job list for Houston heat, storms and humidity"),
        p("The climate shapes the work, and the job list uses the words Houston customers type:"),
        li("fence boards, posts and gates after wind and storms"),
        li("drywall and ceiling patches after a roof or pipe leak has been fixed"),
        li("doors and frames that swell and stick in humid weather"),
        li("weatherstripping and caulking so the cooled air stays inside"),
        li("TV mounting, furniture assembly and grab bars, the year-round small jobs"),
        h3("A storm-season request form for a Houston handyman"),
        p("The Atlantic hurricane season runs from June to November, and after a big storm requests come in all at once. The form asks whether the job is urgent and adds photos, so you can sort the list in one look."),
        p("When you are booked, a notice at the top of the site says until when and offers a waiting list. Customers stop calling to ask, and nobody waits for an answer that is not coming."),

        h2("Houston handyman service area: drive-time zones instead of miles"),
        p("Houston is a large metro, and an hour in traffic can cost more than a small job earns. The site describes the area the way customers do — by neighborhood and city — and prices it by zone."),
        p("For example: the Heights, Montrose, Bellaire, Meyerland and Spring Branch inside or near the Loop; Katy, Cypress, Spring, The Woodlands and Kingwood to the west and north; Sugar Land, Pearland and Pasadena to the south and east."),
        p("The request form checks the ZIP code first and shows the trip fee for that zone. A separate area page is added only where you have done jobs and can show them, not for every suburb on the map."),

        h2("English and Spanish on a Houston handyman website"),
        p("Houston has a large Spanish-speaking population, and many handyman teams speak Spanish on the job. If yours does, the site says so next to the call button, and the main pages exist in Spanish too."),
        p("The Spanish pages are written, not machine-translated, and linked to their English versions so Google shows each customer the right one. A language switch that only translates the menu does not count."),

        h2("Local SEO for a Houston handyman: Google Maps and “handyman near me”"),
        p("Most handyman customers choose from the map. A handyman without a shop is set up on Google as a service-area business: home address hidden, the cities and neighborhoods listed, the Handyman category and the same jobs as on the site."),
        p("Reviews that name the job and the area help more than general praise, and reviews written in Spanish are welcome — they show Spanish-speaking customers they will be understood."),
        p(
          "The setup is part of the full site. Ongoing work on the map and search results is described on the ",
          link("handyman SEO", "/seo-for-handyman-services"),
          " and ",
          link("local SEO services", "/services/local-seo-services"),
          " pages.",
        ),

        h2("A Houston handyman website for ChatGPT, Perplexity and Gemini: GEO and AEO"),
        p("People also ask AI assistants who can fix a fence in Katy or patch a ceiling in the Heights, in English or in Spanish. ChatGPT, Perplexity and Gemini recommend businesses they can read about."),
        p("They read jobs, prices, areas, languages and licenses written as text, with structured data describing the business. Facts inside images or a booking widget stay invisible to them."),
        p(
          "Making a site citable by AI assistants is called generative engine optimization (GEO); appearing in Google’s AI Overviews and other direct answers is answer engine optimization (AEO). More on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How a Houston handyman website project runs"),
        ol("Brief. You send your job list, rough prices, the areas you cover, any trade licenses, insurance, reviews and a few photos."),
        ol("Phone layouts. I design the first screen, the job list and the request form on a phone and agree them with you."),
        ol("Build. The site is fast and editable: you change prices, the storm notice and the job list yourself."),
        ol("Launch. Form, analytics and your Google profile are connected; Spanish pages go live with their English pairs."),
        p("I work remotely from Poland in English. My afternoon overlaps with the Houston morning, so calls are easy to schedule; invoices are in EUR."),

        h2("How much a handyman website in Houston costs"),
        p("You pay one price for design and build together, the same as for any handyman website I make:"),
        li("A simple handyman website — home page, job list with prices, about, service area, request form: 700–1,400 €."),
        li("A website with a page for each main job, photo request form, drive-time zones, Spanish pages and local SEO setup: from 2,000 €."),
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
      title: "Houston handyman website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Does a handyman in Houston need a state license?", "Texas does not license general handyman work at state level. Electrical and air conditioning work are licensed by TDLR and plumbing by the Texas State Board of Plumbing Examiners, so the site lists those jobs only if you hold the license or work with someone who does."],
          ["Can my website offer light fixture or ceiling fan installation?", "Only if you or a partner hold a Texas electrician license. TDLR’s list of exemptions from electrician licensing has no general handyman exemption; without a license the site leaves electrical work out or names the licensed electrician you bring in."],
          ["Should my handyman website be in Spanish too?", "If you or your team speak Spanish, yes. Written Spanish pages linked to their English versions bring customers who would rather explain the job in Spanish, and Google shows each language to the right people."],
          ["What happens to the request form after a hurricane?", "You switch on a notice that says how long you are booked and collect a waiting list. Urgent jobs with photos come to the top, so you can pick what to do first."],
          ["Will customers in Houston find me through ChatGPT, Gemini or Google AI Overviews?", "More often when the site gives them something to quote: jobs with prices, areas, languages and licenses as text. ChatGPT, Perplexity and Gemini repeat what they can read."],
          ["How much does a handyman website in Houston cost?", "700–1,400 € for a simple site, from 2,000 € for one with job pages, photo requests, drive-time zones, Spanish pages and local SEO setup. Design is included; after a short description of your business I give a fixed price."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a Houston handyman website: what to send me"),
        p(
          "Send your business name, a link to your Google profile or current site, the jobs you take with rough prices, the areas you cover, any trade licenses and the languages you speak with customers. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
