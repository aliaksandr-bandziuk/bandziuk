// Landing page fixture: Travel agency website development (EN), group
// «travel-agency». Rewrite of the existing old-template page (benefits → grid
// → portfolio → text → steps → FAQ → CTA) on the landing template, same
// address.
// Kept from the old page: «The question every visitor is already asking»
// (now with the keyword), what an agency adds, destination content, filterable
// offers, financial protection stated where it matters, complete enquiries,
// deposits, languages; all 6 old FAQ questions (the «Why publish destination
// content…» one reworded); links to tour operator SEO, catalogue and the
// Cyprus case.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags):
// residency guide — 12 countries, 450+ sources, enquiries from AI search;
// Cyprus platform — five languages, listings fed daily from developers (no
// positions or leads); education agency — one country to ten; Landi Room —
// Stripe and BLIK, unique access link, 100+ sales; education agency site —
// Next.js + Sanity, team edits it.
// Owner’s rules: every page covers AI search; design included in the price.
import { p, h2, li, link, k } from "./pt";

export const travelAgencyWebsiteEn = {
  lang: "en",
  group: "travel-agency",
  slug: "travel-agency-website",
  title: "Travel agency website development",
  heading: "Travel Agency Website Development",
  excerpt:
    "I build websites for travel agencies and tour operators: destination pages that reach people before they look for an agency, offers filterable by dates and budget, financial protection stated where the decision is made, enquiries that arrive complete, deposits paid online and language versions for international clients.",
  seo: {
    metaTitle: "Travel Agency Website with Tour Filters | Bandziuk",
    metaDescription:
      "Travel agency website: destination pages, tours filtered by dates and budget, financial protection, complete enquiries, deposits, languages, AI. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Spring departures", "Filter by dates and budget", "Every payment protected", "Deposit online"],
  heroVisual: "site",
  heroSite: {
    tone: "sand",
    brand: "Saltway Travel",
    domain: "saltway-travel.example",
    nav: ["Destinations", "Trips", "About"],
    navCta: "Enquire",
    title: "Small-group trips to Madeira, the Azores and Portugal",
    subline: "Trips you can filter by dates and budget. A registered tour operator with every payment protected.",
    phoneLine: "Spring departures",
    primary: "Find a trip",
    secondary: "WhatsApp",
    banner: "Your money protected",
    bannerNote: "Registration and guarantee details",
    rows: ["Madeira walking week | 7 nights", "Azores island hopping | 10 nights"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Travel agency website with destination and offer pages, financial protection and an enquiry form, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Travel agency website with offers filtered by dates and budget, destination content, online deposits and several languages, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a travel agency website have?",
      answer: "A travel agency website needs pages about the destinations you know, offers filterable by destination, dates, budget, duration and type with a page for each significant trip, registration, guarantees and insurance stated where people decide, an enquiry that captures dates, travellers and budget in one step, deposits paid online and language versions for international clients. A smaller site costs 700–1,400 €, one with filterable offers, destination content, deposits and languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "map-pin", title: "Destination pages", text: "Reach people while they still choose where to go" },
        { _key: k("o"), iconName: "list-checks", title: "Offers you can compare", text: "Destination, dates, budget, duration, type" },
        { _key: k("o"), iconName: "shield-check", title: "Financial protection in sight", text: "Registration, guarantees and insurance where it counts" },
        { _key: k("o"), iconName: "file-text", title: "Complete enquiries", text: "Dates, travellers, budget and preferences at once" },
        { _key: k("o"), iconName: "credit-card", title: "Deposits online", text: "Card, BLIK or transfer, with a confirmation" },
        { _key: k("o"), iconName: "languages", title: "Languages for your clients", text: "International clients and expatriate communities" },
      ],
      prices: [
        { _key: k("r"), label: "Travel agency website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Filterable offers, destinations, deposits, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: sites that sell a decision taken months in advance",
      subtitle:
        "What these have in common with a travel agency: the buyer researches for weeks across several languages, compares you with large platforms and needs figures and sources before trusting anyone. A residency guide compares twelve countries with more than 450 sources and brings enquiries from AI search. A Cyprus real estate platform runs in five languages with listings fed daily from developers. An education agency grew from one country to ten, and its team publishes on its own. A course page takes payment by Stripe and BLIK with a unique access link after purchase, with more than 100 sales.",
      picks: [
        "residency-by-investment-guide-with-sourced-figures",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "seo-case-study-education-agency",
        "full-multilingual-website-development-and-seo-for-student-services",
        "e-commerce-landing-page-with-secured-video-access",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your travel agency website",
      subtitle: "I reply within one business day with a proposed structure for destinations and offers, how enquiries and deposits would work and a fixed price.",
      contextLabel: "Agency name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you mainly sell?", options: ["Package tours", "Tailor-made trips", "Group and school trips", "Corporate travel"] },
        { _key: k("z"), question: "What matters most?", options: ["More direct enquiries", "Offers people can compare", "Deposits on the site", "Clients from abroad"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for travel agencies, tour operators, tailor-made travel specialists and companies organising group, school and corporate trips. I plan the structure, design and develop the site myself, build the offer catalogue and destination pages, connect enquiries and deposits, and hand over an admin panel where your team manages trips and content, at a price fixed before work starts."),

        h2("Travel agency website development: the question every visitor is already asking"),
        p("Travel agencies work under a condition most businesses do not: their customers could, in principle, do the job themselves. Flights and accommodation are a browser tab away, and everyone knows it. So every visitor arrives with an unspoken question: what do I get from you that I would not get by booking it myself? The answers exist, but they have to be made explicit: knowledge of a destination that is not in a search result, itineraries with enough moving parts that assembling them alone is difficult, someone accountable when something goes wrong. A site that does not say this competes on price with platforms it cannot beat on price."),

        h2("Destination pages that reach people before they look for an agency"),
        p("People search for places long before they search for agencies: what a trip somewhere involves, when to go, what it costs, whether it suits a family or someone travelling alone. An agency whose site says nothing about the destinations it knows is absent from every one of those searches and appears only to people already comparing agencies. Pages about the places you actually know — what the trip involves, the best months, a realistic budget, what people get wrong — catch visitors while they are still choosing where to go, and each one leads to the trips you run there."),

        h2("Tour offers filterable by destination, dates, budget and type"),
        p(
          "Tours presented as static blocks or downloadable PDFs cannot be compared, and a visitor who cannot compare on your site compares somewhere they can. Offers are filterable by destination, dates, budget, duration and type — active, family, city, cruise — and each significant trip has its own page with the itinerary, what is included, departure dates, price and places left. Filters serve the visitor already on your site; the pages behind them are what search engines show. The approach is described on the ",
          link("catalog website with filters", "/catalog-website-with-filters"),
          " page.",
        ),

        h2("Financial protection, licences and guarantees where the decision happens"),
        p("Paying a substantial sum now for something that happens in six months is an act of trust that people are right to think about. Registration as a tour operator, the insolvency guarantee, insurance and what happens to the client’s money if a trip is cancelled are the argument, not the fine print. Most agency sites bury them in the footer. They belong next to the price and the booking button on every trip page, written in plain words, with a page that explains the details for those who want them."),

        h2("Travel enquiries that arrive complete"),
        p("An enquiry that says “please send me offers” starts a round of questions. The enquiry asks for dates or a date range, the number of adults and children, the budget range, the destination or the type of trip and any preferences — accessibility, a room type, a special occasion — in one structured step. Your first reply can then be a proposal. Every enquiry is saved on the server before notifications go out, and spam is stopped without a CAPTCHA."),

        h2("Deposits and trip payments on the travel agency website"),
        p("Where you want it, the client pays a deposit or the full price on the site by card, BLIK or transfer, receives a confirmation and the remaining payment schedule, and your team sees the booking with its payment status. For tailor-made trips, a payment link can be sent after the proposal is accepted. On a course page in the portfolio, payment by Stripe and BLIK with a unique link after purchase has handled more than 100 sales."),

        h2("A travel agency website in several languages"),
        p(
          "Agencies serving international clients, expatriate communities or incoming tourists need language versions, and the technical setup matters as much as the translation: each version with its own addresses and hreflang, prices and contact details for its market, and destination content written for its readers. A purely domestic operator may not need them. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("SEO for travel agencies and tour operators: destination and trip pages"),
        p(
          "Trips by destination, “things to do” searches, reviews on Google and Tripadvisor and how platforms such as Viator or GetYourGuide fit next to direct bookings are covered on the ",
          link("SEO for tour operators", "/seo-for-tour-operators"),
          " page. For an agency, the structure matters first: a page for every destination you sell, a page for every significant trip and the agency’s details in structured data, so that search engines can show each of them separately.",
        ),

        h2("A travel agency website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "Travellers now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a small-group walking trip to Madeira in April” or “a family trip to the Azores with a registered operator”. The assistant answers from what it can read: destinations, itineraries, departure dates, prices, what is included and the agency’s registration written as text, with structured data for the agency and its trips. A catalogue in a PDF or an offer in an image gives it nothing to quote. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a travel agency website costs"),
        li("A travel agency website with destination and offer pages, financial protection and an enquiry form: 700–1,400 €."),
        li("A travel agency website with offers filtered by dates and budget, destination content, online deposits and several languages: from 2,000 €."),
        p(
          "Design is part of the price in both cases. The main variables are how many offers need to be filterable, how much destination content is planned, whether payments are handled online and how many languages you need. After launch you pay the hosting provider, the domain registrar and the payment provider’s fees, with no monthly fee to me. The steps of a build are on the ",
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
      title: "Travel agency website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a travel agency cost?", "700–1,400 € for a site with destination and offer pages, financial protection and an enquiry form; from 2,000 € with offers filtered by dates and budget, destination content, online deposits and languages. Design is included. Describe your agency and I will give a fixed quote."],
          ["Does destination content help people book without us?", "Some of it, yes. But people search destinations long before they search agencies, and an agency invisible at that stage only ever meets clients already comparing agencies. Good destination pages also show what you add, which is the argument for booking with you."],
          ["Can clients pay a deposit on the site?", "Yes. Card, BLIK or transfer payment handles deposits or full payments depending on how you sell. Given that travel is paid months in advance, a clear payment schedule and confirmation matter as much as the payment itself."],
          ["Should we display our licensing and guarantees prominently?", "Yes, and more prominently than most agencies do. A client is transferring a significant sum for something months away; registration, guarantees and insurance are a decisive reason to book with you, not a footnote."],
          ["How should travel offers be organised?", "Filterable by what clients actually decide on — destination, dates, budget, duration, type — with each significant offer on its own page. Filters serve the visitor already on your site, the pages bring in visitors from search."],
          ["Do we need language versions?", "It depends on who you sell to. Agencies serving international clients or expatriate communities generally do; a purely domestic operator may not. If you do, the technical setup matters as much as the translation."],
          ["Can our team add trips and departure dates?", "Yes. Trips, itineraries, departure dates, prices and places left are edited in the admin panel without a developer, or come from your booking system where it has an export or an API."],
          ["Will travellers find our agency through ChatGPT?", "Increasingly, when there is something to quote: destinations, itineraries, dates, prices and your registration written as text. ChatGPT, Perplexity and Gemini repeat what they can read on your pages, not what sits in a PDF catalogue."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a travel agency website: what to send me"),
        p(
          "Send a link to your current site, the destinations and trip types you sell, roughly how many offers you run in a season, where trips and prices are kept now, how clients enquire and pay, your registration and guarantees, and which languages your clients read. I will reply with a proposed structure for destinations and offers and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
