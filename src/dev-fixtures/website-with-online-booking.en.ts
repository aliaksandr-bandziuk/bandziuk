// Landing page fixture: Website with online booking (EN), group
// «online-booking». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Cross-industry page: the booking method itself. Industry pages (dental
// clinic, hotel, restaurant, fitness studio) link here and are linked back
// once each.
// Kept from the old page: what phone and message booking costs; booking that
// lives in the site, not a widget; real availability synced; reminders;
// deposits; messenger as a second path; client data; booking platforms vs
// own booking; all 6 old FAQ questions.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md): Landi Room — Stripe
// and BLIK, a unique link for each buyer; Felgilab — photo quote form, order
// status by phone number; tyre storage — the form works without JavaScript
// and saves every enquiry before notifications, spam stopped without
// reCAPTCHA; anti-spam case — server-side filtering, −98% spam; DJ site —
// booking form.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry; no promised
// percentages for no-shows.
import { p, h2, li, link, k } from "./pt";

export const websiteWithOnlineBookingEn = {
  lang: "en",
  group: "online-booking",
  slug: "website-with-online-booking",
  title: "Website development with online booking",
  heading: "Website with Online Booking: Booking Built into Your Site",
  excerpt:
    "I build websites with booking built into them rather than bolted on: real availability from the calendar your team already uses, automatic confirmations and reminders, deposits by card or BLIK, a messenger path for people who never fill in forms, and client data handled on purpose.",
  seo: {
    metaTitle: "Website with Online Booking System from €700 | Bandziuk",
    metaDescription:
      "Website with online booking: real calendar availability, reminders, deposits, messenger booking and careful client data handling. Design included, from 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Free slots today", "Pick a stylist", "Deposit at booking", "Reminder the day before"],
  heroVisual: "site",
  heroSite: {
    tone: "rose",
    brand: "Lumen Hair Studio",
    domain: "lumenhair.example",
    nav: ["Services", "Stylists", "Prices"],
    navCta: "Book now",
    title: "Haircuts and colour on Elm Street",
    subline: "Pick a stylist and a free time in a minute. A reminder arrives the day before.",
    phoneLine: "Free slots today",
    primary: "Book online",
    secondary: "WhatsApp",
    banner: "Colour consultation",
    bannerNote: "Deposit at booking, counted toward the visit",
    rows: ["Women’s cut | today", "Full colour | this week"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Website with a booking calendar, confirmations and reminders, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Website with booking synced to your system, several staff and services, deposits and a messenger path, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which features should a website with online booking have?",
      answer: "A website with online booking needs a booking flow that belongs to the site, real availability synced with the calendar your team uses, automatic confirmations and reminders, deposits or prepayment where they make sense, a messenger path next to the form and deliberate handling of client data. A site with a simple booking calendar costs 700–1,400 €, one with booking synced to your system, several staff, deposits and messengers from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "calendar-check", title: "Booking that lives in your site", text: "Your design, your domain, no commission per booking" },
        { _key: k("o"), iconName: "refresh-cw", title: "Real availability, synced", text: "From the calendar or system your team already uses" },
        { _key: k("o"), iconName: "mail", title: "Confirmations and reminders", text: "By email or messenger, sent without anyone’s help" },
        { _key: k("o"), iconName: "credit-card", title: "Deposits and prepayment", text: "Stripe, BLIK or a local provider, when a slot needs a commitment" },
        { _key: k("o"), iconName: "whatsapp", title: "WhatsApp and Telegram path", text: "For people who never fill in forms" },
        { _key: k("o"), iconName: "file-lock", title: "Client data handled on purpose", text: "Only the fields you need, stored where you decide" },
      ],
      prices: [
        { _key: k("r"), label: "Website with a booking calendar", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Synced booking, staff, deposits, messengers", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: websites where a visit ends in a booking or a payment",
      subtitle:
        "On these sites the form replaces a phone call nobody wants to make. Landi Room, a Warsaw salon, sells a course through Stripe and BLIK, and each buyer gets a unique link after paying — the same flow a deposit needs. A Warsaw wheel workshop takes requests with photos and lets customers check their order status by phone number instead of calling. A tyre-storage page has a form that works without JavaScript and saves every request before it sends notifications. A real estate site stopped almost all form spam with server-side filtering and no CAPTCHA, and a DJ’s site takes event bookings through a short form.",
      picks: [
        "e-commerce-landing-page-with-secured-video-access",
        "felgilab-wordpress-rebuild",
        "tyre-storage-landing-page-with-editable-seo",
        "anti-spam-protection-for-website-forms",
        "official-website-for-dj-and-producer-sasha-dith",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for a website with online booking",
      subtitle: "Tell me how clients book now. I reply within one business day with a proposed booking path, the integration it needs and a fixed price.",
      contextLabel: "Business name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "How do clients book now?", options: ["By phone", "In messengers and Instagram", "Through a booking platform", "Through a form on our site"] },
        { _key: k("z"), question: "What matters most?", options: ["Fewer calls and messages", "Fewer no-shows", "Deposits or prepayment", "Booking without a platform’s commission"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites with online booking for service businesses: I design and develop the site myself, connect the calendar, reminders and payments, and hand over an admin panel your team can use, at a price fixed before work starts. The distance between wanting an appointment and having one is where most bookings are lost, and the site’s job is to make that distance a few taps long."),

        h2("The real cost of booking by phone and in messengers"),
        p("Booking by phone and in messengers feels free because nobody sends an invoice for it. The cost shows up elsewhere:"),
        li("everyone who will not call is lost: people who cannot phone during your hours, who are abroad, or who simply do not call strangers. They do not try again later; they book with whoever let them do it online"),
        li("“when are you free?” repeated dozens of times a week, each exchange stretched over an afternoon, is an unpaid job someone on your team does instead of their real work"),
        li("without reminders or deposits a booked slot is only a promise, and every no-show is a slot someone else would have taken"),

        h2("Booking that lives in your site, not a widget from another company"),
        p("Embedded booking panels from platforms are the usual shortcut, and they bring three costs that surface later: they slow the page, they look and behave like a different product, and many of them stand between you and your client — taking a commission and keeping the client’s details. A booking flow built into the site matches its design, loads with it, and keeps the relationship yours. If a platform brings you new clients, it can stay; the site’s own booking serves the people who already chose you."),

        h2("Online booking system for a website: real availability, synced"),
        p("Availability has to reflect reality, which means reading it from the system your team actually works in rather than keeping a second calendar someone must update by hand:"),
        li("Google Calendar or Outlook for a small team, with each person’s free time read from their own calendar"),
        li("the booking module of the software you already use for appointments, connected to the site"),
        li("services with their own length, buffer time between visits and the staff who perform them"),
        li("opening hours, holidays and days off that close slots automatically"),
        p("Nothing is double-booked and nobody confirms by hand."),

        h2("Automatic confirmations and reminders against no-shows"),
        p("A confirmation goes out the moment someone books, and a reminder before the visit, by email or by messenger, with a link to cancel or move the appointment. Reminders are the cheapest measure against no-shows there is: they cost almost nothing to add, and a client who can move a visit in one tap moves it instead of simply not coming. I do not promise a percentage — the effect depends on your field and your clients — but a reminder is one of the first things worth building."),

        h2("Deposits and prepayment at booking: Stripe, BLIK and local providers"),
        p("Where a slot should carry a commitment — a long treatment, a consultation, a table for a group, a course — the booking can take a deposit or full prepayment. Payment runs through Stripe, PayPal, BLIK or a local provider, with the amount counted toward the visit and the cancellation rule shown before the client pays. For Landi Room in Warsaw I built exactly this flow: payment by card or BLIK, and the buyer receives a unique link right after paying."),

        h2("Booking through WhatsApp and Telegram next to the online form"),
        p("Some people never fill in forms and will only write in a messenger, especially clients from abroad. Both paths run side by side: a booking button and a WhatsApp or Telegram button with a prefilled message naming the service. The messenger path is not a fallback for a broken form; it is a choice that belongs to the client."),

        h2("Client data in booking forms: what to collect and where it is stored"),
        p("A booking form collects personal details, and in some fields — clinics, therapists, beauty treatments — it comes close to health information. What is collected, where it is stored, how long it stays and who can see it are decisions made during the build, not defaults inherited from a plugin:"),
        li("only the fields needed to book; anything else waits for the visit itself"),
        li("consent text written in plain language, and analytics that start only after cookie consent"),
        li("every request saved on the server before notifications are sent, so nothing is lost if an email fails"),
        li("spam stopped on the server without making clients solve a CAPTCHA"),

        h2("Websites with online booking for clinics, salons, hotels, restaurants and studios"),
        p(
          "The method is the same across fields; the vocabulary changes. A clinic books visits by type and doctor — see ",
          link("dental clinic website", "/dental-clinic-website"),
          ". A hotel takes reservations through its booking engine — see ",
          link("hotel website", "/hotel-website"),
          ". A restaurant takes tables and private events — see ",
          link("restaurant website", "/restaurant-website"),
          ". A studio sells classes and passes — see ",
          link("fitness studio website", "/fitness-studio-website"),
          ". Salons, therapists, consultants, workshops and tutors book appointments by service and person.",
        ),

        h2("A booking website that ChatGPT, Perplexity and Gemini can read"),
        p("People now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a hair salon near me where I can book online tonight” or “a physiotherapist with Saturday appointments”. The assistant answers from what it can read, and a booking panel loaded by a script is mostly invisible to it. So services, prices, durations, opening hours and the fact that online booking exists go into the HTML as text, with structured data for the business and its services. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO."),
        p(
          "Staying in those answers month after month is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a website with online booking costs"),
        li("A website with a booking calendar for your services, confirmations and reminders: 700–1,400 €."),
        li("A website with booking synced to your system, several staff and services, deposits or prepayment and a messenger path: from 2,000 €."),
        p(
          "Design is part of the price in both cases. The main variables are how the calendar connects to your existing tools, whether payments are needed and how many services and people the booking covers. Payment providers charge their own fees. The steps of a build are on the ",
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
      title: "Website with online booking: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website with online booking cost?", "700–1,400 € for a site with a booking calendar, confirmations and reminders; from 2,000 € with booking synced to your system, several staff, deposits and a messenger path. Design is included. Describe how you take appointments now and I will give a fixed quote."],
          ["Can it sync with the calendar we already use?", "In most cases yes. The goal is that your team keeps working where it already works, and the site reads real availability from there rather than becoming a second calendar someone has to maintain."],
          ["We already use a booking platform. Is this different?", "Yes, in two ways. The booking lives inside your site instead of a separate panel that loads slowly and looks different, and the client stays yours, with no commission per booking. Running both is possible if the platform brings you new clients."],
          ["Will it reduce no-shows?", "Automatic reminders and deposits are the two measures that address no-shows, and both can be built in. I do not quote a percentage because the effect depends on your field and clients, but reminders cost almost nothing to add."],
          ["How is client data handled in booking forms?", "The form collects only what is needed to book. Where the data is stored, how long it stays and who can see it are decided during the build, consent is written in plain language and analytics start only after cookie consent."],
          ["Can clients also book through messengers?", "Yes, and it is worth having both. Some people only write on WhatsApp or Telegram, especially clients abroad. A messenger button with a prefilled message runs next to the booking form, so the client chooses."],
          ["Can clients pay a deposit when they book?", "Yes, by card, BLIK or another provider you use. The amount, what it covers and the cancellation rule are shown before payment, and the deposit is counted toward the visit."],
          ["Will people find the booking through ChatGPT?", "When the site says plainly what you offer: services, prices, hours and that online booking exists, written as text. ChatGPT, Perplexity and Gemini repeat what they can read, and a booking panel loaded by a script is mostly invisible to them."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a website with online booking: what to send me"),
        p(
          "Send a link to your current site or profile, a list of services with their length and price, how many people take appointments, the calendar or software you use now, whether you want deposits, and how clients reach you today. I will reply with a proposed booking path and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
