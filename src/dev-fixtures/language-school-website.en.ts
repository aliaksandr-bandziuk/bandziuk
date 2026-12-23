// Landing page fixture: Language school website development (EN), group
// «language-school». Rewrite of the existing old-template page (benefits →
// grid → text → steps → FAQ → CTA) on the landing template, same address.
// Kept from the old page: «A website that has to work for a few weeks a year»
// (now with the keyword), a page per course, enrolment and payment, a level
// test, timetables the team edits, segments (adults, children, corporate),
// the site in the students’ languages; all 6 old FAQ questions (the
// corporate one reworded); links to daycare, online booking and multilingual
// pages.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags):
// education agency — Next.js + Sanity, team edits it, one country to ten,
// Performance 61 → 91; Landi Room — Stripe and BLIK payment, unique access
// link, 100+ sales; investment platform — courses, onboarding quiz; tyre
// storage — form saves every request.
// Owner’s rules: every page covers AI search; design included in the price.
import { p, h2, li, link, k } from "./pt";

export const languageSchoolWebsiteEn = {
  lang: "en",
  group: "language-school",
  slug: "language-school-website",
  title: "Language school website development",
  heading: "Language School Website Development",
  excerpt:
    "I build websites for language schools: a page for every course by language, level and format, enrolment and payment on the site, a level test that places students in the right group, timetables your team updates, separate paths for adults, children and companies, and the site in the languages your students read.",
  seo: {
    metaTitle: "Language School Website with Enrolment | Bandziuk",
    metaDescription:
      "Language school website: course pages, online enrolment and payment, level test, timetables, corporate courses, languages, AI search. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Level test in 10 minutes", "Evening and weekend groups", "Enrol and pay online", "Corporate courses"],
  heroVisual: "site",
  heroSite: {
    tone: "warm",
    brand: "Kestrel Languages",
    domain: "kestrel-languages.example",
    nav: ["Courses", "Level test", "Prices"],
    navCta: "Enrol",
    title: "English and German courses in Kraków",
    subline: "Groups by level, evenings and weekends. Take the level test and see which group fits you.",
    phoneLine: "Spring groups are forming",
    primary: "Level test",
    secondary: "Courses",
    banner: "Corporate courses",
    bannerNote: "Training for teams, invoiced monthly",
    rows: ["English B1 | Tue and Thu 18:30", "German A2 | Sat 10:00"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Language school website with course pages, timetable and an enquiry form, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Language school website with online enrolment and payment, a level test, separate paths for adults, children and companies, and several languages, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a language school website have?",
      answer: "A language school website needs a page for every course by language, level and format, enrolment and payment on the site, a level test that sends each visitor to the right group, timetables and prices the team updates itself, separate paths for adults, children and corporate clients, and versions in the languages your students read. A smaller site costs 700–1,400 €, one with enrolment, payment, a level test and languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "book", title: "A page for every course", text: "Language, level and format, each findable on its own" },
        { _key: k("o"), iconName: "credit-card", title: "Enrolment and payment", text: "Full fee, deposit or instalments, paid on the site" },
        { _key: k("o"), iconName: "list-checks", title: "A level test", text: "Visitors see which group fits before they write" },
        { _key: k("o"), iconName: "calendar", title: "Timetables that stay current", text: "Groups, dates and prices edited by your team" },
        { _key: k("o"), iconName: "users", title: "Adults, children, companies", text: "Three audiences with three sets of questions" },
        { _key: k("o"), iconName: "languages", title: "The students’ languages", text: "Foreign students read the site before they read Polish" },
      ],
      prices: [
        { _key: k("r"), label: "Language school website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Enrolment, payment, level test, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: education, courses and payments on the site",
      subtitle:
        "These sites deal with what a language school deals with: students from several countries, courses sold online and content the team updates without a developer. An education agency’s site speaks to students from ten countries, and its team publishes on its own; its PageSpeed Performance score went from 61 to 91. A course landing page takes payment by Stripe and BLIK and sends a unique access link, with more than 100 sales. An investment platform leads new users through courses and an onboarding quiz, and a tyre-storage page saves every request before notifications go out.",
      picks: [
        "full-multilingual-website-development-and-seo-for-student-services",
        "seo-case-study-education-agency",
        "e-commerce-landing-page-with-secured-video-access",
        "investment-platform-with-ai-guided-learning",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your language school website",
      subtitle: "I reply within one business day with a proposed course structure, how enrolment and payment would work and a fixed price.",
      contextLabel: "School name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "How do students enrol now?", options: ["By phone or email", "Through a form, then we call back", "In person at the school", "Through a booking system"] },
        { _key: k("z"), question: "What matters most?", options: ["More enrolments in the season", "Payment on the site", "Corporate clients", "Students from abroad"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for language schools: group courses, private lessons, courses for children and teenagers, corporate training, and schools teaching Polish to foreigners. I plan the structure, design and develop the site myself, connect enrolment and payment, and hand over an admin panel where your team updates groups, timetables and prices, at a price fixed before work starts."),

        h2("Language school website development: a site that has to work during enrolment season"),
        p("A language school’s year is uneven. Most decisions are made in a few weeks — late summer, January, the start of a semester — and the site has to do its job exactly then. A visitor comparing three schools in September takes the one that answered their questions first: which course, at which level, on which days, for how much and how to sign up. Timetables in downloadable files, levels described in internal shorthand and “price on request” lose that visitor to a school that put it all on the page. The site is planned around that moment: what someone needs to see to enrol tonight rather than “think about it”."),

        h2("Course pages by language, level and format"),
        p("People do not search for “a language school”; they search for “English B2 evening course Kraków”, “German for beginners online”, “IELTS preparation”. A single list of everything you offer competes for none of those searches. Each course gets its own page with the language and level, the format (group, individual, online, intensive), days and times, group size, the textbook, the price and the start date. Levels are described in plain words alongside the CEFR code, so a visitor knows what “B1” means for them."),

        h2("Online enrolment and course payment on the school website"),
        p(
          "When enrolment means a form, a reply and then a bank transfer, part of the people who wanted to sign up are lost between the steps. Enrolment happens on the course page: choose the group, enter details, pay the full fee, a deposit or the first instalment by card, BLIK or transfer, and receive a confirmation with the start date. The school sees every enrolment in one list, and a group that fills up closes itself. On a course landing page in the portfolio, payment by Stripe and BLIK with a unique access link after purchase has handled more than 100 sales. Where you would rather keep enrolment by appointment, the ",
          link("website with online booking", "/website-with-online-booking"),
          " page shows how it works for consultations.",
        ),

        h2("A level test that places students in the right course"),
        p("Without a way to self-assess, choosing a course is guesswork, and uncertainty at this point sends people away to think about it. A short level test on the site — grammar, vocabulary, a reading task — gives the visitor a level and links straight to the groups that match it. The answers reach the school with the enquiry, so the first conversation starts from a level, not from “how good is your English?”. The same guided pattern leads new users through courses on the investment platform in the portfolio."),

        h2("Timetables and prices the school team updates"),
        p("Groups open and fill, a teacher changes, a new intensive is added in June. All of that is edited in the admin panel without a developer: groups, days and times, places left, prices and start dates. The timetable on the site is built from the same data, so it is never a file that someone forgot to replace. That matters most during enrolment season, when changes happen daily and the site cannot lag behind."),

        h2("Separate paths for adults, children and corporate clients"),
        p("A parent enrolling a ten-year-old, an adult choosing an evening course and an HR manager arranging training for a team ask different questions. Parents want to know about teachers, group size, safety and how progress is reported. Adults want schedule, level and price. Companies ask about invoicing, scheduling around working hours, group formats, a placement test for staff and progress reports. Each audience gets its own path from the home page, with its own pages and its own form, instead of one page trying to answer all three."),

        h2("A language school website in the languages your students read"),
        p(
          "A school teaching a language usually should not present itself only in that language. A school teaching Polish to foreigners needs English, Ukrainian or other versions, because its students cannot yet read the language they are coming to learn. A school with international teachers or expatriate students often needs English next to Polish. Each version gets its own addresses and hreflang and is written for its readers, not translated word for word. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("Local search for a language school: city, district and Google Maps"),
        p(
          "Most students choose a school they can reach after work, so local search decides a large share of enrolments: the Google Business Profile, reviews, the address in text on the site and pages for each location if you have several. Opening hours, the nearest public transport and parking are written on the site, not only shown on a map. Schools working with children face many of the same questions as preschools, covered on the ",
          link("daycare website design", "/daycare-website-design"),
          " page.",
        ),

        h2("A language school website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "People now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “an evening English course in Kraków for B1” or “where to learn Polish online with a certificate”. The assistant answers from what it can read: courses, levels, formats, schedules, prices and locations written as text, with structured data for the school and each course. A timetable in a PDF or a price “on request” gives it nothing to quote. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a language school website costs"),
        li("A language school website with course pages, a timetable and an enquiry form: 700–1,400 €."),
        li("A language school website with online enrolment and payment, a level test, separate paths for adults, children and companies, and several languages: from 2,000 €."),
        p(
          "Design is part of the price in both cases. After launch you pay the hosting provider, the domain registrar and the payment provider’s transaction fees, with no monthly fee to me. The steps of a build are on the ",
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
      title: "Language school website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a language school cost?", "700–1,400 € for a site with course pages, a timetable and an enquiry form; from 2,000 € with online enrolment and payment, a level test, separate paths for adults, children and companies, and languages. Design is included. Describe your courses and I will give a fixed quote."],
          ["Can students pay for a course on the site?", "Yes. Payment by card, BLIK or transfer through Stripe or a local provider handles full fees, deposits or instalments, depending on how you sell. I have built this kind of payment into a course page that has handled more than 100 sales."],
          ["Can we manage the timetable ourselves?", "Yes. Groups, days and times, places left, course descriptions and prices are edited by your team in the admin panel, which matters most during enrolment season when changes happen daily."],
          ["Do we need separate pages for each course?", "For anything you want found in search, yes. People search for a specific language at a specific level in a specific format, and a combined offer page cannot rank for all of those searches."],
          ["Should a language school site be in more than one language?", "Almost certainly, if you teach the local language to foreigners: those students cannot yet read the language they are coming to learn. Each version needs its own addresses and hreflang to be found."],
          ["How should the site handle corporate training clients?", "With their own path. Companies ask about invoicing, scheduling around working hours, group formats and progress reports, questions that have no place on a page written for individual students."],
          ["Can the site include a level test?", "Yes. A short test gives the visitor a level and links to the matching groups, and the answers reach the school with the enquiry, so placement starts before the first call."],
          ["Will students find our school through ChatGPT?", "Increasingly, when there is something to quote: courses, levels, schedules, prices and locations written as text. ChatGPT, Perplexity and Gemini repeat what they can read on your pages, not what sits in a PDF."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a language school website: what to send me"),
        p(
          "Send a link to your current site, the languages and levels you teach, your formats (groups, individual, online, corporate), how students enrol and pay now, and which languages your students read. I will reply with a proposed course structure, how enrolment would work and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
