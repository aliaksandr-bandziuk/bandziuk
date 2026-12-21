// Service page fixture: Website SEO audit (EN), group «seo-audit». Rewrite of
// an existing old-template service page (textContent + doubleTextBlock + forms
// + table) on the landing template, same address /services/seo-audit.
// Semantic core: research/pseo/core.csv — seo audit 22,200 (H1, metaTitle,
// intro, several H2, FAQ), website audit 12,100 (metaTitle, H1, H2), seo audit
// for small business 140 (own H2). Related, unmeasured: technical seo audit,
// seo audit report, seo audit cost.
// Kept from the old page (all keyword H2s): when an audit is the right first
// step; which areas an audit analyses (technical, visibility, structure and
// content, competitors → four H2s); deliverables; limits of an audit; real
// audit vs tool report; cost; small business; process; FAQ (3 old questions).
// Added: AI search checks (GEO, AEO) — the RU page already had them.
// Removed: the banned wording (owner’s rule), the two forms (the quote form
// replaces them), the yes/no table (now a list under the small-business H2).
// NOT on this page: performance and code in depth
// (/services/website-performance-and-code-audit), AI visibility as its own
// audit (/services/ai-visibility-audit), fixing what the audit finds
// (/services/technical-seo-services), traffic drops
// (/services/traffic-drop-recovery) — each linked once.
// Prices: /pricing — audit from 250 € one-off, ongoing SEO from 800 € a month.
import { p, h2, li, ol, link, k } from "./pt";

