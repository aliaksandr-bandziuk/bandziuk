// Landing page fixture: Handyman website design in Miami (EN), group
// «handyman-website-design-miami». New page, EN only. US city pilot,
// 08.12.2026 (claude/us-geo-pilot-2026-12-08.md): Boston, Houston, Miami, Tulsa.
// Demand: «website design for handyman miami» 10/mo (Ads floor). SERP 08.12:
// 4 city pages in top 10, all on domains under 200 referring domains (median
// 179), plus «best handyman websites» articles; AI Overview present.
// What is specific: Florida Statutes ch. 489 — the minor-work exemption under
// $2,500 that is lost by advertising as a contractor (489.103(9)), local
// governments barred from requiring a license for handyman services
// (489.117(4)(a)1), licensed contractors’ number in every advertisement
// (489.119(5)(b), 2024 text); hurricane season; condo buildings; English and
// Spanish.
// Facts: flsenate.gov Chapter 489 (2026 and 2024 texts, read 08.12.2026).
// Condo rules are stated as «often», not as law. No population figures.
// Owner’s rules: never say there are no clients from the visitor’s segment;
// every page covers AI search (ChatGPT, Perplexity, Gemini, GEO, AEO); no
// competitor names; no invented figures.
import { p, h2, h3, li, ol, link, k } from "./pt";

