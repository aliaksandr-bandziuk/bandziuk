// Landing page fixture: Generative engine optimization services (EN), the GEO
// hub /services/ai-ready-seo-and-geo-optimization (Sanity _id 831dc620-…).
// Rewrite of the old hub (features → text → table → text → image → FAQ) on
// the landing template, same address, same role: it explains the field and
// routes to the four services (audit, correction, monitoring, readiness).
// Semantic core: research/pseo/page-core/ai-search.md — generative engine
// optimization services 720, geo services 720, generative engine optimization
// agency 390; DataForSEO 22.12.2026 (research/dataforseo/gsc-dec22-demand.json):
// geo agency US 720 / UK 320, generative engine optimization agency 480,
// ai visibility agency 210 / 110, ai visibility services 140. «AI search
// optimization» stays the H1 of /services/ai-search-readiness — here only in
// text. GSC question «who specialises in improving visibility across ai
// assistants and generative search» goes into the FAQ verbatim.
// Prices from the four service pages: audit from 250 €, monitoring from
// 250 €/month, correction and readiness from 800 €.
// Studies: 141 answers (/blog/ai-assistant-recommendations-study), 1,331
// answers (/blog/real-estate-ai-visibility-study) — the agency there stays
// unnamed and is not tied to any portfolio card.
// Hero: an illustrated assistant answer with fictional firms only.
import { p, h2, li, link, k } from "./pt";

