// Landing page fixture: Dental clinic website development (EN), group
// «dental-clinic-website». Rewrite of an existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Development page (what the site does); the look lives on
// /dental-website-design (EN only, sibling).
// Semantic core: research/pseo/page-core/dental-medical.csv — dental clinic
// website 720 (H1, intro, several H2, cost H2, FAQ), dental clinic website
// template 480 (builder vs custom H2), best dental clinic website 210 (no own
// H2: answered across the page), professional dental website 40.
// Intent: research/pseo/intent-check-dental-medical.md — «website for dentists»
// vs «dental clinic website» share almost nothing; the clinic SERP is clinics
// and dental associations → owners comparing what a clinic site should do.
// Kept from the old page: two patients (urgent / deliberate), booking with care
// for patient data, a page per treatment, trust content, local markup,
// advertising rules and consent, languages; all 7 old FAQ questions.
// NOT on this page: colours, photos, first-screen layout, galleries as design
// (/dental-website-design — sibling); map pack and ongoing SEO (/dentist-seo,
// /local-seo-for-dentists, linked once); booking in general
// (/website-with-online-booking, linked once).
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const dentalClinicWebsiteEn = {
  lang: "en",
  group: "dental-clinic-website",
  slug: "dental-clinic-website",
  title: "Dental clinic website development",
  heading: "Dental Clinic Website Development",
  excerpt:
    "I build dental clinic websites: online booking that fits how your reception works, a page for every treatment, dentist profiles, prices and payment plans, local search markup and clinic facts that ChatGPT and Google can quote.",
  seo: {
    metaTitle: "Dental Clinic Website with Online Booking from €700",
    metaDescription:
      "Dental clinic website: online booking, a page for every treatment, dentist profiles, local search and AI answers. Design included, from 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["New patients welcome", "Book online", "Implants · Hygiene", "Call the clinic"],
  heroVisual: "site",
  heroSite: {
    tone: "teal",
    brand: "Brightside Dental",
    domain: "brightsidedental.example",
    nav: ["Treatments", "Our dentists", "Prices"],
    navCta: "Book a visit",
    title: "Family and implant dentistry on Maple Avenue",
    subline: "New patients welcome. Same-day appointments for dental emergencies.",
    phoneLine: "Open today 8 a.m.–6 p.m.",
    primary: "Book online",
    secondary: "Call the clinic",
    banner: "Toothache or a broken tooth?",
    bannerNote: "Call us in the morning, we keep slots for emergencies",
    rows: ["Hygiene visit | this week", "Implant consultation | next week"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Dental clinic website with treatments, dentists, hours and a booking request, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Dental clinic website with booking integration, a page for every treatment, several languages or locations, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a dental clinic website have?",
      answer: "A dental clinic website needs online booking that fits your reception, a page for every treatment, dentist profiles with qualifications, prices with insurance and payment plans, the address, hours and map with local markup, and clinic facts written as text for AI assistants. A smaller site costs 700–1,400 €, one with booking integration, treatment pages and languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "calendar-check", title: "Online booking", text: "Your booking system, a calendar or a short request form" },
        { _key: k("o"), iconName: "file-text", title: "A page for every treatment", text: "Implants, aligners, hygiene, emergencies — each found on its own" },
        { _key: k("o"), iconName: "users", title: "Dentists and the first visit", text: "Qualifications, languages, equipment, what happens on day one" },
        { _key: k("o"), iconName: "credit-card", title: "Prices, insurance and payment plans", text: "Ranges per treatment and the plans you accept" },
        { _key: k("o"), iconName: "map-pin", title: "Address, hours and local markup", text: "Dentist structured data that matches your Google profile" },
        { _key: k("o"), iconName: "sparkles", title: "Facts AI assistants can quote", text: "Treatments, hours and languages as plain text" },
      ],
      prices: [
        { _key: k("r"), label: "Dental clinic website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Booking integration, treatment pages, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: service websites built around a booking or an enquiry",
      subtitle:
        "These sites do the jobs a clinic site does: a person is chosen before a price, every service has its own page and the request has to be easy to send. A psychotherapist in Milan has a bilingual site on Next.js and Sanity where all 468 of his posts were kept, and its new pages show up in ChatGPT answers. A Warsaw wheel workshop has a WordPress site with 68 service pages, a quote form that takes photos and a mobile PageSpeed of 92. A renovation company has a premium site built on a design system, an education agency a multilingual site its team edits itself, and a tyre-storage business a landing page in three languages whose texts the owner changes on his own.",
      picks: [
        "psychotherapist-website-milan",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "full-multilingual-website-development-and-seo-for-student-services",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your dental clinic website",
      subtitle: "I reply within one business day with a proposed page list for your clinic, a note on how booking would work with your reception and a fixed price.",
      contextLabel: "Clinic name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you have now?", options: ["No website yet", "A template site from a website builder", "An older WordPress or custom site", "A second location is opening"] },
        { _key: k("z"), question: "What should the site do first?", options: ["Take bookings online", "Bring patients for implants or aligners", "Show the dentists, prices and payment plans", "Serve patients in several languages"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for dental clinics and practices: I plan the structure, design and develop the site myself, connect booking, and hand over an admin panel your reception can use, at a price fixed before work starts. A patient opens a clinic site to answer a few questions — can they see me soon, who will treat me, what will it cost, how do I book — and the site does its job when those answers are on the page and the booking takes a minute."),

        h2("Dental clinic website development for two kinds of patient"),
        p("Choosing a dentist is a decision made under two different pressures. A patient with toothache wants an appointment today. A patient thinking about implants or aligners may read for weeks before calling. The same website has to serve both, and that shapes the structure:"),
        li("for the urgent visitor: the phone number, today’s hours, the address and a booking button on every page, and a clear line about emergency appointments, on a page that loads in a second on a phone"),
        li("for the deliberate visitor: depth — who performs the treatment and with what training, what happens at each visit, how long it takes, what it costs and how payment works"),
        li("for both: the fear behind the decision. Dental anxiety is common, and a site that explains what will happen loses fewer of the hesitant patients, often the ones who need the most treatment"),

        h2("Online booking on a dental clinic website: system, calendar or request form"),
        p("Booking has to match how your reception actually works, or it creates more phone calls than it saves. There are three ways to set it up:"),
        li("the online booking of your practice management software, embedded on the site, so patients see real free slots"),
        li("a booking calendar with appointment types — check-up, hygiene, consultation, emergency — each with its own length"),
        li("a short request form or a messenger link, when reception prefers to call the patient back and agree the time"),
        p(
          "Whichever you choose, the form asks only what reception needs to book: name, phone, the reason for the visit from a short list and a preferred time. A booking form is not the place for medical history, and the site does not collect it. The general method is on the ",
          link("website with online booking", "/website-with-online-booking"),
          " page.",
        ),

        h2("Treatment pages on a dental clinic website: implants, aligners, hygiene, emergencies"),
        p("One page called “Services” cannot be found for implants, orthodontics, whitening and hygiene at once, and it cannot answer the questions behind any of them. Each treatment is a separate search made by a different patient, so each gets its own page:"),
        li("what the treatment is and who it suits, in plain words"),
        li("how many visits it takes, what happens at each one and what recovery looks like"),
        li("which dentist performs it and with what training"),
        li("the price range or a starting price, and the payment plans that apply"),
        li("the questions patients ask at the chair, answered on the page, and a booking button for that treatment"),
        p("This structure is also what makes a clinic readable for search engines and AI assistants: a page about implants that answers implant questions is a page they can show for them."),

        h2("Dentist profiles, equipment and the first visit on a clinic website"),
        p("Patients choose a person before they choose a price. Each dentist gets a profile with qualifications, specialisations, languages spoken and a real photo. Next to it come the things that answer unspoken worries:"),
        li("the equipment and technology you actually use, described by what it changes for the patient"),
        li("what a first visit looks like, step by step, and how long it takes"),
        li("how the clinic handles nervous patients and children, if you treat them"),
        li("hygiene and sterilisation standards, stated briefly and factually"),

        h2("Prices, insurance and payment plans on a dental clinic website"),
        p("A missing price makes a patient call a competitor that shows one. Exact prices are often impossible before an examination, but ranges and starting prices are not. On the site each treatment carries its range, the insurance plans you accept are listed by name, and financing or payment in instalments is explained in two lines with the conditions. Prices live in the admin panel, so a change is one edit, not a developer’s task."),

        h2("Local search for a dental clinic website: address, hours and Dentist structured data"),
        p("Most patients start with a search for a dentist near them, and many decide from the map. The website supports that with:"),
        li("Dentist structured data with the clinic name, address, phone, opening hours and accepted payment, matching your Google Business Profile word for word"),
        li("a location page per clinic if you have more than one, each with its own address, hours, team and directions"),
        li("pages that answer local questions: parking, public transport, wheelchair access, the languages spoken at reception"),
        p(
          "Ongoing work on map rankings, reviews and the Google profile is a separate service, described on the ",
          link("dentist SEO", "/dentist-seo"),
          " and ",
          link("local SEO for dentists", "/local-seo-for-dentists"),
          " pages.",
        ),

        h2("Medical advertising rules and patient consent on a dental website"),
        p("In many countries advertising medical services is regulated, and before-and-after photos and patient stories need documented consent. A dental clinic website has to persuade within those limits. Done well, that is not a handicap: clear, factual information about treatments, people and prices builds more trust than promotional language. I structure the texts to inform rather than promise, mark which photos need consent, and leave out claims a regulator or a patient could read as a guarantee of results."),

        h2("A dental clinic website in several languages"),
        p(
          "Clinics in large cities and clinics that treat patients from abroad often need two or three languages. Each language gets its own address, its own translated page names and hreflang links, so every version is found by its own patients instead of competing with the others. Texts are written for each audience, not run through a machine translator. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("A dental clinic website that ChatGPT, Perplexity and Gemini can read"),
        p("Patients now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews things like “a dentist near me who does implants and speaks Spanish” or “an emergency dentist open on Saturday”. The assistant answers from what it can read. So the facts go into the HTML as text: treatments and their pages, dentists and their languages, hours and emergency arrangements, insurance and payment plans, the area you serve. The clinic gets Dentist structured data that names all of it. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. A psychotherapist’s site I built in Milan works this way, and its new pages already appear in ChatGPT answers."),
        p(
          "Staying in those answers month after month is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Dental clinic website template or a custom-built clinic website"),
        p(
          "Dental website templates and builders promise a clinic site in a day, and the home page often looks fine. The work starts after that: a page per treatment with its own questions, booking that matches your reception, prices that change, several dentists and locations, structured data. A template suits a new single-chair practice that needs to be online quickly. A custom site is built on WordPress or Next.js around your treatments and your booking, and the domain, the code and the content stay with you. How the site looks — the calm visual language for anxious patients, photos of your team and rooms, the galleries — is covered on the ",
          link("dental website design", "/dental-website-design"),
          " page.",
        ),

        h2("How much a dental clinic website costs"),
        li("A dental clinic website with the main treatments, dentists, hours, location and a booking request: 700–1,400 €."),
        li("A dental clinic website with booking integration, a page for every treatment, several languages or locations: from 2,000 €."),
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
      title: "Dental clinic website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a dental clinic cost?", "700–1,400 € for a site with the main treatments, dentists, hours and a booking request; from 2,000 € with booking integration, a page for every treatment and several languages or locations. Design is included. I fix the price after seeing your list of treatments and how your reception books patients."],
          ["Can patients book online?", "Yes. The site embeds the online booking of your practice software, a booking calendar, or a short request form, depending on how your reception works. The form asks only what is needed to book the visit and never asks for medical history."],
          ["Do we need a separate page for every treatment?", "For every treatment you want patients to find, yes. Implants, aligners and hygiene are separate searches by different patients with different questions; one combined page cannot be found for all of them or answer any of them well."],
          ["Are there advertising restrictions for medical services on a clinic website?", "They are real and they shape what a clinic site can say. The site informs factually within those limits, which in this field builds more trust than promotional language. Patient photos appear only where you have documented consent."],
          ["Will the clinic appear in map results?", "The site supports it with Dentist structured data, the correct address, phone and hours and pages for local questions. Map rankings also depend on your Google profile and reviews; that ongoing work is described on the dentist SEO page."],
          ["Can we manage the site ourselves afterwards?", "Yes. In the admin panel you update prices, add treatments and dentists, change opening hours and holiday closures, all without contacting a developer."],
          ["Do you build dental websites in several languages?", "Yes, with each language on its own addresses and hreflang links, so every version reaches its own patients. That matters for clinics in large cities and for clinics treating patients from abroad."],
          ["Will patients find the clinic through ChatGPT?", "Increasingly, when there is something to quote: treatments named in text with their pages, dentists and their languages, hours and the area you serve. ChatGPT, Perplexity and Gemini repeat what they can read, so facts kept inside images stay invisible to them."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a dental clinic website: what to send me"),
        p(
          "Send a link to your current site or Google listing, the list of treatments you want patients to find, your dentists, how reception books visits today and the booking software you use, and the languages you need. I will reply with a proposed page list and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
