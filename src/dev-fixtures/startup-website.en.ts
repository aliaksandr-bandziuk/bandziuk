// Landing page fixture: Startup website development (EN), group
// «startup-website». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Development page (stack, CMS, SEO, ownership); the look of MVP, waitlist,
// pricing and investor pages lives on /startup-website-design, search on
// /seo-for-startups, SaaS products on /saas-website-design — linked once.
// Kept from the old page: builder as a ceiling, copy changes without a
// developer, search from day one, code the first engineer can take over,
// languages later; all 6 old FAQ questions.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags):
// investment education platform — returns calculator, courses, onboarding
// quiz; relocation and residency guide on Next.js — 12 countries, 450+ primary
// sources, leads from AI search (neutral role, no partners); education agency
// — Next.js and Sanity, team edits it; my own site — 1,000+ pages, three
// languages, cited by Bing Copilot; consultant site — 153 pages, 100/100/100/100.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const startupWebsiteEn = {
  lang: "en",
  group: "startup-website",
  slug: "startup-website",
  title: "Startup website development",
  heading: "Startup Website Development: Launch Fast, Change It Weekly",
  excerpt:
    "I build websites for startups on Next.js and a headless CMS: live in weeks, editable by whoever owns positioning without a deploy, with technical SEO and AI-search readiness from day one, and a repository your first engineer can take over instead of rebuilding.",
  seo: {
    metaTitle: "Startup Website on Next.js and Headless CMS | Bandziuk",
    metaDescription:
      "Startup website development: Next.js and a headless CMS, copy edited without a deploy, technical SEO and AI answers from day one, code you own. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Next.js · headless CMS", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Now in public beta", "Start free", "Pricing", "Book a demo"],
  heroVisual: "site",
  heroSite: {
    tone: "navy",
    brand: "Ledgerly",
    domain: "ledgerly.example",
    nav: ["Product", "Pricing", "Docs"],
    navCta: "Start free",
    title: "Invoicing that reconciles itself",
    subline: "Connect your bank, send invoices, see who paid. Free while you find your first customers.",
    phoneLine: "Now in public beta",
    primary: "Start free",
    secondary: "Book a demo",
    banner: "New: bank sync",
    bannerNote: "Read what changed this week",
    rows: ["Starter | free", "Team | per seat"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Startup landing page or small site on Next.js with a headless CMS, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Startup website with product, pricing and content sections, several languages and integrations, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a startup website have?",
      answer: "A startup website needs a stack you would choose yourself, copy and pages edited in a CMS without a deploy, technical SEO and structured data from day one, a first version live fast and built to change, code and content you own, and a language structure ready before you need it. A landing page or small site costs 700–1,400 €, a site with product, pricing and content sections, languages and integrations from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "code", title: "A stack you would choose yourself", text: "Next.js, React, TypeScript and a headless CMS" },
        { _key: k("o"), iconName: "pencil", title: "Copy changed without a deploy", text: "Whoever owns positioning edits it in the CMS" },
        { _key: k("o"), iconName: "search", title: "Technical SEO from day one", text: "Structure, metadata, sitemap, Core Web Vitals" },
        { _key: k("o"), iconName: "rocket", title: "Live fast, built to change", text: "Version two without starting over" },
        { _key: k("o"), iconName: "file-lock", title: "Code and content you own", text: "Your repository, your accounts, documented decisions" },
        { _key: k("o"), iconName: "sparkles", title: "Readable by AI assistants", text: "Full HTML, clear product facts, structured data" },
      ],
      prices: [
        { _key: k("r"), label: "Landing page or small site", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Product, pricing, content, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: product and content sites built to grow",
      subtitle:
        "These sites had to explain something new, go live without a long project and keep growing afterwards. An investment education platform on WordPress has a returns calculator, video courses with progress tracking and an onboarding quiz. A relocation and residency guide on Next.js covers 12 countries with more than 450 primary sources and brings enquiries from AI search. An education agency runs on Next.js and Sanity and its team edits it alone. My own site has more than 1,000 pages in three languages and is cited by Bing Copilot, and a consultant’s 153-page site scores 100 in all four PageSpeed categories.",
      picks: [
        "investment-platform-with-ai-guided-learning",
        "residency-by-investment-guide-with-sourced-figures",
        "full-multilingual-website-development-and-seo-for-student-services",
        "develop-and-optimize-a-personal-website-with-seo",
        "consultant-website-design-retail-analytics",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your startup website",
      subtitle: "Tell me what you are building. I reply within one business day with a proposed page list for this stage, the stack and a fixed price.",
      contextLabel: "Product name or current site",
      contextPlaceholder: "Link or a few words",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Where are you now?", options: ["Idea or prototype, no site yet", "A builder landing page (Framer, Webflow, Wix)", "Live product, site falling behind", "Raising a round, need a stronger site"] },
        { _key: k("z"), question: "What should the site do first?", options: ["Collect sign-ups or a waitlist", "Book demos", "Explain pricing and plans", "Rank in Google and AI answers"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build startup websites for founders and small teams: I design and develop the site myself on Next.js with a headless CMS, set up the SEO, and hand over a repository and an editor your team can run without me, at a price fixed before work starts. Early-stage companies have a website problem established ones do not: the thing being described keeps moving. Positioning is rewritten after customer calls, the segment narrows, pricing changes. The site has to keep up."),

        h2("A startup website that changes as often as the product"),
        p("The question is not how good the first version is but how cheaply the tenth version happens. That comes down to two things:"),
        li("who can change the copy: it should be whoever owns positioning, without a deploy or an engineering ticket. If changing a headline needs a developer, the site drifts out of date quietly until a customer or an investor points it out"),
        li("what the platform allows: new pages, comparison pages, a changelog, a second language, an integration — each should be a decision, not a rebuild"),
        p("Content lives in a CMS with structured fields — a hero, a feature list, pricing plans, FAQs, customer quotes — so the team edits words and the layout stays intact."),

        h2("Startup website builder or a custom site on Next.js"),
        p(
          "At the very beginning a builder is often the right call: being live this week beats being ideal next month, and Framer or Webflow get a landing page out in a day. It stops being right at a predictable point: when you need real content structure, technical SEO beyond the basics, programmatic pages, several languages or an integration the builder did not anticipate. The cost is not the builder; it is that by then the site carries traffic and moving it has to be done carefully. That move is described on the ",
          link("website platform migration", "/website-platform-migration"),
          " page, and the wider comparison in the guide ",
          link("website builder vs custom development", "/blog/website-builder-vs-custom-development"),
          ".",
        ),

        h2("A stack you would choose yourself: Next.js, React and a headless CMS"),
        p(
          "I build on Next.js, React and TypeScript with Sanity or another headless CMS — the same setup my own site runs on in three languages. Nothing proprietary, nothing only I can maintain, and no platform deciding what is possible later. Pages are generated ahead of time and served from a CDN, so the site is fast without effort, and hosting on Vercel costs little or nothing at the start. More on the stack is on the ",
          link("Next.js development", "/services/nextjs-development-services"),
          " page.",
        ),

        h2("SEO for a startup website from day one"),
        p(
          "A new domain has no authority, so it cannot win on strength. Structure is the only advantage available early, and it compounds: pages built correctly at launch accumulate, while pages built badly have to be redone first. From the first deploy the site has clean URLs, metadata from CMS fields, a sitemap that updates itself, structured data for the organization and the product, and Core Web Vitals in the green. Ongoing work on rankings, content and links is on the ",
          link("SEO for startups", "/seo-for-startups"),
          " page.",
        ),

        h2("A startup website that ChatGPT, Perplexity and Gemini can explain"),
        p(
          "Buyers and investors increasingly ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews “what tools reconcile invoices with the bank automatically” and read the short answer first. An assistant can only describe a product it can read. So the site serves full HTML, states plainly what the product does, for whom, what it costs and how it compares, and marks it up as a SoftwareApplication or Product. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. A relocation guide on Next.js built this way brings enquiries from AI search. More in the guide ",
          link("how clients find you through ChatGPT", "/blog/how-clients-find-you-through-chatgpt"),
          " and on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Code and content your first engineer can take over"),
        p("Startups hire engineers. When yours arrives, the site should be something they pick up rather than argue to rebuild: your GitHub repository, a stack they recognise, typed code, a README with the decisions that matter, and the CMS, hosting, domain and analytics accounts in your name. The handover is a transfer, not archaeology. Until then, I stay available for changes and new pages."),

        h2("Languages and new markets on a startup website"),
        p(
          "Adding a market later should be a content decision, not a rebuild. The locale structure — addresses per language, hreflang, a switcher that keeps the page, translated slugs — goes in from the start, whether you use it in month one or month twelve. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("Startup website design: MVP, waitlist, pricing and investor pages"),
        p(
          "Development is one half of a startup site; how it looks and leads a visitor to sign up is the other. The first screen, the waitlist and MVP pages, the pricing table, the investor page and the brand are covered on the ",
          link("startup website design", "/startup-website-design"),
          " page. A product sold as a subscription has its own page: ",
          link("SaaS website design", "/saas-website-design"),
          ".",
        ),

        h2("How much a startup website costs"),
        li("A landing page or small site on Next.js with a headless CMS, design included: 700–1,400 €."),
        li("A startup website with product, pricing and content sections, a blog or changelog, several languages and integrations: from 2,000 €."),
        p(
          "If the task right now is minimal, I say so and quote the smaller option. Hosting and the CMS plan are often free at the start and are paid to the providers directly. All prices are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Startup website development: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a startup website cost?", "700–1,400 € for a landing page or small site on Next.js with a headless CMS; from 2,000 € for a site with product, pricing and content sections, languages and integrations. Design is included. If the task is minimal right now, I say so."],
          ["Is a website builder enough for a startup?", "At the very beginning, often you should. It stops being right when you need real content structure, technical SEO beyond the basics or an integration the builder did not anticipate. By then the site carries traffic, and moving it takes care."],
          ["Can we change the site ourselves?", "Yes, and for a startup that is the requirement. Copy, pages and sections live in a CMS and are edited by whoever owns positioning, without a deploy. A site that needs a developer for every change stops matching the product within months."],
          ["Can our own developers take over the site later?", "The site is yours to take over: your repository, a standard stack, typed code and documented decisions. Your first engineer should be able to pick it up rather than recommend replacing it."],
          ["Does SEO matter this early?", "More than later, in one sense: a new domain has no authority, so structure is the only advantage available, and it compounds. Pages built correctly now accumulate value; pages built badly have to be redone first."],
          ["Can we add languages later?", "Yes, if the locale structure is in place from the start, which is how I build it. Retrofitting multilingual support onto a site not designed for it is much more work than including the structure and using it when you are ready."],
          ["How long does it take to launch?", "A landing page or a small site usually takes two to four weeks from the brief. A fuller site takes longer, mostly depending on how settled the positioning and copy are."],
          ["Will ChatGPT describe our product correctly?", "It describes what it can read. A site that states in text what the product does, for whom and at what price, with structured data, gives ChatGPT, Perplexity and Gemini something accurate to repeat."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a startup website: what to send me"),
        p(
          "Send a few lines about the product, who it is for at this stage, what the site has to prove now, the pages you expect to rewrite soon, and any current site, deck or Figma file. I will reply with a proposed page list for this stage and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