export const geoServicesEn = {
  lang: "en",
  group: "geo-services",
  slug: "ai-ready-seo-and-geo-optimization",
  parentPath: ["services"],
  pageType: "service",
  title: "Generative engine optimization services",
  heading: "Generative Engine Optimization (GEO) Services and AI-Ready SEO",
  excerpt:
    "I provide generative engine optimization services: I find out what ChatGPT, Perplexity, Gemini and Google AI Overviews say about your business, correct what they get wrong and make your site the source they quote. No agency in between, and every step is measured.",
  seo: {
    metaTitle: "Generative Engine Optimization (GEO) Services | Bandziuk",
    metaDescription:
      "Generative engine optimization services: get named, and named correctly, in ChatGPT, Perplexity, Gemini and AI Overviews. GEO audit from 250 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["GEO audit from 250 €", "ChatGPT, Perplexity, Gemini, AI Overviews", "Reply within one business day"],
  heroPhonePoints: ["Named in the answer", "Described correctly", "Your site as the source", "Measured monthly"],
  heroVisual: "answer",
  heroAnswer: {
    label: "AI assistant · illustration",
    question: "Which accounting firm in Warsaw works with startups?",
    answer:
      "Two firms come up most often. *Kestrel Accounting* works only with startups, publishes its fixed monthly fees and handles reporting for foreign founders in English. Northbank Tax also takes startups among other clients.",
    sources: [
      { _key: "s1", name: "kestrel-accounting.example", ours: true },
      { _key: "s2", name: "Business directory" },
      { _key: "s3", name: "Google reviews" },
      { _key: "s4", name: "Startup community article" },
    ],
    note: "Illustration with fictional firms: the highlighted one states on its own pages who it serves and what it costs.",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "GEO audit: what ChatGPT, Perplexity, Gemini and AI Overviews say about your business", price: 250, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Correcting wrong information about your business in AI answers", price: 800, currency: "EUR", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Preparing a website for AI search: facts, structured data, crawlable content", price: 800, currency: "EUR", unit: "one-off" },
    { _key: "offer4", _type: "offer", name: "AI brand monitoring: the same questions every month", price: 250, currency: "EUR", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which services does generative engine optimization include?",
      answer: "Generative engine optimization covers four services: an audit of what AI assistants say about your business now, correction of wrong facts at their source, monthly monitoring on the same questions, and preparing your website so assistants can read and quote it. Off-site sources and measurement run through all four. An audit costs from 250 €, correction or site preparation from 800 €, monitoring from 250 € a month.",
      items: [
        { _key: k("o"), iconName: "search", title: "Audit of AI answers", text: "What assistants say about you now, recorded" },
        { _key: k("o"), iconName: "shield-check", title: "Correction of wrong facts", text: "Fixed at the source the assistant reads" },
        { _key: k("o"), iconName: "activity", title: "Monthly monitoring", text: "The same questions, so changes are visible" },
        { _key: k("o"), iconName: "code", title: "A site assistants can quote", text: "Facts, structured data, crawlable content" },
        { _key: k("o"), iconName: "link", title: "Sources outside your site", text: "Directories, reviews and articles that name you" },
        { _key: k("o"), iconName: "trending-up", title: "Measured before and after", text: "Named, described, cited — per assistant" },
      ],
      prices: [
        { _key: k("r"), label: "GEO audit", value: "from 250 €", note: "one-off" },
        { _key: k("r"), label: "Correction or AI search readiness", value: "from 800 €", note: "one-off project", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: websites built to be quoted by AI assistants",
      subtitle:
        "These sites were written and structured so that assistants can read them, quote them and name the business behind them. My own site has more than a thousand pages in three languages and is cited by Bing Copilot. A residency guide compares twelve countries with more than 450 sources and brings enquiries from AI search. A psychotherapist’s site moved with all 468 posts to a new platform and shows up in ChatGPT. A consultant’s 153-page site was written to be quoted by assistants, and a real estate platform in five languages has grown without a single bought link.",
      picks: [
        "develop-and-optimize-a-personal-website-with-seo",
        "residency-by-investment-guide-with-sourced-figures",
        "psychotherapist-website-milan",
        "consultant-website-design-retail-analytics",
        "build-and-optimize-a-multilingual-real-estate-platform",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for generative engine optimization",
      subtitle: "I reply within one business day with what I would check first in ChatGPT, Perplexity, Gemini and AI Overviews, and a fixed price.",
      contextLabel: "Company name or website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you need first?", options: ["Know what AI says about us", "Fix wrong facts in AI answers", "Get named in AI answers", "Not sure"] },
        { _key: k("z"), question: "Where are your customers?", options: ["One city", "One country", "Several countries"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I provide generative engine optimization services: the work of getting a business named, and named correctly, when buyers ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews instead of searching. I do it myself, from the first audit to the changes on the site, and measure the result on the same questions before and after."),

        h2("Generative engine optimization services: two problems, four services"),
        p("People increasingly ask an assistant instead of searching. The answer names two or three companies, and the buyer usually contacts one of them. That creates two separate problems, and most work sold as GEO mixes them up."),
        p("The first is visibility: whether you are named at all when someone describes their situation to an assistant. The second is accuracy: what gets said about you when you are named — an old price, a service you dropped, a capability credited to a competitor, a warning to check your credentials."),
        p("The diagnosis differs, and so does the work. If you appear in two answers out of twenty, that is visibility. If you appear in fifteen and half of them describe you wrongly, that is accuracy, and adding content will not touch it."),

        h2("How to tell which GEO service you need"),
        li(link("AI visibility audit", "/services/ai-visibility-audit"), " — you do not know what assistants say about you. Start here: it is the cheapest of the four and decides which of the others you need."),
        li(link("Correcting wrong information in AI answers", "/services/fix-ai-misinformation"), " — assistants describe you incorrectly."),
        li(link("AI brand monitoring", "/services/ai-brand-monitoring"), " — corrections are done and you need to know if they hold, month after month."),
        li(link("Preparing a website for AI search", "/services/ai-search-readiness"), " — you are rarely or never named, and the site is hard for assistants to read."),
        p("Typing your company name into ChatGPT once gives an impression, not a measurement: answers change between runs. The audit asks the same questions in a controlled way and records them, so next month’s run can be compared."),

        h2("Where wrong facts in AI answers come from: live sources and training data"),
        p("An error lives in one of two places, and only one of them can be reached. In a live source — an old directory listing, a press item, a competitor’s comparison page — the assistant searched, found it and repeated it. Fix the source and the claim changes after the next crawl, usually within weeks."),
        p("In the model’s training data there is no live source to fix. That version of your company stays until the model is retrained, on the platform’s schedule. Knowing which case you have is what keeps months from going into work that was never going to respond, and it is settled in the audit, before correction is quoted."),

        h2("Generative engine optimization in numbers: two studies of AI answers"),
        p(
          "I measure this rather than assume it. In September 2026 I sent the same 47 buying questions to ChatGPT, Perplexity and Google AI Mode and counted every citation in 141 answers. Perplexity cited 16.7 sources per answer, AI Mode 3.7 and ChatGPT 1.6, which decides whether a website can influence an answer at all. The method and data are in the ",
          link("study of 141 AI answers", "/blog/ai-assistant-recommendations-study"),
          ".",
        ),
        p(
          "In December 2026 I tracked 1,331 answers from five assistants to 33 questions property buyers ask. A real estate agency’s site was the most cited source, used in 22% of answers, but the agency was named in only 17%: in 81 answers the assistant took facts from its listing pages and recommended someone else. Gemini named the agency in 25% of answers, ChatGPT in 6%. The details are in the ",
          link("study of 1,331 AI answers", "/blog/real-estate-ai-visibility-study"),
          ".",
        ),

        h2("GEO agency, AI visibility agency or one specialist: who to hire"),
        p("GEO is sold by large agencies that added it to their SEO packages, by new AI visibility agencies built around one tool, and by independent specialists. For the buyer the useful difference is not size but who measures and who changes the site. Most GEO work ends in the code and the content of your pages: structured data, crawlable text, facts stated plainly. An agency that only reports, and a consultant who only recommends, both leave that part to someone else."),
        p("I work as one specialist without an agency in between: I am a web developer and SEO consultant in Warsaw, I build websites on Next.js and work on their visibility in Google and in ChatGPT, Perplexity, Gemini and Google AI Overviews. I work with businesses in Europe and worldwide, in English, Polish and Russian, under a contract with invoices in euros. The first call takes 15–30 minutes and is free."),

        h2("Checking a generative engine optimization agency before you hire it"),
        p("The same checks apply to any GEO contractor, me included:"),
        li("They record how assistants answer your questions before any work starts, and ask the same questions afterwards."),
        li("They name the assistants where results are checked, instead of promising “getting into ChatGPT” in general."),
        li("They work on the site and on outside sources — profiles, directories, reviews — because site edits alone are not enough."),
        li("They do not promise first place in an answer: the assistant decides the order of mentions itself."),
        li("They say which part of the work is AI search optimization of the site and which part is correction, and price them separately."),

        h2("AI search optimization for e-commerce, finance and B2B companies"),
        p("The mechanics are the same in every industry, but the sources assistants rely on differ. In e-commerce they compare shops on facts — range, prices, delivery, returns, reviews — and those facts need to be in category text and product structured data, not only in catalogue filters. For banks and financial companies, answers about rates and terms are built from official pages, regulator data and large comparison sites, so your site needs exact, dated terms that match them. In B2B, assistants name companies they see in several independent places: case studies with figures, industry directories, profiles, articles and talks. The audit shows which of these sources the assistants use in your niche."),

        h2("GEO, AEO and AI SEO: how the related services fit together"),
        p(
          "The four services above are about being named and described correctly. Which questions your pages answer, and whether your wording is the one quoted in an answer box or an AI Overview, is ",
          link("answer engine optimization", "/services/answer-engine-optimization-services"),
          ". If you want Google rankings and AI answers handled as one ongoing job, see ",
          link("AI SEO services", "/services/ai-seo-services"),
          "; for ChatGPT alone and for each language model measured separately, see ",
          link("ChatGPT SEO services", "/services/chatgpt-seo-services"),
          " and ",
          link("LLM SEO services", "/services/llm-seo-services"),
          ". The difference between GEO and SEO is laid out with data in ",
          link("GEO vs SEO", "/blog/geo-vs-seo"),
          ", and the term itself in ",
          link("what is generative engine optimization", "/blog/what-is-generative-engine-optimization"),
          ".",
        ),

        h2("Outcomes generative engine optimization cannot promise"),
        p("Nobody can guarantee what an assistant will say. Answers vary between runs, change over time and depend on phrasing, language and whether the assistant searched at all. There is no fixed timeline for corrections either: changes to sources take effect after a recrawl, usually weeks, and claims from training data may not change this quarter. And GEO does not replace search work: AI visibility rests on the same technical base as Google, so if your pages are not indexed or load badly, there is nothing to build on."),

        h2("How much generative engine optimization services cost"),
        li("GEO audit — what assistants say about you on your buyers’ questions, recorded: from 250 €."),
        li("Correcting wrong information in AI answers: from 800 €."),
        li("Preparing a website for AI search: from 800 €."),
        li("AI brand monitoring on the same questions every month: from 250 € a month."),
        p(
          "Each service page gives its own price and what it depends on. There is no single package, because the four are different pieces of work. All my prices are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Generative engine optimization services: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much do generative engine optimization services cost?", "A GEO audit costs from 250 €, correcting wrong information or preparing a site for AI search from 800 €, and monthly monitoring from 250 € a month. Describe your business and I will say which of these you need and give a fixed price."],
          ["Which of the four GEO services should I start with?", "The audit, unless you already know what is wrong and where it comes from. It is the cheapest of the four and decides the rest, including the possibility that nothing needs doing yet."],
          ["Who specialises in improving visibility across AI assistants and generative search?", "Large SEO agencies with a GEO offer, AI visibility agencies and independent specialists. I am one of the latter: I measure what ChatGPT, Perplexity, Gemini and Google AI Overviews say about a business and change the site and its sources myself, without an agency in between."],
          ["Will generative engine optimization improve my Google rankings?", "Not directly. Part of the work overlaps with technical SEO — structured data, clear facts, removing what is outdated — and helps search in general, but GEO targets what assistants say, which works differently. If rankings are the goal, ongoing SEO is the right service, and I will say which one your situation calls for."],
          ["Is generative engine optimization the same as answer engine optimization?", "They overlap. GEO is about being named and described correctly in answers assistants write from many sources; AEO is about being the page a search engine quotes directly. Both start with the same work on the site, so I explain on each service page which part it covers."],
          ["Do we need GEO if our SEO is already good?", "Possibly not. Sites with a strong technical base often already appear in AI answers, and then the useful question is accuracy, not visibility, which is a smaller piece of work. The audit will show which."],
          ["How long does generative engine optimization take to show results?", "Corrections in live sources usually show after the next crawl, within weeks. Visibility work on the site and outside sources takes months, and claims from training data change only when the model is retrained. Monitoring on the same questions shows when the answers move."],
          ["Can we do generative engine optimization ourselves?", "Much of it. The audit method, the correction sequence and the monthly measurement are described in my articles, and some clients have implemented from the reports themselves. The harder parts alone are structured data and knowing which errors are worth pursuing."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order generative engine optimization services: what to send me"),
        p(
          "Send your website, the questions your buyers ask before they contact anyone, the countries and languages you sell in, and what you have seen ChatGPT or other assistants say about you, if anything. I will reply with which of the four services you need and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
