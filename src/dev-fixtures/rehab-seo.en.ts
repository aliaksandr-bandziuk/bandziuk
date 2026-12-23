// Landing page fixture: rehab SEO for addiction treatment centers (EN),
// group «rehab-seo».
// Source: claude/gsc-dec22-queries.md, priority 1. Demand (DataForSEO, US,
// 22.12.2026): addiction treatment marketing 260, rehab seo 210, drug rehab seo
// 210, addiction treatment seo 90, rehab marketing 90, addiction treatment seo
// company 30, seo for addiction treatment centers 20; UK 10–20 each.
// GSC: PL «pozycjonowanie kliniki uzależnień» already shows at 11.8 on the
// psychologist page — no page on the site covers addiction treatment.
// Buyer: owner or marketing lead of a detox, residential or outpatient program.
// Searchers on the patient side are often family members, at night.
// Direct case: Giuseppe, psychotherapist in Milan (psychotherapist-website-milan)
// — health-advertising rules, ChatGPT answers.
// NOT on this page: private therapy practices (/seo-for-therapists), medical
// practices in general (/medical-seo).
// Owner's rules: every SEO page covers AI search (GEO, AEO); headings and FAQ
// questions never start with What/Why; no promised outcomes.
import { p, h2, h3, li, link, k } from "./pt";

