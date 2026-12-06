// Landing page fixture: vacation rental SEO (EN), group «vacation-rental-seo».
// NEW page, stage 3 of the GSC marked-queries plan (06.12.2026).
//
// Why it exists. GSC: «seo service for holiday rentals» lands on /hotel-seo at
// position 86 — the hotel page cannot hold it. DataForSEO 06.12
// (research/dataforseo/vacation-rental-demand.tsv), US per month: airbnb seo /
// seo airbnb / seo for airbnb 110 each, vacation rental marketing 90 (CPC
// $47), vacation rental seo 70, seo for vacation rentals 70, vacation rental
// keywords 30, vacation rental marketing agency 30, airbnb seo tips 30, short
// term rental seo 10. UK: 10 each; «holiday let» demand is guests, not owners.
//
// NOT on this page: «vacation rental website» 320 and «… design» 70 — the site
// itself, /vacation-rental-website-design (its SEO H2 is renamed to point
// here); hotels and B&Bs, /hotel-seo. Airbnb SEO is covered honestly: ranking
// inside Airbnb follows Airbnb's own rules; what an outside specialist can do
// with a listing, and where the own website starts.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const vacationRentalSeoEn = {
  lang: "en",
  group: "vacation-rental-seo",
  slug: "vacation-rental-seo",
  title: "Vacation rental SEO",
  heading: "Vacation Rental SEO: Direct Bookings from Google, Airbnb Visibility and AI Answers",
  excerpt:
    "I do SEO for vacation rentals — owners with one to a few properties and property managers: pages that rank for the destination and the kind of stay, listings that read well on Airbnb and VRBO, and facts AI assistants can quote, measured in direct bookings.",
  seo: {
    metaTitle: "Vacation Rental SEO and Airbnb SEO for Direct Bookings",
    metaDescription:
      "SEO for vacation rentals and property managers: Airbnb listing visibility, direct booking pages, vacation rental keywords and AI answers. Audit from €250.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Owners and property managers", "Audit from €250", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Lake cabin, sleeps 6", "Book direct, no fees", "Dogs welcome", "Check availability"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Vacation rental SEO audit: website, listings, Google profile and AI answers", price: 250, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "One-off work: property and area pages, listing texts, structured data", price: 250, maxPrice: 700, currency: "EUR", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Monthly SEO for vacation rentals or a property manager", price: 800, currency: "EUR", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which tasks does SEO for vacation rentals include?",
      answer: "SEO for vacation rentals covers a page for each property and area that ranks for how guests search, listing texts that work on Airbnb and VRBO, direct booking pages connected to your calendar, a Google profile where your rental qualifies, and facts ChatGPT can quote. An audit costs from €250, monthly SEO from €800.",
      items: [
        { _key: k("o"), iconName: "search", title: "Vacation rental keywords from real searches", text: "Destination, property type, occasion, amenities" },
        { _key: k("o"), iconName: "layers", title: "A page per property and per area", text: "Bedrooms, beds, rules and distances as text" },
        { _key: k("o"), iconName: "file-text", title: "Airbnb and VRBO listing texts", text: "Titles, descriptions and photos that convert" },
        { _key: k("o"), iconName: "phone", title: "Direct booking pages", text: "Calendar and price from your PMS or channel manager" },
        { _key: k("o"), iconName: "map-pin", title: "Google profile and area guides", text: "Where your type of rental qualifies" },
        { _key: k("o"), iconName: "sparkles", title: "Named by ChatGPT and AI Overviews", text: "Facts an assistant can quote and check" },
      ],
      prices: [
        { _key: k("r"), label: "Vacation rental SEO audit", value: "from €250", note: "one-off" },
        { _key: k("r"), label: "Monthly SEO for rentals or a property manager", value: "from €800 / month", note: "pages, listings, AI visibility", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "SEO portfolio: property and booking-led websites I have built and optimized",
      subtitle:
        "First, a multilingual property platform in Cyprus with listings, filters and search visibility built without bought links. Then multilingual and booking-led sites — the same work a vacation rental needs: a page per property, several languages and a short path to a booking.",
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "full-multilingual-website-development-and-seo-for-student-services",
        "renovation-and-investment-website-with-premium-design",
        "tyre-storage-landing-page-with-editable-seo",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for SEO for your vacation rentals",
      subtitle: "I reply within one business day with what I would fix first on your site and listings, and a fixed price.",
      contextLabel: "Your website or a listing link",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "How many properties do you rent out?", options: ["One", "Two to five", "Six to twenty", "More than twenty"] },
        { _key: k("z"), question: "Where do most bookings come from now?", options: ["Airbnb", "Booking.com or VRBO", "My own website", "Repeat guests and referrals"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I do SEO for vacation rentals: owners with one to a few properties and property managers with many. The work covers your own website, your listings on Airbnb and VRBO and the facts AI assistants read, and it is measured in direct bookings, not in traffic."),

        h2("SEO for vacation rentals: who this page is for"),
        p("A vacation rental lives on two kinds of visibility. Platforms bring most first bookings, and they charge for each one. Your own site and Google bring guests who book direct, return next year and tell friends. Vacation rental SEO works on both, but the second is where the money stays with you."),
        li("owners with one to five properties who depend on Airbnb or VRBO and want a share of direct bookings"),
        li("property managers with many units who need a site that ranks for areas and property types, not only for their name"),
        li("cabins, villas, apartments, cottages and glamping sites; hotels and B&Bs are covered on the hotel SEO page"),

        h2("Airbnb SEO: ranking a listing inside Airbnb versus being found on Google"),
        p("Airbnb SEO usually means one thing: getting a listing higher in Airbnb's own search. That order is set by Airbnb, with its own algorithm and rules. Airbnb says it weighs things like reviews and photos, how often a listing is booked or saved, price, location and how complete the listing is."),
        p("What an outside specialist can do inside Airbnb is limited and worth knowing before you pay anyone:"),
        li("a title and description written around what guests filter and search for: area, bedrooms, parking, pets, workspace"),
        li("every amenity and house rule filled in, because filters hide listings that leave them blank"),
        li("photos ordered so the first five answer the questions guests ask"),
        li("the same facts on Airbnb, VRBO, Booking.com and your site, so nothing contradicts"),
        p("Anyone promising a fixed Airbnb ranking is promising something Airbnb does not let outsiders control. Google is different: there, your own site can rank for “cabin with hot tub near [lake]” and keep the booking fee."),

        h2("Vacation rental keywords: destination, property type, occasion and amenities"),
        p("Guests rarely search for a property name. They search for a place and a kind of stay, and the best vacation rental keywords combine both:"),
        li("destination and area: the town, the beach, the ski lift, the old town, the lake"),
        li("property type and size: cabin, villa, apartment, cottage, sleeps eight, three bedrooms"),
        li("occasion: family holiday, girls' trip, wedding guests, remote work month, ski week"),
        li("amenities that decide the booking: hot tub, pool, pet friendly, parking, EV charger"),
        p("I check these in search data for your area and choose the ones a small site can realistically win. “Apartments in [town] with parking” is a fair target; “vacation rentals in [country]” usually is not."),

        h2("Direct booking pages: property pages, calendars and Google listings"),
        p("A direct booking only happens if the guest can see the dates, the price and the rules without leaving your site. Each property page carries:"),
        li("bedrooms, beds, bathrooms, maximum guests, check-in and house rules written as text"),
        li("the availability calendar and total price from your PMS or channel manager"),
        li("distances to what guests come for: the beach, the station, the slopes"),
        li("reviews you are allowed to show and a clear cancellation and deposit policy"),
        p(
          "Google also shows vacation rentals in its own listings with prices and availability. Properties get there through connectivity partners such as channel managers, under rules Google sets; your site is the official page those listings point to. How the site itself is built is on the ",
          link("vacation rental website design", "/vacation-rental-website-design"),
          " page.",
        ),

        h2("Vacation rental marketing: where SEO fits next to platforms, ads and email"),
        p("Vacation rental marketing is wider than search: platform listings, paid ads, social media, email to past guests, partnerships with local businesses. A vacation rental marketing agency often sells all of it as one package. I do the search part — your site, your listings' texts and AI visibility — and build the site when it needs building. I do not run ads or social accounts."),
        p("The cheapest channel for most owners is the one already paid for: past guests. A simple page for returning guests and an email before the season often brings more direct bookings than any new campaign."),

        h2("SEO for property managers with many units"),
        p("A property manager with twenty or two hundred units has a different search problem: one site, many properties, many areas. What works:"),
        li("area pages that group properties the way guests search: by neighbourhood, beach or resort"),
        li("property pages generated from your PMS without duplicate titles or thin text"),
        li("owner-facing pages for the other half of the business: property owners looking for a manager"),
        li("structured data for each property, so search engines and assistants read them as separate stays"),

        h2("Local SEO for vacation rentals: Google Business Profile and area guides"),
        p(
          "Some types of rental qualify for a Google Business Profile and some do not; Google's rules decide, and a profile created against them can be removed. Where it fits, it brings searches like “cabins near me”. Area guides — restaurants, walks, rainy-day plans, parking — earn links and give guests a reason to stay on your site. The mechanics of map results are on the ",
          link("local SEO services", "/services/local-seo-services"),
          " page.",
        ),

        h2("Vacation rental SEO in ChatGPT and Google AI Overviews (GEO, AEO)"),
        p("Travelers now ask ChatGPT, Perplexity, Gemini or Google's AI Overviews for “a dog-friendly cabin by a lake for six” or “an old-town apartment with parking”. Assistants recommend what they can read and check in more than one place. For a rental, generative engine optimization (GEO) and answer engine optimization (AEO) mean:"),
        li("bedrooms, beds, amenities, pet rules, distances and prices written as text on your own pages"),
        li("structured data that matches your platform listings"),
        li("the same property name and facts on your site, Airbnb, VRBO and Booking.com"),
        li("area pages that answer the questions guests ask before they choose"),
        p(
          "I check what assistants say about your properties before and after the work. More on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much vacation rental SEO costs"),
        li("SEO audit — website, listings, Google profile and AI answers: from €250, one-off, with fixes in order of impact."),
        li("One-off work — property and area pages, listing texts, structured data, booking tracking: €250–700."),
        li("Monthly SEO for vacation rentals or a property manager — new pages, listings, AI visibility and reports in bookings: from €800 per month."),
        p(
          "An owner with one or two properties often gets most of the result from the audit and a few strong pages. Hotels are on the ",
          link("hotel SEO", "/hotel-seo"),
          " page; all prices are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Vacation rental SEO: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does SEO for vacation rentals cost?", "An audit costs from €250, one-off work €250–700, and monthly SEO from €800 per month. The number of properties and areas and whether the site needs rebuilding move the price; I give a fixed figure after a short description."],
          ["Can you improve my Airbnb ranking?", "Partly. Airbnb sets the order with its own algorithm. I can rewrite the title and description around what guests filter for, fill every amenity, order the photos and keep the facts consistent across platforms. Nobody outside Airbnb can promise a position."],
          ["Do I need my own website if I am on Airbnb?", "Not to start. It pays once you want direct bookings without platform fees, returning guests and a page that ranks for your area. Even one property page with a calendar and clear rules can do that."],
          ["Which vacation rental keywords should I target?", "Destination plus property type plus what decides the stay: “cabin with hot tub near [lake]”, “apartment with parking in [old town]”. Broad phrases like “vacation rentals in [country]” are owned by platforms and rarely worth chasing."],
          ["Does a vacation rental qualify for a Google Business Profile?", "Some do and some do not; Google's rules depend on the type of rental and how guests are received. I check that before creating anything, because a profile created against the rules can be removed."],
          ["How long before SEO brings direct bookings?", "Listing changes can show within weeks. New property and area pages usually need two to four months to rank, so work done before the season pays during it."],
          ["Will travelers find my rental through ChatGPT?", "Increasingly, when there is something to quote: bedrooms, amenities, pet rules, distances and prices as text, and the same facts on your site and listings. ChatGPT, Perplexity and Gemini repeat what they can read and check."],
          ["Do you work with property managers?", "Yes. For managers with many units the work is about area pages, property pages generated from the PMS without duplicates, and pages for property owners looking for a manager."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order vacation rental SEO: what to send me"),
        p(
          "Send your website if you have one, links to your listings, the areas and number of properties, and where bookings come from now. I will reply with what I would fix first and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
