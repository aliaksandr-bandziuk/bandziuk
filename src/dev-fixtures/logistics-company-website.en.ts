// Landing page fixture: Transport and logistics company website development
// (EN), group «logistics-company». Rewrite of the existing old-template page
// (benefits → grid → text → steps → FAQ → CTA) on the landing template, same
// address.
// Kept from the old page: «A site serving two markets that never meet» (now
// with the keyword), structured quote request, pages per transport type,
// shipment status lookup, licences, insurance and fleet, driver recruitment,
// structured data and international search; all 6 old FAQ questions (the
// «Why separate pages…» one reworded); links to multilingual and Felgilab.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags):
// Felgilab — order status checked by phone number, four languages including
// Ukrainian; auto repair SEO — iPhone tap-to-call fix, PageSpeed ~40 → 90+,
// form enquiries; Cyprus platform — five languages; tyre storage — form saves
// every request even without JavaScript; anti-spam — −98% spam, no CAPTCHA.
// Owner’s rules: every page covers AI search; design included in the price.
import { p, h2, li, link, k } from "./pt";

export const logisticsCompanyWebsiteEn = {
  lang: "en",
  group: "logistics-company",
  slug: "logistics-company-website",
  title: "Transport company website development",
  heading: "Transport and Logistics Company Website Development",
  excerpt:
    "I build websites for transport and logistics companies: a quote request that captures route, cargo, weight and dates in one step, a page for every transport type, shipment status lookup for clients, licences and insurance in plain sight, a driver recruitment section and language versions for the markets you drive to.",
  seo: {
    metaTitle: "Logistics Company Website with Quote Requests | Bandziuk",
    metaDescription:
      "Transport and logistics website: freight quote form, pages by transport type, shipment tracking, licences, driver jobs, languages, AI search. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Quote in one form", "Refrigerated and ADR", "Track a shipment", "Drivers wanted"],
  heroVisual: "site",
  heroSite: {
    tone: "navy",
    brand: "Northline Cargo",
    domain: "northline-cargo.example",
    nav: ["Services", "Tracking", "Careers"],
    navCta: "Quote",
    title: "Road freight from Poland to Germany and the Benelux",
    subline: "Full and part loads, refrigerated and ADR. Send route, cargo and dates and get a price the same day.",
    phoneLine: "Quote in one form",
    primary: "Get a quote",
    secondary: "Track",
    banner: "Drivers wanted",
    bannerNote: "Routes, trucks and pay in detail",
    rows: ["Refrigerated | PL → DE", "Part loads | PL → NL"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Transport company website with service pages, a structured quote request and licences, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Logistics company website with pages by transport type, shipment status lookup, driver recruitment and several languages, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a logistics company website have?",
      answer: "A transport or logistics company website needs a quote request that collects route, cargo, weight, dimensions and dates in one step, a page for every transport type, shipment status lookup for existing clients, licences, insurance and fleet stated plainly, a recruitment section written for drivers and language versions for the markets you serve. A smaller site costs 700–1,400 €, one with transport-type pages, status lookup, recruitment and languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "file-text", title: "A quote request that is complete", text: "Route, cargo, weight and dates in one step" },
        { _key: k("o"), iconName: "layers", title: "Pages by transport type", text: "Refrigerated, ADR, oversized, part loads" },
        { _key: k("o"), iconName: "search", title: "Shipment status lookup", text: "Clients check without calling the dispatcher" },
        { _key: k("o"), iconName: "shield-check", title: "Licences and insurance", text: "Cargo insurance, permits and fleet in plain sight" },
        { _key: k("o"), iconName: "users", title: "Driver recruitment", text: "Routes, trucks, pay and time at home" },
        { _key: k("o"), iconName: "languages", title: "Markets and languages", text: "Each version works in its own country" },
      ],
      prices: [
        { _key: k("r"), label: "Transport company website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Transport types, tracking, recruitment, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: quote forms, status lookups and several languages",
      subtitle:
        "These sites deal with what a transport company’s site deals with: requests that must arrive complete, clients who want a status without a phone call and audiences in several languages. A Warsaw workshop’s site lets customers check the status of an order by phone number and runs in four languages, Ukrainian included. Before that rebuild, an audit of the same workshop’s old site took its PageSpeed score from about 40 to over 90, fixed tap-to-call on iPhones and added about 10% organic traffic. A Cyprus platform runs in five languages, a tyre-storage form saves every request even without JavaScript, and form spam on a real estate site dropped by 98% without a CAPTCHA.",
      picks: [
        "felgilab-wordpress-rebuild",
        "auto-repair-seo-and-ux-boost",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "tyre-storage-landing-page-with-editable-seo",
        "anti-spam-protection-for-website-forms",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your logistics company website",
      subtitle: "I reply within one business day with a proposed structure, the fields your quote request would collect and a fixed price.",
      contextLabel: "Company name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "How do freight enquiries reach you now?", options: ["By phone", "By email", "Through freight exchanges", "Through a form on the site"] },
        { _key: k("z"), question: "What matters most?", options: ["More direct shipper enquiries", "Hiring drivers", "Fewer status calls", "Clients abroad"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for road hauliers, freight forwarders, courier and moving companies, warehouses and logistics operators. I plan the structure, design and develop the site myself, build the quote request around what your dispatchers need to price a job, and hand over an admin panel for services, vacancies and news, at a price fixed before work starts."),

        h2("Logistics company website development: a site serving two markets that never meet"),
        p("A transport company’s site speaks to two groups that have nothing in common. Shippers — a production manager, a purchasing department, an e-commerce owner — want to know whether you cover their route and cargo, how fast you reply, what insurance you carry and how they will know where the goods are. Drivers want routes, trucks, pay, rotation and time at home. Most transport sites serve neither: a fleet photo, a list of countries and a phone number. Each audience gets its own path from the home page, with its own pages, language and call to action."),

        h2("A transport quote request built around route, cargo, weight and dates"),
        p("A form with “name, email, message” produces enquiries a dispatcher cannot price without three follow-up calls. The quote request asks what pricing actually depends on: loading and unloading places, dates, cargo type, weight, dimensions or number of pallets, temperature or ADR class, and whether the load is full or partial. On a phone it is a few short steps with a progress bar, not one long page. Every request is saved on the server before notifications go out, so nothing is lost if an email bounces, and spam is filtered without a CAPTCHA. For standardised services the form can show an indicative price; complex freight is quoted by a person."),

        h2("Pages by transport type: refrigerated, ADR, oversized, part loads"),
        p("Someone looking for refrigerated transport and someone moving an oversized machine are separate clients with separate searches. A single “services” page competes for neither. Each transport type gets its own page with the equipment, the routes, typical cargo, the documents involved and its own quote button that pre-fills the type. Routes with real demand — Poland to Germany, Poland to Scandinavia — can have their own pages too, which is what search engines show to people searching for a carrier on that lane."),

        h2("Shipment status lookup for existing clients"),
        p(
          "A large part of the calls to dispatch are one question: where is my cargo. A status lookup on the site — by reference number, phone number or another identifier you already use — answers it without a call. The status can come from your transport management system or be updated by dispatch in the admin panel. I built order status lookup by phone number on the ",
          link("Felgilab website", "/portfolio/felgilab-wordpress-rebuild"),
          " in the portfolio; for a haulier the same pattern works with a shipment number.",
        ),

        h2("Licences, insurance and fleet on the transport company website"),
        p("Handing over cargo is handing over responsibility, and shippers check before they do. Carrier’s liability insurance, the licence for international transport, ADR certificates, quality or safety certifications and the fleet — number, types, age, telematics — belong on the site in text, not in a PDF behind a contact form. They answer the questions a purchasing department asks before adding a new carrier, and they are what separates you from a broker with a phone."),

        h2("Driver recruitment section in the drivers’ languages"),
        p(
          "Drivers compare employers on routes, equipment, pay structure, rotation and time at home, and they do it on a phone. A recruitment section with that information written out, a vacancy page for each position with JobPosting data and an application short enough to finish in a truck cab brings in drivers a job board listing does not. Many drivers in Poland read Ukrainian, Russian or Belarusian more easily than Polish, so recruitment pages are written in their languages. How recruitment sites are built is covered on the ",
          link("recruitment agency website", "/recruitment-agency-website"),
          " page.",
        ),

        h2("International routes: language versions for each market"),
        p(
          "A shipper in Germany searches in German, one in the Netherlands in Dutch or English. Language versions with correct technical structure — their own addresses, hreflang, local contact details and the routes that matter in that market — are what make the site findable there, rather than one translated page competing with itself. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("A logistics company website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "Purchasing managers now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a refrigerated carrier from Poland to the Netherlands” or “an ADR haulier near Łódź”. The assistant answers from what it can read: transport types, routes, equipment, insurance and certifications written as text, with structured data for the company, its services and its vacancies. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a transport and logistics company website costs"),
        li("A transport company website with service pages, a structured quote request, licences and fleet: 700–1,400 €."),
        li("A logistics company website with pages by transport type and route, shipment status lookup, driver recruitment and several languages: from 2,000 €."),
        p(
          "Design is part of the price in both cases. The main variables are how complex the quote request is, whether status lookup connects to your system and how many languages you need. After launch you pay the hosting provider and the domain registrar, with no monthly fee to me. The steps of a build are on the ",
          link("website development", "/services/website-development"),
          " page, and all my prices are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Transport company website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a transport company cost?", "700–1,400 € for a site with service pages, a structured quote request, licences and fleet; from 2,000 € with pages by transport type, shipment status lookup, driver recruitment and languages. Design is included. Describe your services and I will give a fixed quote."],
          ["Can clients check where their cargo is?", "Yes. A status lookup by reference number, phone number or another identifier you already use lets clients check without calling. The status comes from your system or is updated by dispatch in the admin panel."],
          ["Can the site calculate transport prices?", "For standardised services, often yes: route, weight and cargo type can produce an indicative figure. Complex freight usually cannot be priced by a form and should be quoted by a person from a complete request."],
          ["Should each transport type have its own page?", "Yes, because they are separate searches by separate clients. Someone needing refrigerated transport and someone moving oversized cargo have nothing in common, and one services page ranks for neither."],
          ["Can we recruit drivers through the site?", "Yes, and it is worth treating as a real section rather than a footer link. Drivers compare employers on routes, equipment, pay and time at home, and they apply where that information is written out."],
          ["Will we be found for international routes?", "Language versions with correct technical structure make that possible: each version working in its own market, with its own addresses and hreflang, rather than competing with the others."],
          ["Can the site connect to our transport management system?", "In most cases yes, through the system’s API or an export, so shipment statuses or vacancies appear on the site without being entered twice."],
          ["Will shippers find us through ChatGPT?", "Increasingly, when there is something to quote: transport types, routes, equipment, insurance and certifications written as text. ChatGPT, Perplexity and Gemini repeat what they can read on your pages."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a logistics company website: what to send me"),
        p(
          "Send a link to your current site, the transport types and routes you cover, what a dispatcher needs to price a job, how clients ask about shipment status now, whether you are hiring drivers and which markets and languages matter. I will reply with a proposed structure, the quote request fields and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
