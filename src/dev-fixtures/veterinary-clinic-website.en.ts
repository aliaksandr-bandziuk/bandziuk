// Landing page fixture: Veterinary clinic website development (EN), group
// «veterinary-clinic». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Development page (what the site does); the look lives on
// /veterinary-website-design, map and Google on /veterinary-seo — each linked
// once; booking method on /website-with-online-booking.
// Kept from the old page: emergency information first, live open status,
// pages by species and specialisation, procedure prices, preventive care,
// routine booking and messengers, local markup, end-of-life pages in a quiet
// register; all 6 old FAQ questions.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md): Felgilab — live
// open/closed indicator, order status by phone, four languages; Milan
// psychotherapist — calm bilingual site, seen in ChatGPT answers; tyre storage
// — the owner edits everything; anti-spam case — server-side filtering, no
// CAPTCHA; education agency — team edits it.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const veterinaryClinicWebsiteEn = {
  lang: "en",
  group: "veterinary-clinic",
  slug: "veterinary-clinic-website",
  title: "Veterinary clinic website development",
  heading: "Veterinary Clinic Website Development",
  excerpt:
    "I build websites for veterinary clinics: the phone, open status and directions on the first screen for owners in a hurry, pages by species and specialisation, procedure prices, vaccination schedules, online booking for routine visits and the facts ChatGPT and Google quote when someone looks for a vet nearby.",
  seo: {
    metaTitle: "Vet Clinic Website with Online Booking from €700 | Bandziuk",
    metaDescription:
      "Veterinary clinic website: urgent contact first, live open status, species and procedure pages, prices, routine booking, map and AI answers. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Open now · until 8 p.m.", "Emergency? Call first", "Dogs · Cats · Rabbits", "Book a check-up"],
  heroVisual: "site",
  heroSite: {
    tone: "teal",
    brand: "Northside Vets",
    domain: "northsidevets.example",
    nav: ["Services", "Our vets", "Prices"],
    navCta: "Book a visit",
    title: "Vets for dogs, cats and rabbits on Oak Road",
    subline: "Emergency? Call us first and we will tell you where to go right now.",
    phoneLine: "Open now · until 8 p.m.",
    primary: "Call us",
    secondary: "Book a check-up",
    banner: "Puppy and kitten vaccinations",
    bannerNote: "The full schedule is on our site",
    rows: ["Vaccination | this week", "Dental check | next week"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Veterinary clinic website with urgent contact, services, prices, hours and a booking request, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Veterinary clinic website with online booking, species and procedure pages, several languages or locations, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a veterinary clinic website have?",
      answer: "A veterinary clinic website needs the phone, live open status and directions on the first screen, pages by species and specialisation, procedure pages with price ranges, preventive care and vaccination schedules, online booking for routine visits with a messenger path, and local markup for the map and AI assistants. A smaller site costs 700–1,400 €, one with online booking, species pages and languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "phone", title: "Urgent contact first", text: "Phone, open status and directions without scrolling" },
        { _key: k("o"), iconName: "footprints", title: "Pages by species and specialisation", text: "Dogs, cats, rabbits, exotics, surgery, dentistry" },
        { _key: k("o"), iconName: "tag", title: "Procedures with price ranges", text: "What it involves, recovery and what to expect to pay" },
        { _key: k("o"), iconName: "calendar-check", title: "Booking for routine visits", text: "Check-ups and vaccinations online, the phone free for urgent calls" },
        { _key: k("o"), iconName: "check", title: "Preventive care explained", text: "Vaccination schedules and checks by age" },
        { _key: k("o"), iconName: "sparkles", title: "Facts AI assistants can quote", text: "Species, hours and emergency cover as plain text" },
      ],
      prices: [
        { _key: k("r"), label: "Veterinary clinic website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Online booking, species pages, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: websites people open in a hurry and owners edit themselves",
      subtitle:
        "These sites do what a clinic site does at the worst moment of someone’s week: say at once whether the place is open, take a request without a call and stay easy to update. A Warsaw wheel workshop has a live open or closed line based on its real hours and lets customers check their order status by phone number instead of calling. A psychotherapist’s bilingual site in Milan speaks calmly to people who hesitate and shows up in ChatGPT answers. A tyre-storage page is edited by its owner on one screen, a real estate site stopped form spam without a CAPTCHA, and an education agency’s team edits its own multilingual site.",
      picks: [
        "felgilab-wordpress-rebuild",
        "psychotherapist-website-milan",
        "tyre-storage-landing-page-with-editable-seo",
        "anti-spam-protection-for-website-forms",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your veterinary clinic website",
      subtitle: "I reply within one business day with a proposed page list for your clinic, how booking would fit your reception and a fixed price.",
      contextLabel: "Clinic name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you have now?", options: ["No website yet", "A template site with a phone number", "An older WordPress or custom site", "A second clinic is opening"] },
        { _key: k("z"), question: "What should the site do first?", options: ["Show hours and emergency cover", "Take bookings for routine visits", "Bring owners for specific procedures", "Reach owners of exotic pets"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for veterinary clinics and practices: I plan the structure, design and develop the site myself, connect booking, and hand over an admin panel your reception can use, at a price fixed before work starts. A veterinary site is visited under conditions few businesses face: often late in the evening, on a phone, by someone frightened about an animal. That one fact shapes the whole structure."),

        h2("Emergency information on a veterinary clinic website: phone, open status and directions first"),
        p("An owner whose animal is unwell at eleven at night needs three things at once: whether you are open, the phone number, and how to get to you. If those take scrolling or a menu, the owner finds them on another clinic’s site. So the first screen on a phone shows:"),
        li("a line that says whether the clinic is open now and until when, from your real hours"),
        li("the phone as a tap-to-call button, and a clear note on what to do outside your hours — your own emergency cover or the nearest 24-hour hospital"),
        li("the address with a link that opens directions in the owner’s own maps app, and where to park with an animal in a carrier"),
        p("I built this kind of live open indicator for a Warsaw workshop whose customers check before they travel. For a clinic it matters more."),

        h2("Pages by species and specialisation on a veterinary website"),
        p("Owners do not search by treatment first; they search by animal. Someone with a rabbit, a parrot or a reptile looks for a clinic that treats that animal, because many do not. If you take them and have not said so on a page of its own, you are absent from those searches. The site gets:"),
        li("a page for each group of animals you treat: dogs, cats, rabbits and small mammals, birds, reptiles"),
        li("pages for your specialisations: surgery, dentistry, dermatology, cardiology, imaging"),
        li("vet profiles with qualifications, interests and the animals each one treats"),

        h2("Procedure pages with prices on a veterinary clinic website"),
        p("Veterinary care is paid for directly, often unexpectedly, and owners search for a procedure together with its cost. A clinic that gives a range for common procedures does two things at once: it appears in those searches, and it cuts the calls that were only ever about price. Each procedure page explains what it involves, how the animal should be prepared, how long recovery takes and what to expect to pay, with a note that the final price follows an examination."),

        h2("Preventive care and vaccination schedules on a vet website"),
        p("Vaccinations, check-ups and routine care turn a one-off visit into a long relationship. Pages with vaccination schedules for puppies and kittens, what a young animal needs and when, checks by age and parasite prevention reach owners before anything is wrong. That is the moment a relationship with a clinic begins, and it is also the content owners and AI assistants look for most often."),

        h2("Online booking for routine veterinary visits"),
        p(
          "Check-ups, vaccinations and other planned visits can be booked online, which keeps the phone free for the calls that need it. Booking either runs on the site with appointment types and vets, or through the booking module of your practice software, so availability lives in one place. A reminder goes out before the visit, and a WhatsApp button runs next to the form for owners who prefer to write. The form asks for the owner, the animal and the reason from a short list, nothing more. The general method is on the ",
          link("website with online booking", "/website-with-online-booking"),
          " page.",
        ),

        h2("End-of-life pages on a veterinary website, written in a quiet register"),
        p("Every clinic offers services around the end of an animal’s life, and those pages need a different tone from the rest of the site: quiet, factual, without marketing language. What happens, whether a home visit is possible, what the options are afterwards, how to arrange it by phone. Handling this well says something about a practice that no other page can."),

        h2("Local search for a veterinary clinic: hours, emergency cover and structured data"),
        p(
          "Most owners start with a search for a vet near them. The site supports that with VeterinaryCare structured data — address, phone, hours, emergency cover, the animals you treat — matching the Google Business Profile word for word, and with a page per location if you have more than one. Ongoing work on map rankings, reviews and the Google profile is on the ",
          link("veterinary SEO", "/veterinary-seo"),
          " page.",
        ),

        h2("A veterinary clinic website that ChatGPT, Perplexity and Gemini can read"),
        p("Owners now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a vet near me that treats rabbits” or “an emergency vet open on Sunday”. The assistant answers from what it can read. So species, specialisations, hours, emergency cover, procedures and price ranges go into the HTML as text, with structured data that names them. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. A psychotherapist’s site I built in Milan works this way, and its new pages already appear in ChatGPT answers."),
        p(
          "Staying in those answers month after month is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Veterinary website templates or a custom clinic website"),
        p(
          "Templates and practice-software websites put a clinic online quickly, and for a new single-vet practice that is a reasonable start. Their limits show with species pages, procedure prices, emergency information arranged for a phone, booking that fits your reception and structured data. A custom site is built on WordPress or Next.js around your clinic, and the domain, the code and the content stay with you. How the site looks — warm but clear design, real photos of your team and patients with owner consent — is covered on the ",
          link("veterinary website design", "/veterinary-website-design"),
          " page.",
        ),

        h2("How much a veterinary clinic website costs"),
        li("A veterinary clinic website with urgent contact, services, price ranges, hours, location and a booking request: 700–1,400 €."),
        li("A veterinary clinic website with online booking, species and procedure pages, several languages or locations: from 2,000 €."),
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
      title: "Veterinary clinic website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a veterinary clinic cost?", "700–1,400 € for a site with urgent contact, services, price ranges, hours and a booking request; from 2,000 € with online booking, species and procedure pages and several languages or locations. Design is included. Describe your clinic and I will give a fixed quote."],
          ["Can the site show whether we are open right now?", "Yes, from your real hours, including separate emergency cover. I built this kind of live indicator for a Warsaw workshop whose customers check before travelling; for a clinic it matters more than almost anything else on the page."],
          ["Should we publish prices for procedures?", "You do not have to publish a full price list, but a range for common procedures is worth it. Owners search for procedures and costs together, so silence removes you from those searches, and a range also cuts calls that were only about price."],
          ["Do we need separate pages for each species?", "Because that is how owners search, especially owners of less common animals. Someone with a rabbit, a reptile or a bird looks for a clinic that treats them specifically; if you do and have not said so on a page of its own, you are absent."],
          ["Can owners book routine appointments online?", "Yes. Check-ups, vaccinations and other planned visits are booked without a call, which keeps the phone free for urgent cases. A messenger button can run next to the form for owners who prefer to write."],
          ["Will we be able to update hours and prices ourselves?", "Yes. Hours, emergency cover, prices, vets and texts are edited in an admin panel without a developer. That matters most for hours: a wrong opening time on the site is worse than none."],
          ["Do you build veterinary websites in several languages?", "Yes, with each language on its own addresses and hreflang, so every version reaches its own owners. It matters for clinics in large cities and in places with many foreign residents."],
          ["Will owners find the clinic through ChatGPT?", "Increasingly, when there is something to quote: species, specialisations, hours and emergency cover named in text. ChatGPT, Perplexity and Gemini repeat what they can read, so facts kept in images stay invisible to them."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a veterinary clinic website: what to send me"),
        p(
          "Send a link to your current site or Google listing, the animals you treat and your specialisations, your hours and emergency cover, how reception books visits now and the practice software you use, and the languages you need. I will reply with a proposed page list and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
