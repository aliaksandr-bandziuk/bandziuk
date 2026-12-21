// Landing page fixture: Hotel website development (EN), group
// «hotel-website». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Development page (booking engine, rooms, languages, speed); the look lives
// on /hotel-website-design, Google and AI on /hotel-seo, holiday homes on
// /vacation-rental-website-design, B&Bs on /bed-and-breakfast-website-design —
// each linked once.
// Kept from the old page (keyword H2s): direct bookings vs OTA commission;
// booking engine on the hotel’s own site; a reason to book direct; room type
// pages; multilingual setup; fast galleries; local content and structured
// data; all 6 old FAQ questions.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md): Cyprus real estate
// platform — five languages, no positions or lead numbers; renovation company
// — premium photo-led site, 96/98/100/100; education agency — multilingual,
// team edits it; Landi Room — Stripe and BLIK; Milan psychotherapist —
// bilingual, seen in ChatGPT answers.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const hotelWebsiteEn = {
  lang: "en",
  group: "hotel-website",
  slug: "hotel-website",
  title: "Hotel website development",
  heading: "Hotel Website Development for Direct Bookings",
  excerpt:
    "I build websites for hotels and guesthouses that take bookings directly: the booking engine or channel manager you use, room pages guests can compare, a clear reason to book on your site, language versions set up correctly and photo galleries that stay fast on a phone.",
  seo: {
    metaTitle: "Hotel Website with a Booking Engine from €700 | Bandziuk",
    metaDescription:
      "Hotel website for direct bookings: booking engine integration, room pages, book-direct offer, languages, fast galleries, Google and AI answers. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Book direct · best rate", "Rooms to compare", "Check availability", "EN · DE · PL"],
  heroVisual: "site",
  heroSite: {
    tone: "sand",
    brand: "The Linden House",
    domain: "lindenhouse.example",
    nav: ["Rooms", "Breakfast", "Location"],
    navCta: "Book direct",
    title: "A small boutique hotel by the old harbour",
    subline: "Best available rate and late checkout when you book on our own site.",
    phoneLine: "Check-in from 3 p.m.",
    primary: "Check availability",
    secondary: "See the rooms",
    banner: "Book direct",
    bannerNote: "Best available rate and flexible cancellation",
    rows: ["Double room | harbour view", "Family suite | two rooms"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Hotel or guesthouse website with room pages, a booking engine link and a book-direct offer, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Hotel website with an integrated booking engine, several languages, room types, restaurant or event pages, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a hotel website have?",
      answer: "A hotel website needs the booking engine on its own pages, a clear reason to book direct, a page for every room type, language versions with correct routing, photo galleries that load fast on a phone, and area pages with hotel structured data for Google and AI assistants. A smaller site costs 700–1,400 €, one with an integrated booking engine, several languages and extra sections from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "calendar-check", title: "Booking engine on your own site", text: "Your engine or channel manager, no leaving for a platform" },
        { _key: k("o"), iconName: "tag", title: "A reason to book direct", text: "Rate, late checkout or breakfast, said where guests decide" },
        { _key: k("o"), iconName: "layers", title: "Room type pages", text: "Beds, size, view, what is included, comparable at a glance" },
        { _key: k("o"), iconName: "languages", title: "Correct language versions", text: "Own addresses and hreflang for each market" },
        { _key: k("o"), iconName: "image", title: "Fast photo galleries", text: "Sharp photos that still load on mobile data" },
        { _key: k("o"), iconName: "sparkles", title: "Area pages and hotel data for AI", text: "What is nearby, how to get there, Hotel structured data" },
      ],
      prices: [
        { _key: k("r"), label: "Hotel or guesthouse website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Integrated booking engine, languages, sections", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: photo-led and multilingual websites that close the request",
      subtitle:
        "These sites solve what a hotel site has to: guests in several languages, choices made on photos, and a request or payment taken on the site itself. A Cyprus real estate platform runs in five languages and grows from search without bought links. A renovation company’s premium site is built around large interior photos and still scores 96/98/100/100. An education agency’s site serves students from ten countries and its team edits it alone. Landi Room takes payment through Stripe and BLIK, and a psychotherapist’s bilingual site in Milan shows up in ChatGPT answers.",
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
        "e-commerce-landing-page-with-secured-video-access",
        "psychotherapist-website-milan",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your hotel website",
      subtitle: "I reply within one business day with a proposed page list, how your booking engine would connect and a fixed price.",
      contextLabel: "Hotel name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Where do most bookings come from now?", options: ["Booking.com and Expedia", "Our own site and phone", "Airbnb and holiday-home platforms", "Tour operators and agencies"] },
        { _key: k("z"), question: "What does the property have?", options: ["Up to ten rooms", "A larger hotel", "A restaurant or spa", "Event or conference space"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build hotel websites for owners and managers of independent hotels, guesthouses and boutique properties: I design and develop the site myself, connect your booking engine, and hand over an admin panel your front desk can use, at a price fixed before work starts. A hotel is one of the few businesses where the value of its own website can be counted exactly: every reservation that moves from a platform to your site keeps the commission and the guest."),

        h2("Direct bookings vs OTA commission: what a hotel keeps"),
        p("Every reservation made through Booking.com, Expedia or another platform carries a commission, usually a double-digit share of the stay, and with it goes the guest relationship: their contact details, their preferences, the chance to invite them back. Most hotel websites still do not take bookings at all. A guest arrives, likes what they see, and goes back to a platform to reserve, because that is where the button was. The site did the persuading and handed the transaction to someone who charges for it."),

        h2("A booking engine on the hotel’s own website"),
        p("Fixing that starts with the booking path itself. The site connects to the booking engine or channel manager you already use, so a guest picks dates, sees real availability and rates and completes the reservation without leaving your pages:"),
        li("a date and guest picker on every page, leading straight to availability"),
        li("rates and availability read from your system, so nobody maintains two calendars"),
        li("the engine styled to match the site, so the last step does not feel like another company"),
        li("booking analytics that show where guests drop off between dates and payment"),
        p(
          "If you do not use a booking engine yet, I help you choose one that fits the size of the property. The general method of building booking into a site is on the ",
          link("website with online booking", "/website-with-online-booking"),
          " page.",
        ),

        h2("A clear reason for guests to book direct"),
        p("A booking engine alone does not change habits, because guests believe platforms are cheaper or safer. Whatever you can offer — the best available rate, free late checkout, breakfast, a room upgrade, flexible cancellation, a welcome drink — has to be stated plainly where the decision happens: next to the dates, on every room page and in the confirmation. Reviews from the platforms can be shown on your own site too, so the guest does not need to go back to check them."),

        h2("Room type pages that help guests choose"),
        p("Platforms are good at one thing in particular: making rooms comparable. Your own site often is not — rooms appear as a gallery rather than as choices. Each room type gets its own page with:"),
        li("beds, size, view, floor and bathroom, stated as facts rather than adjectives"),
        li("what is included: breakfast, parking, minibar, Wi-Fi, accessibility"),
        li("enough photos to judge, including the bathroom and the view from the window"),
        li("the rate from your booking engine and a button that opens it with that room selected"),

        h2("A multilingual hotel website with correct language versions"),
        p(
          "Guests come from many countries and search in their own languages, so versions are not optional for most properties. Translation is the easy part. Without correct routing — each language on its own addresses, hreflang links, a switcher that keeps the guest on the same room page — the versions compete with each other and some of them disappear from search. Texts are written for each market by a person: a German family and a British couple ask different questions. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("Hotel photo galleries that load fast on mobile"),
        p("Hotels are chosen on photos, and photos are what make hotel sites slow, especially on the phones where most browsing happens. Every image is served in a modern format at the size the screen needs, galleries load as the guest scrolls, and the first screen shows one strong photo and the dates picker instead of a heavy slider. The site stays sharp and opens quickly on mobile data."),

        h2("Local content and hotel structured data for Google and AI search"),
        p(
          "Guests search for the place before they search for a hotel: what to see, how to get from the airport or station, where to park, what is open in winter. Pages about the area answer those questions and bring visitors in early. Hotel structured data names the property, its address, star rating, amenities and check-in times, matching the Google Business Profile. Ongoing work on Google hotel results, reviews and rankings is on the ",
          link("hotel SEO", "/hotel-seo"),
          " page.",
        ),

        h2("A hotel website that ChatGPT, Perplexity and Gemini can read"),
        p("Travellers now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a quiet hotel near the old town with parking and a family room” or “a dog-friendly guesthouse by the lake”. The assistant answers from what it can read. So room facts, amenities, policies, distances and the area go into the HTML as text, not only into photos and the booking engine’s script. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. A psychotherapist’s site I built in Milan works this way, and its new pages already appear in ChatGPT answers."),
        p(
          "Staying in those answers month after month is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Hotel website templates or a custom hotel website"),
        p(
          "Hotel website templates and the sites that come with booking systems put a property online quickly, and for a small guesthouse that is a fair start. Their limits show with several languages, room pages that compare, area content, structured data and a book-direct offer placed where it works. A custom site is built on WordPress or Next.js around your rooms and your booking engine, and the domain, the code and the content stay with you. How the site looks — the first screen, the booking bar, the room layout — is covered on the ",
          link("hotel website design", "/hotel-website-design"),
          " page. Apartments and holiday homes are on the ",
          link("vacation rental website design", "/vacation-rental-website-design"),
          " page, and small inns on the ",
          link("bed and breakfast website design", "/bed-and-breakfast-website-design"),
          " page.",
        ),

        h2("How much a hotel website costs"),
        li("A hotel or guesthouse website with room pages, a link to your booking engine, a book-direct offer and area pages: 700–1,400 €."),
        li("A hotel website with an integrated booking engine, several languages, many room types and restaurant, spa or event pages: from 2,000 €."),
        p(
          "Design is part of the price in both cases. The booking engine or channel manager is paid to its provider. After launch you pay the hosting and the domain, with no monthly fee to me. The steps of a build are on the ",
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
      title: "Hotel website development: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a hotel website cost?", "700–1,400 € for a site with room pages, a link to your booking engine, a book-direct offer and area pages; from 2,000 € with an integrated booking engine, several languages and extra sections. Design is included. Describe the property and I will give a fixed quote."],
          ["Can it connect to our booking system?", "In most cases yes, through your booking engine or channel manager, so availability and rates stay in one place and nobody maintains two calendars. Which integration is possible depends on what you use; that is one of the first things we check."],
          ["Will guests actually book direct instead of using platforms?", "Some will, if you give them a reason and make it easy. Guests default to platforms out of habit, so whatever you offer for booking direct has to be visible at the moment of decision, next to the dates."],
          ["How many languages do we need?", "As many as your guests arrive with, which for most properties is more than one. Just as important is the setup: each version on its own addresses with hreflang, so it works in its own market instead of competing with the others."],
          ["Can we manage rooms and rates ourselves?", "Yes. Room descriptions, photos, seasonal content and offers are edited in an admin panel; rates and availability stay in your booking system and the site reads them from there."],
          ["Will the site help with search visibility?", "Yes, through pages about the area that guests search before choosing a hotel, and through hotel structured data that supports map and hotel results. Ongoing rankings and reviews are covered on the hotel SEO page."],
          ["Should we leave Booking.com once the site takes bookings?", "Usually not. Platforms bring guests who would not find you otherwise; your own site wins back the ones who already know you and returning guests. Both channels work side by side."],
          ["Will travellers find the hotel through ChatGPT?", "Increasingly, when there is something to quote: room facts, amenities, policies and the area written as text. ChatGPT, Perplexity and Gemini repeat what they can read, so information kept only in photos or inside the booking engine stays invisible to them."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a hotel website: what to send me"),
        p(
          "Send a link to your current site or your listing on a booking platform, the number of room types, the booking engine or channel manager you use, the languages your guests speak and what you can offer for booking direct. I will reply with a proposed page list and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