export const seoAuditEn = {
  lang: "en",
  group: "seo-audit",
  slug: "seo-audit",
  parentPath: ["services"],
  pageType: "service",
  title: "Website SEO Audit",
  heading: "Website SEO Audit: Technical Errors, Content, Competitors and AI Search",
  excerpt:
    "An SEO audit shows what holds your website back in Google and in AI answers, which pages have potential and what to fix first. I do it myself, by hand, for a fixed price from 250 €, and you keep a prioritised action list you can carry out with me or without me.",
  seo: {
    metaTitle: "SEO Audit Service: Website Audit from €250 | Bandziuk",
    metaDescription:
      "Website SEO audit from €250 one-off: technical errors, content and keywords, competitors, ChatGPT and AI Overviews, with a prioritised action list.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Audit from 250 €", "Google + ChatGPT, Perplexity, Gemini", "Done by hand, not by a tool"],
  heroPhonePoints: ["Indexing", "Speed", "Keywords", "AI answers"],
  heroVisual: "serp",
  heroSerp: {
    query: "emergency plumber near me",
    brand: "Northgate Plumbing",
    category: "Plumber",
    status: "Open 24 hours",
    actions: ["Call", "Website", "Directions"],
    other: "City Drain Services",
    otherCategory: "Plumber",
    question: "Who can fix a burst pipe tonight?",
    intro: "Northgate Plumbing explains on its site:",
    quote: "“burst pipes and leaks repaired the same night across the north side, call-out without waiting for morning”",
    source: "northgateplumbing.example › emergency",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Website SEO audit with a prioritised action list", price: 250, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Ongoing SEO after the audit: fixes, content and monthly reports", price: 800, currency: "EUR", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which checks does a website SEO audit include?",
      answer: "A website SEO audit covers technical SEO and indexing, speed and Core Web Vitals, content and search intent, keyword potential, competitors and how ChatGPT, Perplexity and Google AI Overviews see the site. It ends with a prioritised action list. The audit costs from 250 € one-off; ongoing SEO after it, if you want it, from 800 € a month.",
      items: [
        { _key: k("o"), iconName: "file-search", title: "Technical SEO and indexing", text: "What Google crawls, indexes and ignores, and why" },
        { _key: k("o"), iconName: "gauge", title: "Speed and Core Web Vitals", text: "On phones, on the pages that bring enquiries" },
        { _key: k("o"), iconName: "file-text", title: "Content and search intent", text: "Pages that compete with each other or answer the wrong question" },
        { _key: k("o"), iconName: "search", title: "Keywords and potential", text: "Queries your buyers use, with real search volumes" },
        { _key: k("o"), iconName: "target", title: "Competitors", text: "Who ranks instead of you and what they do differently" },
        { _key: k("o"), iconName: "sparkles", title: "AI search: GEO and AEO", text: "Whether ChatGPT, Perplexity and AI Overviews name you" },
      ],
      prices: [
        { _key: k("r"), label: "Website SEO audit", value: "from 250 €", note: "one-off, prioritised action list", highlight: true },
        { _key: k("r"), label: "Ongoing SEO after the audit", value: "from 800 € a month", note: "optional" },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "SEO audit portfolio: websites where the work started with an audit",
      subtitle:
        "On each of these sites the first step was an audit, and the plan that followed came from it. A 3D scanning company’s site had no button or form and brought no enquiry in two years; after the rebuild and SEO it brings several a week and ranks in the top 3 in Poland for niche queries. On a Warsaw wheel workshop’s site the audit found that a tap on the phone number did not work on iPhones and that PageSpeed sat around 40; after the fixes the pages score 90+ and form enquiries started. An education agency’s site went from one country to ten with Performance raised from 61 to 91. A Cyprus real estate platform in five languages grows without bought links, and my own site on Next.js is cited by Bing Copilot.",
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "auto-repair-seo-and-ux-boost",
        "seo-case-study-education-agency",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "develop-and-optimize-a-personal-website-with-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Order an SEO audit of your website",
      subtitle: "Send the address of your site. I reply within one business day with what I would check first and a fixed price for the audit. The first 15–30 minute call costs nothing.",
      contextLabel: "Your website",
      contextPlaceholder: "https://…",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What is the main problem?", options: ["The site brings no enquiries", "Traffic from Google dropped", "SEO was done before without clear results", "A new site or a migration is planned"] },
        { _key: k("z"), question: "What do you want from the audit?", options: ["A list of fixes for my developer", "A decision whether SEO is worth it", "A plan for ongoing SEO", "To know how ChatGPT describes the business"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("An SEO audit is a manual review of a website against one question: why it does not bring the visitors and enquiries it could, and what to change first. I do every audit myself, from the crawl to the conversation about the results, at a price fixed before I start. You get a document with confirmed causes and an order of work, not a scanner’s list of warnings."),

        h2("When an SEO audit is the right first step"),
        p("An audit is most useful before money goes into content, links or a new site. It makes sense if:"),
        li("the website does not bring leads or enquiries, even though the business is good"),
        li("organic traffic from Google is flat or falling"),
        li("SEO was done in the past and nobody can say what it changed"),
        li("you are planning a new website or a move to another platform and want to keep what already ranks"),
        li("you want to know what to do first — and what can wait"),
        p(
          "An audit replaces guesswork with a decision. If traffic dropped sharply after an update or a migration, the work is narrower and faster; it is described on the ",
          link("traffic drop recovery", "/services/traffic-drop-recovery"),
          " page.",
        ),

        h2("Technical SEO audit: indexing, speed and site structure"),
        p("The technical part answers whether Google can find, read and trust the pages you want to rank. I check:"),
        li("which pages are indexed, which are excluded and why: noindex, canonicals, redirects, duplicates, thin pages"),
        li("robots.txt, the XML sitemap and whether its dates tell Google the truth"),
        li("site structure and internal links: how many clicks the important pages are from the home page, and which pages nobody links to"),
        li("speed and Core Web Vitals on phones, on the pages that matter, not only the home page"),
        li("mobile usability, structured data, hreflang on multilingual sites and the HTML that the server actually sends"),
        p(
          "The sitemap check often finds the same fault; it has its own write-up: ",
          link("what happens to lastmod in a sitemap", "/blog/sitemap-lastmod"),
          ". On a site built by an AI coding agent the list is the same, with one addition: whether the agent’s own content rules let the pages contain the words they are found by — ",
          link("what that looked like on a site nobody checked", "/blog/ai-coding-agent-needs-a-specialist"),
          ". When speed and code are the main problem, the deeper review is the ",
          link("website performance and code audit", "/services/website-performance-and-code-audit"),
          ".",
        ),

        h2("Content and keyword audit: search intent and pages that compete with each other"),
        p("Most wasted SEO budget goes into correct work on the wrong pages. The content part of the audit looks at:"),
        li("the queries your buyers really use, with search volumes, and which page on your site should answer each of them"),
        li("pages that compete with each other for the same query, so neither ranks well"),
        li("pages that answer a different question from the one people search for"),
        li("gaps: services, products or questions with demand and no page at all"),
        li("titles, descriptions and headings that do not say what the page offers"),
        li("issues that cost enquiries once a visitor arrives: no visible way to contact you, a form that is hard to find, a phone number that does not open the dialler"),

        h2("Competitor analysis in an SEO audit"),
        p("Rankings are relative, so the audit looks at the sites that are shown instead of yours: which of their pages rank for your queries, how those pages are built, what they cover that yours do not, and where the competition is weak enough to win. The result is a short list of realistic opportunities, not a wish to beat everyone on every query. Competitors are named in the report and nowhere else."),

        h2("SEO audit for AI search: ChatGPT, Perplexity, Gemini and AI Overviews (GEO, AEO)"),
        p("Part of your future clients first ask ChatGPT, Perplexity or Gemini, and in Google they see an AI answer above the results. So the audit includes a separate check of how the site looks to AI search. This work is called GEO (generative engine optimization) and AEO (answer engine optimization). I check:"),
        li("whether robots.txt, the firewall and the CDN let in the AI search crawlers: OAI-SearchBot (ChatGPT search), PerplexityBot and Googlebot"),
        li("whether the main text, prices and contact details are in the HTML the server sends: some AI crawlers do not run JavaScript and miss what loads later"),
        li("whether pages answer clients’ questions in the first sentences of a section, so an assistant has something to quote"),
        li("what ChatGPT, Perplexity and AI Overviews answer to five to ten of your clients’ main questions: whether they name you, which sites they cite, whether they get facts about the company wrong"),
        li("whether the name, services and prices match on the site, in the Google profile and in directories: assistants assemble an answer from several sources, and contradictions confuse them"),
        p(
          "The result is a separate section of the report. A full review of how assistants describe the brand, with monitoring, is the ",
          link("AI visibility audit", "/services/ai-visibility-audit"),
          ".",
        ),

        h2("Which deliverables does a website SEO audit include?"),
        p("After the audit you receive findings you can act on, not general advice:"),
        li("a diagnosis of the key problems, each with a confirmed cause and the pages it affects"),
        li("a prioritised action list: what to do first, what later, and what is not worth doing"),
        li("the queries and pages to focus on, with the reasoning"),
        li("an assessment of whether SEO makes sense for your business at all"),
        li("a call to go through the results and your questions"),
        p("The report is written for the person who will carry it out: you, your developer or another specialist. The audit does not require any further cooperation with me."),

        h2("SEO audit process — step by step"),
        ol("A short introductory call: the business, the market, what the site should bring."),
        ol("Access to Google Search Console and analytics, if you have them; without access I work from public data and say what it cannot show."),
        ol("Crawl, manual review of the site and of competitors, keyword research and the AI search check."),
        ol("The report with priorities."),
        ol("A call to go through the findings and the next steps."),

        h2("How to tell a real SEO audit from an automated tool report"),
        p("A tool report is generated in seconds and lists every deviation from a generic checklist, sorted by the tool’s own severity scale. It will tell you that eighty images lack alt text and that a heading is out of order. Neither fact explains why the site does not bring enquiries."),
        p("A real audit starts from the business question and works backwards. It looks at which queries your buyers actually use, which of your pages compete with each other, what competitors rank for and why, and which two or three changes would move the most. The output is ordered by impact on your situation, not by a scanner’s colour. The practical test: if the document could have been written without knowing what you sell and to whom, it is a tool report with a cover page."),

        h2("Limits of an SEO audit: what it can and cannot tell you"),
        p("An audit answers a narrow set of questions precisely: why the pages you already have are not ranking, which of them have potential and which are dead weight, what blocks indexation, and what a realistic order of work looks like."),
        p("What an audit cannot do is predict positions. Anyone who attaches a ranking forecast to a diagnosis is selling certainty that does not exist: results depend on what competitors do next. An audit also does not replace the work itself — it produces a prioritised list, not a finished site. It buys you a decision, not a result. If the conclusion is that search is the wrong channel for your business, that is a useful outcome: it saves the months and the budget that would have gone into finding out slowly."),

        h2("Is an SEO audit right for a small business?"),
        p("For a small business an audit is often the most useful SEO spend, because it shows where a limited budget pays back. It fits if:"),
        li("you want decisions based on data, not assumptions"),
        li("you do not want to spend money on work that will not move anything"),
        li("you plan to act on the findings, yourself, with your developer or with me"),
        p("It is a poor fit if you expect results the week after the report, or if nobody will have time to carry out the list."),

        h2("How much does an SEO audit cost?"),
        li("Website SEO audit: from 250 €, one-off, with a prioritised action list and a call about the results."),
        li("A free online consultation of 15–30 minutes before you order: we go through your situation, I say whether an audit makes sense and what it would cover."),
        li("Ongoing SEO after the audit, if you want it: from 800 € a month."),
        p(
          "The final price depends on the size of the site and the number of languages, and is fixed before I start. Carrying out the technical fixes in the code is separate work, described on the ",
          link("technical SEO services", "/services/technical-seo-services"),
          " page. All prices are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "SEO audit: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Can I order only an audit without ongoing SEO?", "Yes. The audit is a standalone service with its own price. You can carry out the list yourself, give it to your developer or another specialist, or continue with me — the audit does not oblige you to anything."],
          ["In what format will I receive the SEO audit?", "A written report with the findings, their causes, the pages they affect and the order of work, plus a call to go through it. The structure follows your site: a small service site and a large shop need different depth."],
          ["Does an audit guarantee ranking improvements?", "No. An audit identifies what should be done and in what order. Results depend on carrying out the list and on what competitors do, and nobody can promise positions in advance."],
          ["How much does a website SEO audit cost?", "From 250 €, one-off. The final price depends on the size of the site and the number of languages and is fixed before the work starts. The first 15–30 minute call is free."],
          ["Do you need access to Google Search Console?", "It helps a lot: it shows which pages are indexed and which queries bring impressions. Without access I work from public data and mark what that data cannot show."],
          ["Does the audit cover ChatGPT and AI search?", "Yes. A separate section checks whether AI crawlers can read the site, whether the pages give assistants something to quote, and what ChatGPT, Perplexity and Google AI Overviews say about your business today."],
          ["Can you also fix what the audit finds?", "Yes, as separate work: technical fixes in the code, content changes or ongoing SEO. You decide after reading the report."],
          ["Do you work with clients outside Poland?", "Yes, remotely, in English, Polish or Russian. I work on Central European Time and invoice in EUR, or in another currency by agreement."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order an SEO audit: what to send me"),
        p(
          "Send the address of your site, a few lines about what you sell and to whom, the countries and languages you target, and what worries you most — no enquiries, a traffic drop, a planned migration. If you can, add access to Google Search Console. I will reply with what I would check first and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