export const handymanWebsiteDesignMiamiEn = {
  lang: "en",
  group: "handyman-website-design-miami",
  slug: "handyman-website-design-miami",
  title: "Handyman website design in Miami",
  heading: "Handyman Website Design in Miami",
  excerpt:
    "Handyman website design for Miami owner-operators: wording that keeps you inside Florida’s minor-work exemption, a job list for condos and houses, hurricane-season requests, and English and Spanish pages.",
  seo: {
    metaTitle: "Website Design for Handymen in Miami, FL | Bandziuk",
    metaDescription:
      "Handyman website design in Miami: wording that fits Florida handyman rules, condo jobs, hurricane-season requests, English and Spanish, AI answers. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Wording that fits Florida law", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Call · Text · WhatsApp", "Send a photo of the job", "Hablamos español", "Brickell to Kendall"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Simple handyman website for a Miami business, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Miami handyman website with job pages, photo request form, condo information, Spanish pages and local SEO setup, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features a Miami handyman website needs",
      answer: "A Miami handyman website describes your work in words that fit Florida’s rules for unlicensed minor work, lists condo and house jobs separately, handles requests before and after storms, and has Spanish pages if you serve Spanish speakers. A simple site costs 700–1,400 €, one with job pages, Spanish pages and local SEO from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "shield-check", title: "Wording that fits Florida’s handyman rules", text: "“Handyman”, not “contractor”, unless you are licensed" },
        { _key: k("o"), iconName: "list-checks", title: "Jobs within the minor-work limit, priced “from”", text: "And a line on what needs a licensed contractor" },
        { _key: k("o"), iconName: "file-text", title: "Condo jobs with the building’s paperwork", text: "Insurance certificate, work hours, elevator" },
        { _key: k("o"), iconName: "calendar", title: "A request form for hurricane season", text: "Storm prep and clean-up, a “booked until” notice" },
        { _key: k("o"), iconName: "message-square", title: "English and Spanish pages", text: "Written by people, linked for search engines" },
        { _key: k("o"), iconName: "sparkles", title: "Facts ChatGPT, Perplexity and Gemini can read", text: "Jobs, prices, areas and languages as text" },
      ],
      prices: [
        { _key: k("r"), label: "Simple Miami handyman website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Job pages, condo info, Spanish pages, local SEO", value: "from 2,000 €", note: "design included", highlight: true },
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
      title: "Get a quote for your Miami handyman website",
      subtitle: "I reply within one business day with a proposed job list, a request form with photo upload and a fixed price.",
      contextLabel: "Business name, Google profile or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Do you hold a Florida contractor license?", options: ["Yes", "No, I do minor work only", "I work with a licensed contractor"] },
        { _key: k("z"), question: "Where do most of your jobs happen?", options: ["Houses", "Condo buildings", "Both"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I design and build websites for handyman owner-operators and small teams in Miami and across Miami-Dade. One person plans, designs and builds the site, at one fixed price."),
        p(
          "This page covers what is specific to Miami: Florida’s rules on how a handyman may describe the work, condo buildings, hurricane season and customers who speak English, Spanish or both. The general guide is on the ",
          link("handyman website design", "/handyman-website-design"),
          " page.",
        ),

        h2("Florida handyman rules and the wording on a Miami handyman website"),
        p("In Florida, the words on a handyman website have legal weight. Chapter 489 of the Florida Statutes exempts minor work from contractor licensing, but the exemption has conditions, and one of them is about advertising."),
        li("Work of a casual, minor or inconsequential nature is exempt when the total contract price for labor, materials and everything else is under $2,500 (section 489.103(9))."),
        li("Splitting a larger job into smaller contracts to stay under that amount does not count."),
        li("The exemption does not apply to a person who advertises as a contractor or presents themselves as qualified to engage in contracting."),
        li("A city or county may not require a license for handyman services (section 489.117(4)(a)1)."),
        li("A licensed contractor must show the registration or certification number in every advertisement (section 489.119(5)(b))."),
        h3("Which words a Miami handyman website uses and which it avoids"),
        p("If you do not hold a contractor license, the site calls you a handyman and describes small repairs. Words such as “contractor”, “general contractor” or “licensed and certified” stay off the page unless they are true."),
        p("If you do hold a license, the number appears in the header and on every quote, as text. Either way, the wording is checked against the statute before launch, and you confirm what applies to you."),

        h2("A handyman job list for Miami condos and houses"),
        p("Many Miami customers live in condo buildings, and a condo job starts before the handyman arrives. Buildings often ask for a certificate of insurance, set work hours and want the service elevator booked."),
        p("The site says that you handle this paperwork, which is a reason to pick you over someone who does not. Condo and house jobs are listed separately, in the words customers use:"),
        li("condos: TV and shelf mounting, closet systems, door and lock repairs, caulking around tubs and windows, small fixes before a rental or a sale"),
        li("houses: fence and gate repairs, window screens, pressure-washed patios, small repairs inside and out"),
        li("everywhere: furniture assembly, grab bars, punch lists for owners who rent the place out"),
        h3("A hurricane-season request form for a Miami handyman"),
        p("The Atlantic hurricane season runs from June to November. Before a storm, people want small preparation jobs done; after one, requests come in all at once."),
        p("The form asks whether the job is urgent and takes photos. When you are booked, a notice at the top says until when and offers a waiting list, so customers stop calling to ask."),

        h2("Miami handyman service area: neighborhoods and cities across Miami-Dade"),
        p("Miami-Dade is a patchwork of cities and neighborhoods, and customers search by name: a handyman in Brickell, in Coral Gables, in Doral."),
        p("The site lists the places you really drive to as text — for example Brickell, Downtown, Coconut Grove, Coral Gables, Little Havana, Wynwood, Miami Beach, North Miami, Aventura, Doral, Hialeah and Kendall."),
        p("The request form checks the ZIP code first and shows a trip fee for farther areas. A separate area page is added only where you have done jobs and can show them."),

        h2("English and Spanish on a Miami handyman website"),
        p("In Miami many customers would rather explain a leak or a broken lock in Spanish. If you speak it, the site says so next to the call button, and the main pages exist in Spanish too."),
        p("The Spanish pages are written, not machine-translated, and linked to their English versions so Google shows each customer the right one. A WhatsApp button sits next to call and text, because many customers use it."),

        h2("Local SEO for a Miami handyman: Google Maps and “handyman near me”"),
        p("Most handyman customers choose from the map. A handyman without a shop is set up on Google as a service-area business: home address hidden, the areas listed, the Handyman category and the same jobs as on the site."),
        p("Reviews that name the job and the building or neighborhood help more than general praise; reviews in Spanish show Spanish-speaking customers they will be understood."),
        p(
          "The setup is part of the full site. Ongoing work on the map and search results is described on the ",
          link("handyman SEO", "/seo-for-handyman-services"),
          " and ",
          link("local SEO services", "/services/local-seo-services"),
          " pages.",
        ),

        h2("A Miami handyman website for ChatGPT, Perplexity and Gemini: GEO and AEO"),
        p("People also ask AI assistants who can mount a TV in a Brickell condo or fix a gate in Kendall, in English or in Spanish. ChatGPT, Perplexity and Gemini recommend businesses they can read about."),
        p("They read jobs, prices, areas, languages and the condo paperwork you handle when it is written as text, with structured data describing the business. Facts inside images stay invisible to them."),
        p(
          "Making a site citable by AI assistants is called generative engine optimization (GEO); appearing in Google’s AI Overviews and other direct answers is answer engine optimization (AEO). More on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How a Miami handyman website project runs"),
        ol("Brief. You send your job list, rough prices, the areas you cover, whether you hold a license, insurance, reviews and a few photos."),
        ol("Phone layouts. I design the first screen, the job list and the request form on a phone and agree them with you."),
        ol("Build. The site is fast and editable: you change prices, the storm notice and the job list yourself."),
        ol("Launch. Form, WhatsApp, analytics and your Google profile are connected; the wording is checked against Florida’s rules once more."),
        p("I work remotely from Poland in English. My afternoon overlaps with the Miami morning, so calls are easy to schedule; invoices are in EUR."),

        h2("How much a handyman website in Miami costs"),
        p("You pay one price for design and build together, the same as for any handyman website I make:"),
        li("A simple handyman website — home page, job list with prices, about, service area, request form: 700–1,400 €."),
        li("A website with a page for each main job, photo request form, condo information, Spanish pages and local SEO setup: from 2,000 €."),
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
      title: "Miami handyman website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Does a handyman in Miami need a license?", "Florida exempts minor work under $2,500 in total from contractor licensing, and a city or county may not require a license for handyman services. Larger or licensed-scope work needs a licensed contractor. The site describes only the work you may do."],
          ["Can I call myself a contractor on my handyman website?", "Not without a contractor license. Under section 489.103(9), the minor-work exemption does not apply to someone who advertises as a contractor or presents themselves as qualified to engage in contracting."],
          ["I am a licensed contractor who also takes small jobs. What changes?", "Florida requires your registration or certification number in every advertisement, so it goes in the header and on every quote as text. You can then describe the larger work your license covers."],
          ["Should my handyman website be in Spanish too?", "If you speak Spanish with customers, yes. Written Spanish pages linked to their English versions bring customers who would rather explain the job in Spanish, and a WhatsApp button makes the first message easy."],
          ["Will customers in Miami find me through ChatGPT, Gemini or Google AI Overviews?", "More often when the site gives them something to quote: jobs with prices, areas, languages and condo paperwork as text. ChatGPT, Perplexity and Gemini repeat what they can read."],
          ["How much does a handyman website in Miami cost?", "700–1,400 € for a simple site, from 2,000 € for one with job pages, photo requests, condo information, Spanish pages and local SEO setup. Design is included; after a short description of your business I give a fixed price."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a Miami handyman website: what to send me"),
        p(
          "Send your business name, a link to your Google profile or current site, the jobs you take with rough prices, the areas you cover, whether you hold a license and the languages you speak with customers. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
