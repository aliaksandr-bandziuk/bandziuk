// Landing page fixture: Restaurant website development (EN), group
// «restaurant-website». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Development page (what the site does); the look lives on
// /restaurant-website-design, map pack and Google on /restaurant-seo,
// lighter cafe sites on /cafe-website — each linked once.
// Kept from the old page: the menu as pages, not a PDF; hours and a live
// open indicator; table bookings; private events as their own path; local
// markup; photos and language versions; builder vs custom (keyword H2);
// all 6 old FAQ questions.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md): Felgilab — live
// open/closed indicator, photo quote form, four languages; Landi Room —
// Stripe and BLIK payment; tyre storage — the owner edits everything,
// PageSpeed 100 on mobile; DJ site — booking form, under one second.
// Restaurants under NDA mentioned once, positively (owner's rule).
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const restaurantWebsiteEn = {
  lang: "en",
  group: "restaurant",
  slug: "restaurant-website",
  title: "Restaurant website development",
  heading: "Restaurant Website Development",
  excerpt:
    "I build restaurant websites: a menu written as pages your team updates the same day, opening hours that are always right, table bookings, a proper path for private events and the facts that Google, ChatGPT and other assistants quote when someone looks for a place to eat.",
  seo: {
    metaTitle: "Restaurant Website with Menu and Bookings from €700",
    metaDescription:
      "Restaurant website: menu as pages, not a PDF, live opening hours, table bookings, private events, map visibility and AI answers. Design included, from 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Open now · until 11 p.m.", "Menu as a page", "Book a table", "Private dining"],
  heroVisual: "site",
  heroSite: {
    tone: "warm",
    brand: "Olive & Ember",
    domain: "olive-ember.example",
    nav: ["Menu", "Private dining", "Find us"],
    navCta: "Book a table",
    title: "Wood-fired Mediterranean kitchen on Harbor Street",
    subline: "Kitchen open until 10 p.m. A private room for birthdays and team dinners.",
    phoneLine: "Open today 12 p.m.–11 p.m.",
    primary: "Book a table",
    secondary: "See the menu",
    banner: "Sunday family lunch",
    bannerNote: "Set menu to share, booking recommended",
    rows: ["Grilled octopus | starters", "Lamb shoulder | to share"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Restaurant website with the menu as pages, hours, location and a booking request, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Restaurant website with table bookings, private events, deposits and language versions, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a restaurant website have?",
      answer: "A restaurant website needs the menu as pages the kitchen edits, opening hours with a live open-now line, table bookings on the site or through your system, a page for private events with an enquiry form, local markup for the map and facts written as text for AI assistants. A simpler site costs 700–1,400 €, one with bookings, events, deposits and languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "utensils", title: "The menu as pages, not a PDF", text: "Dishes and prices the kitchen changes the same day" },
        { _key: k("o"), iconName: "clock", title: "Hours and a live open-now line", text: "Kitchen hours, holidays and closures always right" },
        { _key: k("o"), iconName: "calendar-check", title: "Table bookings", text: "On your site or through the system you already use" },
        { _key: k("o"), iconName: "users", title: "Private events and groups", text: "Formats, capacity, an enquiry form and a deposit" },
        { _key: k("o"), iconName: "map-pin", title: "Map and local markup", text: "Restaurant structured data that matches your Google profile" },
        { _key: k("o"), iconName: "sparkles", title: "Facts AI assistants can quote", text: "Cuisine, dishes, hours and prices as plain text" },
      ],
      prices: [
        { _key: k("r"), label: "Restaurant website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Bookings, events, deposits, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: websites for local businesses found on a phone",
      subtitle:
        "These sites do what a restaurant site does: say whether the place is open, take a request or a payment in a few taps and stay easy for the owner to change. A Warsaw wheel workshop has a site with a live open or closed line based on its real hours, a quote form that takes photos and four languages. Landi Room, a Warsaw salon, takes payment through Stripe and BLIK, the same flow a deposit for a private dinner needs. A tyre-storage business has a page in three languages that the owner edits himself and that scores 100 on mobile PageSpeed, and a DJ’s site with a booking form loads in under one second. I have also built websites for restaurants whose owners asked me not to show them publicly.",
      picks: [
        "felgilab-wordpress-rebuild",
        "e-commerce-landing-page-with-secured-video-access",
        "tyre-storage-landing-page-with-editable-seo",
        "official-website-for-dj-and-producer-sasha-dith",
        "renovation-and-investment-website-with-premium-design",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your restaurant website",
      subtitle: "I reply within one business day with a proposed page list, a note on how bookings and events would work and a fixed price.",
      contextLabel: "Restaurant name, Instagram or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you have now?", options: ["Instagram and a Google listing only", "A builder site with a PDF menu", "An older WordPress or custom site", "A second venue is opening"] },
        { _key: k("z"), question: "What should the site do first?", options: ["Show the menu and hours", "Take table bookings", "Fill private events and group dinners", "Serve guests in several languages"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build restaurant websites for owners and managers: I design and develop the site myself, connect bookings and payments, and hand over an editor the team uses from the floor, at a price fixed before work starts. Almost every visit to a restaurant site answers one of three questions — what do they serve, are they open, can I get a table — and the site does its job when all three are answered on a phone in a few seconds."),

        h2("Restaurant website menu: real pages, not a PDF"),
        p("The most-opened part of a restaurant site is usually delivered in the least usable form. A PDF menu has to be pinched and zoomed on a phone, search engines cannot read it, and it goes out of date the first time a dish changes, because editing a file after every change is enough friction that nobody does it. A menu written as pages fixes all three:"),
        li("dishes grouped the way guests read them, each with a short description, price and allergen or dietary notes"),
        li("a lunch menu, a set menu or a seasonal page that the kitchen switches on and off from the admin panel"),
        li("“sold out” and “today only” notes changed in seconds by whoever runs the floor"),
        li("Menu structured data, so search engines and assistants understand what you serve"),
        p("People search for dishes and cuisines far more often than for restaurant names. A menu written as text is what lets them reach you that way."),

        h2("Opening hours and a live open-now line on a restaurant website"),
        p("Checking whether a place is open is one of the most common things people do before leaving home. Wrong hours are worse than missing ones: missing hours make someone call, wrong hours send them to a closed door. On the site the regular hours, the kitchen closing time and the exceptions — a holiday, a private event that closes the room — are separate fields, and a line at the top says whether you are open now and until when. I built exactly this kind of live indicator for a Warsaw workshop whose customers check before they travel."),

        h2("Table bookings on a restaurant website"),
        p(
          "A guest who has decided should not have to call during service to say so. Bookings either run on the site — date, time, party size, a note for allergies or a high chair — or through the reservation system you already use, embedded so that availability lives in one place. Confirmations and a reminder go out automatically. The general method, with deposits and reminders, is on the ",
          link("website with online booking", "/website-with-online-booking"),
          " page.",
        ),

        h2("Private dining and group bookings: their own page, not a line in the contact form"),
        p("Group dinners, birthdays, team events and closed evenings are often the most profitable nights of a month, and on most restaurant sites they are one sentence on the contact page. Given a page of their own, they become something people can plan around:"),
        li("the formats you offer: a private room, a closed restaurant, a set menu, a standing reception"),
        li("how many guests each format suits and how far ahead to ask"),
        li("an enquiry form that asks for the date, number of guests, budget range and dietary needs, so you answer with a price instead of a round of questions"),
        li("a deposit paid online where that suits you, with the same payment flow I built for a Warsaw salon"),

        h2("Local search for a restaurant website: address, hours and structured data"),
        p(
          "Most guests find a restaurant on a map. The site supports that with Restaurant structured data — cuisine, address, hours, price range, menu link, accepted bookings — matching your Google Business Profile word for word, and with pages that answer local questions: parking, the nearest stop, terrace seating, step-free access. Ongoing work on map rankings, reviews and the Google profile is on the ",
          link("restaurant SEO", "/restaurant-seo"),
          " page.",
        ),

        h2("Food photos and language versions without a slow website"),
        p(
          "Restaurants are chosen on photos, and photos are what make restaurant sites slow on a phone. Every image is served in a modern format at the size the screen needs, so the gallery stays sharp and the menu still opens at once. Venues in city centres and tourist areas also need the menu in English and other languages: each version gets its own address and hreflang links, and dishes are translated by a person, not a machine — “pierogi” needs explaining, not translating. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("A restaurant website that ChatGPT, Perplexity and Gemini can read"),
        p("Guests now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a quiet Italian place near the station with a private room” or “somewhere open after 10 p.m. with vegan options”. The assistant answers from what it can read on your pages and in your Google listing. So the facts go into the HTML as text: cuisine and dishes, prices, hours and kitchen hours, private dining, dietary options, the neighbourhood. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. A psychotherapist’s site I built in Milan works this way, and its new pages already appear in ChatGPT answers."),
        p(
          "Staying in those answers month after month is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Restaurant website builder or a custom website"),
        p("A restaurant website builder — a general one such as Wix or Squarespace, or a platform made for restaurants — puts a simple site online in a day for a monthly fee. For a small place with a short menu that rarely changes, that is a reasonable start."),
        p(
          "The limits appear exactly where this page is about: a menu the kitchen edits as pages, hours that are always right, bookings without a portal’s commission, private events, language versions and local markup. A builder offers each in a basic form, but the site cannot be shaped around them, and leaving later usually means building again. A custom site is built on WordPress or Next.js around your menu and your bookings, and the domain, the code and your guest list stay with you. How the site looks — the photos, the first screen, the menu layout — is covered on the ",
          link("restaurant website design", "/restaurant-website-design"),
          " page. A coffee shop needs a lighter site with ordering up front — see ",
          link("cafe website", "/cafe-website"),
          ".",
        ),

        h2("How much a restaurant website costs"),
        li("A restaurant website with the menu as pages, hours, location, photos and a booking request: 700–1,400 €."),
        li("A restaurant website with table bookings, a private events page with deposits, language versions and integrations: from 2,000 €."),
        p(
          "Design is part of the price in both cases. After launch you pay the hosting provider and the domain registrar, with no monthly fee to me. The steps of a build are described on the ",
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
      title: "Restaurant website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a restaurant website cost?", "700–1,400 € for a site with the menu as pages, hours, location and a booking request; from 2,000 € with table bookings, private events, deposits and language versions. Design is included. I fix the price after seeing your menu and how you take bookings now."],
          ["Can we update the menu ourselves?", "Yes, and that is the point of not using a PDF. Dishes, prices and availability are edited the same day by whoever runs the floor, from a phone too, without a developer. A menu that is awkward to update stops being accurate."],
          ["Why does it matter that the menu is not a PDF?", "It is hard to read on a phone, where most people open it; search engines and AI assistants cannot read it, so you are found only by your name, not by the food you serve; and it drifts out of date because updating a file is extra work."],
          ["Can the site show whether we are open right now?", "Yes, from your real schedule, including a kitchen that closes before the room and holiday exceptions. I built this kind of live indicator for a Warsaw workshop whose customers check before they travel."],
          ["Can guests book a table?", "Yes, either on the site or through the reservation system you already use, so availability stays in one place. Which suits you depends on how you manage the floor now; that is one of the first things we settle."],
          ["Do we need language versions?", "If visitors from abroad eat with you, yes. The menu especially is worth translating by a person, and each version needs its own addresses and hreflang so it reaches its own guests instead of competing with the others."],
          ["How long does it take to build a restaurant website?", "A simpler site usually takes two to four weeks from the brief. With bookings, events and several languages, plan on five to seven weeks; entering the menu and preparing photos take the most time."],
          ["Will guests find us through ChatGPT?", "Increasingly, when there is something to quote: dishes and cuisine named in text, prices, hours and the neighbourhood. ChatGPT, Perplexity and Gemini repeat what they can read, so a menu kept in a PDF or an image stays invisible to them."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a restaurant website: what to send me"),
        p(
          "Send a link to your Instagram, Google listing or current site, your menu with prices, your opening and kitchen hours, how you take bookings now and whether private events matter to you, and the languages your guests speak. I will reply with a proposed page list and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