export const rehabSeoEn = {
  lang: "en",
  group: "rehab-seo",
  slug: "rehab-seo",
  title: "Rehab SEO for addiction treatment centers",
  heading: "Rehab SEO for Addiction Treatment Centers",
  excerpt:
    "I do SEO for addiction treatment centers — detox, residential and outpatient programs: pages for each level of care and substance, insurance and admissions pages, Google Maps listings, and facts ChatGPT can quote, so people looking for help for themselves or a family member find your program and call admissions.",
  seo: {
    metaTitle: "Drug Rehab SEO & Addiction Treatment Marketing | Bandziuk",
    metaDescription:
      "Rehab SEO for detox, residential and outpatient programs: levels of care, insurance pages, Google Maps, admissions calls and ChatGPT answers. Audit from 250 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Levels of care + insurance + AI answers", "Audit from 250 €", "Reply within one business day"],
  heroPhonePoints: ["Alcohol detox near me", "Rehab that takes Aetna", "Joint Commission accredited", "Call admissions 24/7"],
  heroVisual: "serp",
  heroSerp: {
    query: "alcohol detox near me",
    brand: "Cedar Ridge Recovery",
    category: "Addiction treatment center",
    status: "Open 24 hours · Admissions",
    actions: ["Call", "Website", "Directions"],
    other: "Lakeside Wellness",
    otherCategory: "Rehabilitation center",
    question: "Which rehab near me does alcohol detox and takes Aetna?",
    intro: "Cedar Ridge Recovery states on its site:",
    quote: "“medically supervised alcohol detox, in network with Aetna and Cigna, Joint Commission accredited, admissions answered around the clock”",
    source: "cedarridge-recovery.example › alcohol-detox",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "SEO audit for an addiction treatment center: website, Google listings and AI answers", price: 250, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "One-off rehab SEO work: level-of-care, insurance and location pages, structured data", price: 250, maxPrice: 700, currency: "EUR", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Monthly SEO for an addiction treatment center", price: 800, currency: "EUR", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Rehab SEO services for detox, residential and outpatient programs",
      answer: "Rehab SEO covers a page for each level of care and substance, insurance and admissions pages, a Google listing for each facility, clinical pages reviewed by your medical staff and plain facts for ChatGPT. Reports count admissions calls and verification forms; the audit costs from 250 €, monthly work from 800 €.",
      items: [
        { _key: k("o"), iconName: "layers", title: "A page for each level of care", text: "Detox, residential, PHP, IOP and outpatient" },
        { _key: k("o"), iconName: "file-text", title: "Pages by substance and program", text: "Alcohol, opioids, dual diagnosis, family programs" },
        { _key: k("o"), iconName: "credit-card", title: "Insurance and cost pages", text: "In-network plans, self-pay and a verification form" },
        { _key: k("o"), iconName: "map-pin", title: "Google Maps for every facility", text: "Correct category, hours and admissions number" },
        { _key: k("o"), iconName: "sparkles", title: "Named in ChatGPT and AI Overviews", text: "License, accreditation and programs as plain facts" },
        { _key: k("o"), iconName: "phone", title: "Reports in admissions calls", text: "Calls and forms from search, not just rankings" },
      ],
      prices: [
        { _key: k("r"), label: "SEO audit: website, Google listings, AI answers", value: "from 250 €", note: "one-off" },
        { _key: k("r"), label: "Monthly SEO for an addiction treatment center", value: "from 800 € / month", note: "pages, maps, AI visibility, reports", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "SEO portfolio: a healthcare practice and other sites I have optimized",
      subtitle:
        "First, a private healthcare practice under strict advertising rules: Giuseppe, a psychotherapist in Milan, whose site warns editors about banned wording and whose new pages already appear in ChatGPT answers. The others show the rest of the search work a treatment center needs: local SEO and Google Maps for a Warsaw service business, a rebuild after which a 3D laser scanning company's organic traffic grew 29 times, a property platform in five languages I promote every month, and a site for an education agency that grew from one country to ten.",
      picks: [
        "psychotherapist-website-milan",
        "auto-repair-seo-and-ux-boost",
        "architecture-website-rebuild-and-seo-scan",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for SEO for your treatment center",
      subtitle: "I reply within one business day with what I would fix first on your site and Google listings, and a fixed price.",
      contextLabel: "Treatment center name or website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Which levels of care do you offer?", options: ["Detox and residential", "PHP, IOP or outpatient", "Full continuum of care", "Several facilities"] },
        { _key: k("z"), question: "Where do most admissions come from now?", options: ["Google search and Maps", "Paid ads", "Referrals from doctors and alumni", "Directories or referral services"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I do SEO for addiction treatment centers: medical detox, residential rehab, partial hospitalization, intensive outpatient and outpatient programs, including dual diagnosis and programs for families. The work covers a page for each level of care and substance, insurance and admissions pages, Google listings for every facility, clinical pages reviewed by your medical staff, and visibility in ChatGPT, Perplexity, Gemini and Google AI Overviews. I do the work myself, from Warsaw, and report it in admissions calls and verification forms."),

        h2("Drug rehab SEO: how people search for addiction treatment"),
        p("A search for rehab is rarely casual. Often it is a parent, a partner or an adult child searching late at night after a hard day, and the questions are concrete: “alcohol detox near me”, “inpatient rehab that takes Blue Cross”, “how long is residential rehab”, “outpatient program for opioid addiction”. Drug rehab SEO makes sure that at that moment the person finds a page that answers the question plainly and a phone number that someone picks up."),
        p("A treatment center is found in four places, and rehab SEO works on all of them:"),
        li("the map results shown for “near me” and city searches"),
        li("your own website, for searches about a level of care, a substance, a program or insurance"),
        li("treatment locators and directories, including the government locator at findtreatment.gov"),
        li("answers from ChatGPT, Perplexity, Gemini and Google AI Overviews, which now name individual programs"),

        h2("Addiction treatment marketing: where SEO fits next to ads and referral services"),
        p("Paid search for addiction treatment is restricted. In the United States, Google accepts addiction treatment ads only from providers certified by LegitScript, and costs per click in this category are among the highest anywhere. Many centers also buy inquiries from call centers and referral sites, which send the same family to several programs and keep the relationship with the caller."),
        p("Organic search and maps are the channel you own. A page that ranks keeps bringing calls without a price per click, and the caller reaches your admissions team directly. SEO does not replace referrals from doctors, courts and alumni; it makes sure that when someone checks you after a referral, the site confirms what they were told. One caution: paying a third party per admitted patient can breach anti-kickback rules, so check any lead arrangement with counsel."),

        h2("Pages for each level of care: detox, residential, PHP, IOP and outpatient"),
        p("Most treatment center websites have one “Programs” page. It rarely ranks for anything, because people search for one level of care at a time. Each level gets its own page: who it is for, how long it usually lasts, what a day looks like, which staff are on site, what happens after it and how admission works."),
        h3("Pages by substance and diagnosis"),
        p("Alcohol, opioids and fentanyl, methamphetamine, benzodiazepines, cocaine, and co-occurring mental health conditions. A page about alcohol detox answers different questions from a page about opioid treatment and medication for opioid use disorder, and searches are split the same way."),
        h3("Pages for specific programs and groups"),
        p("Dual diagnosis, programs for veterans, for professionals, for young adults, gender-specific programs, family programs and aftercare. Each page names what is different about the program, not only who it is for."),
        h3("Pages for families"),
        p("How to talk to someone about treatment, what to pack, visiting rules, what families do during the program. These pages bring the people who usually make the first call."),

        h2("Insurance, cost and admissions pages for a rehab center"),
        p("Cost is the question behind most calls. “Rehab that takes Aetna”, “does Medicaid cover detox”, “how much does residential rehab cost” — a center that answers these on its site gets the call before the caller moves to the next result. The pages that matter:"),
        li("a list of in-network plans, per facility and per state, kept current"),
        li("a short insurance verification form that asks only what admissions needs"),
        li("self-pay prices or ranges, if you publish them, and what they include"),
        li("an admissions page: the steps from the first call to arrival, what to bring and how fast a bed can be available"),
        p("Accreditation and licensing go on these pages too: the state license, Joint Commission or CARF accreditation, and membership in professional bodies, each with a date. Families check them before they call."),

        h2("Local SEO for addiction treatment centers: Google Maps for every facility"),
        p("For “detox near me” and “rehab in Phoenix”, the map results come first. Each facility needs its own Google Business Profile with the category that matches its license, the real address, admissions hours and a phone number answered by your team, not a call center. Photos of rooms, the building and common areas help more than stock images. Each facility also gets its own page on the site with the same name, address and number."),
        p(
          "Map listings in this category are a target for spam: fake listings and listings that route calls to brokers. Keep yours verified and report fakes using your name. More on map results on the ",
          link("local SEO services", "/services/local-seo-services"),
          " page.",
        ),

        h2("E-E-A-T for rehab websites: medical review, credentials and careful claims"),
        p("Addiction treatment content falls in what Google calls “Your Money or Your Life”, so it is judged on signs of experience, expertise, authority and trust. For a treatment center those signs are concrete:"),
        li("the medical director and clinical staff with credentials, on their own pages"),
        li("a named reviewer and a review date on every clinical page"),
        li("the state license number and accreditation in text and in structured data"),
        li("no success rates without a published method, no “cure” and no guaranteed sobriety"),
        p("Wording matters for families as much as for rankings. I write the structure and drafts; your medical staff approve every clinical statement. Giuseppe, a psychotherapist in Milan, works under Italian rules on advertising health services, and his site warns editors before a banned phrase is published."),

        h2("Rehab SEO in ChatGPT and Google AI Overviews (GEO, AEO)"),
        p("People now ask an assistant before they call: “which rehabs near Denver take Cigna”, “difference between PHP and IOP”, “detox center with medication for opioid withdrawal in Ohio”. The work of getting your program into those answers is called GEO (generative engine optimization) or AEO (answer engine optimization). For a treatment center it means:"),
        li("levels of care, substances, programs, insurance, accreditation and locations written as plain facts"),
        li("structured data naming the facility, the medical director, the conditions treated and the services offered"),
        li("the same facts on the website, the Google listings and every locator"),
        li("robots.txt rules that let AI crawlers read the pages you want quoted"),
        p(
          "Before I start and again afterwards, I record what ChatGPT, Perplexity and Gemini say about your center and which programs they name instead. More on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Measuring addiction treatment SEO without exposing patient data"),
        p("Results for a treatment center are admissions calls and verification forms, not traffic. I count calls and forms from search and show which pages they came from. Substance use treatment records carry stricter confidentiality rules than most health data, and regulators have warned that advertising pixels on health websites can pass protected information to ad platforms. So tracking stays off the admissions and insurance forms, forms ask for the minimum, and call tracking is set up with your compliance lead."),

        h2("How much SEO for an addiction treatment center costs"),
        li("SEO audit of the website, Google listings and AI answers: from 250 €, one-off, with fixes in order of impact."),
        li("One-off work — level-of-care, insurance and location pages, structured data, technical fixes: 250–700 €."),
        li("Monthly SEO for a treatment center — new pages, Google Maps, AI visibility and reports in admissions: from 800 € per month; for several facilities or the most competitive states, from 1,300 € per month."),
        p(
          "Private therapy practices will find ",
          link("SEO for therapists", "/seo-for-therapists"),
          " closer to their needs, and multi-specialty clinics ",
          link("medical SEO", "/medical-seo"),
          ". All prices are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Rehab SEO: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How does SEO for an addiction treatment center differ from SEO for a clinic?", "The searcher is often a family member in a hurry, paid ads are restricted, insurance decides most calls, and map listings attract spam. So the work centers on level-of-care and insurance pages, verified listings for each facility and medically reviewed content."],
          ["Do I need LegitScript certification for SEO?", "No. In the United States LegitScript certification is required to run Google ads for addiction treatment, not to rank in organic results or maps. Certification and accreditation shown on the site still help families trust you."],
          ["Can SEO replace referral services and paid leads?", "Over time it reduces how much you depend on them. A ranking page brings calls without a price per lead, and the caller reaches your admissions team directly. Referrals from doctors and alumni stay important."],
          ["How long does rehab SEO take?", "Fixes to Google listings can bring calls within weeks. A new level-of-care or insurance page usually needs three to six months to climb in a competitive state."],
          ["Is it safe to track calls and forms on a rehab website?", "Yes, if it is set up with care: no advertising pixels on admissions and insurance forms, forms that ask for the minimum, and call tracking agreed with your compliance lead."],
          ["How much does SEO for a rehab center cost?", "An audit costs from 250 €, single pieces of work 250–700 €, monthly SEO from 800 € per month, and from 1,300 € for several facilities or the most competitive states. Describe the center in a few lines and you get a fixed quote."],
          ["Can you work with a US treatment center from Poland?", "Yes. I work remotely from Warsaw, and my afternoon and evening overlap with US mornings, so calls are easy to schedule. Invoices are in euros."],
          ["Do you write the clinical content?", "I research the searches, plan the pages and draft them. Your medical director or clinical staff approve every clinical statement, and their names appear as reviewers. I do not give medical advice."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order SEO for your addiction treatment center: what to send me"),
        p(
          "Send the website, the Google listings of each facility, the levels of care you offer, your license and accreditation, the insurance plans you accept and where admissions come from now. Patient data is not needed. I will reply with what I would fix first and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
