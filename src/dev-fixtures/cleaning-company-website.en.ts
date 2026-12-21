// Landing page fixture: Cleaning company website development (EN), group
// «cleaning-company». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Kept from the old page: price calculator, homes vs businesses, trust
// (vetted, insured staff, keys), photo-based estimates, recurring cleaning,
// local search by area; the keyword H2s «Cleaning company website design…» and
// «Carpet cleaning website design…»; all 6 old FAQ questions; links to
// /carpet-cleaning-seo and /pressure-washing-website-design.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags):
// Felgilab — photo quote form, price and timeline from photos; investment
// platform — returns calculator; tyre storage — seasonal landing the owner
// edits, form saves every request; Landi Room — Stripe and BLIK payment;
// anti-spam case — server-side filtering, no CAPTCHA.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const cleaningCompanyWebsiteEn = {
  lang: "en",
  group: "cleaning-company",
  slug: "cleaning-company-website",
  title: "Cleaning company website development",
  heading: "Cleaning Company Website Development",
  excerpt:
    "I build websites for cleaning companies: a calculator that shows a price before anyone has to call, separate paths for homes and businesses, photo quotes for after-renovation jobs, plain answers about who holds the keys, recurring cleaning booked online and pages for every area you cover.",
  seo: {
    metaTitle: "Cleaning Company Website with a Price Calculator | Bandziuk",
    metaDescription:
      "Cleaning company website: instant price calculator, homes and offices, photo quotes, vetted and insured staff, recurring bookings, local search, AI. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Instant price", "Homes · Offices", "Photo quote", "Book weekly cleaning"],
  heroVisual: "site",
  heroSite: {
    tone: "teal",
    brand: "BrightNest Cleaning",
    domain: "brightnest.example",
    nav: ["Homes", "Offices", "Prices"],
    navCta: "Get a price",
    title: "Home and office cleaning in Riverside",
    subline: "See your price in a minute. Vetted, insured cleaners who come back every week.",
    phoneLine: "Free slots this week",
    primary: "Get a price",
    secondary: "WhatsApp",
    banner: "After-renovation cleaning",
    bannerNote: "Send photos, get an exact quote",
    rows: ["Regular clean | weekly", "Deep clean | one-off"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Cleaning company website with services, prices, areas and a quote form, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Cleaning company website with a price calculator, photo quotes, recurring bookings and separate home and business sections, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a cleaning company website have?",
      answer: "A cleaning company website needs a calculator that shows a price straight away, separate paths for homes and businesses, photo quotes for harder jobs, plain answers about vetted and insured staff and keys, recurring cleaning booked online, and a page for each area you cover with local markup. A smaller site costs 700–1,400 €, one with a calculator, photo quotes, recurring bookings and two sections from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "target", title: "A price calculator", text: "Area, rooms, frequency and type of work in, a price out" },
        { _key: k("o"), iconName: "users", title: "Homes and businesses apart", text: "Two paths, two sets of questions and answers" },
        { _key: k("o"), iconName: "camera", title: "Photo quotes for harder jobs", text: "After-renovation and deep cleans without a site visit" },
        { _key: k("o"), iconName: "shield-check", title: "Trust made explicit", text: "Vetted, insured staff, keys and damage handled in writing" },
        { _key: k("o"), iconName: "refresh-cw", title: "Recurring cleaning online", text: "Weekly or fortnightly schedules with payment" },
        { _key: k("o"), iconName: "map-pin", title: "A page for every area", text: "Local markup that matches your Google profile" },
      ],
      prices: [
        { _key: k("r"), label: "Cleaning company website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Calculator, photo quotes, recurring, two sections", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: local service websites that take orders through the site",
      subtitle:
        "These sites do what a cleaning company site does: give a price or a quote without a call and take the order on a phone. A Warsaw wheel workshop gets most requests with photos through a form that returns a price and a timeline, and that form did more for its enquiries than anything else on the site. An investment education platform has a calculator that turns a few inputs into a number. A tyre-storage page for seasonal ads is edited by its owner and saves every request before notifications go out. Landi Room takes payment by card and BLIK, and a real estate site stopped form spam without a CAPTCHA.",
      picks: [
        "felgilab-wordpress-rebuild",
        "investment-platform-with-ai-guided-learning",
        "tyre-storage-landing-page-with-editable-seo",
        "e-commerce-landing-page-with-secured-video-access",
        "anti-spam-protection-for-website-forms",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your cleaning company website",
      subtitle: "I reply within one business day with a proposed page list, how the price calculator would work for your services and a fixed price.",
      contextLabel: "Company name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Who are your clients?", options: ["Homes and flats", "Offices and businesses", "Both", "Short-term rentals and Airbnb hosts"] },
        { _key: k("z"), question: "What should the site do first?", options: ["Show a price straight away", "Take photo quotes for big jobs", "Sign up regular cleaning", "Win office contracts"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for cleaning companies: I design and develop the site myself, build the price calculator and booking, and hand over an admin panel your office manager can use, at a price fixed before work starts. Someone looking for cleaners arrives with two questions — what will it cost, and can I trust these people in my home — and almost every site in the field answers the first with “contact us” and the second not at all."),

        h2("Cleaning company website design: price and trust decide, and most sites answer neither"),
        p("The price question is the more surprising omission, because cleaning can genuinely be calculated. Area, number of rooms and bathrooms, frequency, routine or deep clean, windows, oven, balcony — a handful of inputs gives a defensible estimate. A calculator that shows a number on the spot turns a visitor who was only comparing into a booking, because the first firm that answers the question usually wins. Trust is the second question, and the one competitors leave open: you are asking for access to someone’s home or office, often with keys and nobody there."),

        h2("A price calculator on a cleaning company website"),
        p("The calculator is built around how you actually price:"),
        li("the type of cleaning: regular, deep, end of tenancy, after renovation, office"),
        li("size: square metres or rooms and bathrooms, whichever your team uses"),
        li("frequency, with the discount for weekly or fortnightly visits shown next to the one-off price"),
        li("extras: windows, oven, fridge, ironing, balcony"),
        p("Prices and rules live in the admin panel, so a change in rates is one edit. The result leads straight to booking a date or sending the request, with the chosen options already filled in."),

        h2("Separate pages for home cleaning and office cleaning"),
        p("A household booking a flat clean and a facility manager arranging office cleaning under contract are different buyers. A household decides on price and convenience in an afternoon; a company signs a contract, needs invoicing, references, cover when a cleaner is ill and a fixed team, and decides over weeks. Each gets its own pages, its own questions and its own form: a calculator for homes, a request for a site visit and a proposal for offices. One page addressed to both persuades neither."),

        h2("Photo quotes for after-renovation and deep cleaning"),
        p("After-renovation work and heavily soiled spaces cannot be priced from a description, and the usual answer is a site visit that costs both sides time. Letting the client upload photos with the request gives an accurate quote without leaving the office. For a Warsaw wheel workshop I built exactly this: customers send photos and get a price and a timeline, and that one form did more for the number of enquiries than anything else on the site."),

        h2("Vetted, insured cleaners: trust on a cleaning company website"),
        p("Who your people are, how they are vetted, whether the company is insured, how keys are handed over and stored, and what happens if something is broken — these answers are the strongest differentiator available, precisely because most competitors never give them. The site states them plainly on a page of their own and next to every booking button: real team photos where staff agree, a short description of the hiring process, the insurance, the key policy and the damage procedure in writing."),

        h2("Recurring cleaning booked online"),
        p(
          "Regular cleaning is where the business is; one-off jobs are the way in. The site makes signing up for a weekly or fortnightly schedule as easy as booking once: pick the day, the frequency and the time window, pay by card or BLIK, get reminders and move a visit with one tap. Payment can be per visit or monthly, handled where you want it. The general method is on the ",
          link("website with online booking", "/website-with-online-booking"),
          " page.",
        ),

        h2("Carpet cleaning website design: prices by room and rug size, photo quotes and booking"),
        p(
          "Carpet and upholstery cleaners need the same two answers with their own inputs: the number of rooms, the rug size, the fabric, stains such as pet urine. A good carpet cleaning website shows a price per room or per square metre, accepts a photo of the stain with the request and books a time slot. Getting found for those searches is on the ",
          link("carpet cleaning SEO", "/carpet-cleaning-seo"),
          " page, and exterior cleaning on the ",
          link("pressure washing website design", "/pressure-washing-website-design"),
          " page.",
        ),

        h2("Local search for a cleaning company: a page for every area you cover"),
        p(
          "Cleaning is bought by district and neighbourhood. The site gets a page for each area you actually cover, with something specific to say about it — the buildings, the parking, the time to get there — and LocalBusiness structured data with the service area, matching your Google Business Profile. Ongoing work on map rankings and reviews is on the ",
          link("local SEO services", "/services/local-seo-services"),
          " page.",
        ),

        h2("A cleaning company website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "People now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “an insured cleaning company near me that does end-of-tenancy cleans” or “office cleaners who work evenings”. The assistant answers from what it can read. So services, prices, areas, insurance and the way you vet staff go into the HTML as text, not only into a calculator script, with structured data that names them. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Cleaning company website builder or a custom site"),
        p(
          "A builder template gets a cleaning company online in a day, and for a sole trader that is a reasonable start. Its limits show with a real price calculator, photo uploads, recurring bookings, two client paths and area pages. A custom site is built on WordPress or Next.js around how you price and book, and the domain, the code and your client list stay with you. More in the guide ",
          link("website builder vs custom development", "/blog/website-builder-vs-custom-development"),
          ".",
        ),

        h2("How much a cleaning company website costs"),
        li("A cleaning company website with services, prices, areas and a quote form: 700–1,400 €."),
        li("A cleaning company website with a price calculator, photo quotes, recurring bookings and separate home and business sections: from 2,000 €."),
        p(
          "Design is part of the price in both cases. After launch you pay the hosting provider and the domain registrar, with no monthly fee to me. The steps of a build are on the ",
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
      title: "Cleaning company website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a cleaning company cost?", "700–1,400 € for a site with services, prices, areas and a quote form; from 2,000 € with a price calculator, photo quotes, recurring bookings and separate home and business sections. Design is included. Describe your company and I will give a fixed quote."],
          ["Can the site calculate a price automatically?", "Yes, and in this field it is the most valuable feature. Area, rooms, frequency and service type give an estimate at once, before any contact. Prices and rules are edited in the admin panel."],
          ["How are jobs priced that a form cannot calculate?", "Photos solve most of them. For after-renovation or heavily soiled work, the client uploads images with the request and you quote without a site visit. I built this kind of photo quote form for a Warsaw workshop, and it brought more enquiries than any other change."],
          ["Should private and commercial clients have separate sections?", "Yes, if you serve both. A household decides on price and convenience within a day, a company on contracts, invoicing and references over weeks. A single page for both persuades neither."],
          ["Can clients set up regular cleaning through the site?", "Yes. Weekly or fortnightly schedules are set up online with payment per visit or monthly, reminders before each visit and the option to move one with a tap."],
          ["Will we appear in searches for our area?", "The site supports it with LocalBusiness structured data, the correct service area and a page for each district you cover. Map rankings also depend on your Google profile and reviews."],
          ["How should the site talk about keys and insurance?", "Everything, plainly: how staff are vetted, the insurance you hold, how keys are handed over and stored, and what happens if something is damaged. Most competitors stay silent, so this is where you stand out."],
          ["Will people find us through ChatGPT?", "Increasingly, when there is something to quote: services, prices, areas and insurance written as text. ChatGPT, Perplexity and Gemini repeat what they can read, so prices hidden inside a calculator alone stay invisible to them."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a cleaning company website: what to send me"),
        p(
          "Send a link to your current site or Google listing, your services and how you price them, the areas you cover, whether you serve homes, businesses or both, and how clients book now. I will reply with a proposed page list, how the calculator would work and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
