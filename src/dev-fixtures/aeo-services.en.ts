// Landing page fixture: Answer engine optimization (AEO) services (EN),
// /services/answer-engine-optimization-services (Sanity _id singlepage-answer-engine-optimization).
// Rewrite of the old-template page (benefits → grid → text → image → steps → FAQ) on the
// landing template, same address. Role in the AI group: AEO = being the answer quoted for a
// question (AI Overviews, AI Mode, People also ask, ChatGPT, Perplexity); GEO hub = being
// named and described correctly. Bare «answer engine optimization» (2,400) stays with
// /blog/what-is-answer-engine-optimization.
// Demand: research/dataforseo/aeo-demand.* (23.12.2026): aeo services US 480 / UK 70,
// answer engine optimization services 720 (Labs), answer engine optimization aeo services 320,
// best answer engine optimization services 170, aeo optimization 720, aeo seo 720 / 210,
// aeo company 260, aeo consultant 170; PAA «Is AEO legit?», «Is AEO replacing SEO?».
// Prices agreed with the owner 23.12: AEO audit from 250 €, page work from 800 €,
// monitoring from 250 €/month.
// Facts: Google «Optimizing for generative AI features» guide (indexed + snippet-eligible; no LLMS.txt
// or special markup; structured data not required, no special schema; «still SEO»); FAQ rich results not shown to any site since
// 7.05.2026; 141-answer study (Perplexity 16.7, AI Mode 3.7, ChatGPT 1.6 sources per answer).
// Hero: an illustrated AI answer that quotes a fictional firm's page.
import { p, h2, li, link, k } from "./pt";

export const aeoServicesEn = {
  lang: "en",
  group: "answer-engine-optimization",
  slug: "answer-engine-optimization-services",
  parentPath: ["services"],
  pageType: "service",
  title: "Answer engine optimization services",
  heading: "Answer Engine Optimization (AEO) Services: Your Answers Quoted in AI Overviews and ChatGPT",
  excerpt:
    "I provide AEO services: I find the questions your buyers ask, give each one a page that answers it in the first sentence, and measure whether Google AI Overviews, ChatGPT, Perplexity and Gemini quote your wording. No agency in between.",
  seo: {
    metaTitle: "AEO Services: Answer Engine Optimization | Bandziuk",
    metaDescription:
      "AEO services: a question map from real searches, pages that answer in the first sentence, and quotes measured in AI Overviews and ChatGPT. From 250 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["AEO audit from 250 €", "AI Overviews, ChatGPT, Perplexity, Gemini", "Reply within one business day"],
  heroPhonePoints: ["Your question mapped", "Answered in one sentence", "Quoted as the answer", "Measured before and after"],
  heroVisual: "answer",
  heroAnswer: {
    label: "AI answer · illustration",
    question: "How long does it take to rewire a two-room flat?",
    answer:
      "Usually a few days. As *Brightwire Electrical* explains on its pricing page, the work starts with a written survey, and the time depends on whether walls are opened and how many new circuits are added.",
    sources: [
      { _key: "s1", name: "brightwire-electrical.example", ours: true },
      { _key: "s2", name: "Home improvement forum" },
      { _key: "s3", name: "Electricians' association guide" },
    ],
    note: "Illustration with a fictional firm: its page states the question as a heading and answers it in the next sentence, so the assistant quotes it.",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "AEO audit: question map and a recorded baseline in AI Overviews, ChatGPT and Perplexity", price: 250, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "AEO optimization of pages: one page per question, answers written to be quoted", price: 800, currency: "EUR", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "AEO monitoring: the same questions every month", price: 250, currency: "EUR", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "AEO services: what the work includes",
      answer: "Answer engine optimization services cover six pieces of work: a map of the questions your buyers ask, one owner page for each question, answers written so they can be quoted, structured data that repeats them, a recorded baseline in Google AI Overviews, ChatGPT and Perplexity, and the same questions asked again after the changes. An AEO audit costs from 250 €, page work from 800 €, monitoring from 250 € a month.",
      items: [
        { _key: k("o"), iconName: "search", title: "Question map", text: "From Search Console, People also ask and prompts" },
        { _key: k("o"), iconName: "file-text", title: "One page per question", text: "No two pages competing for the same answer" },
        { _key: k("o"), iconName: "message-circle", title: "Answers written to be quoted", text: "The answer in the sentence after the heading" },
        { _key: k("o"), iconName: "code", title: "Structured data", text: "Markup that repeats what the page says" },
        { _key: k("o"), iconName: "activity", title: "Baseline before work", text: "Every question asked and recorded" },
        { _key: k("o"), iconName: "trending-up", title: "Measured after", text: "Quoted or not, per question and per engine" },
      ],
      prices: [
        { _key: k("r"), label: "AEO audit", value: "from 250 €", note: "one-off" },
        { _key: k("r"), label: "AEO optimization of pages", value: "from 800 €", note: "one-off project", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: sites where every answer is written to be quoted",
      subtitle:
        "On these sites the questions buyers ask are headings and the answers follow in the next sentence. My own site has more than a thousand pages in three languages and is cited by Bing Copilot. A residency guide compares twelve countries with more than 450 sources and brings enquiries from AI search. A consultant’s 153-page site was written to be quoted by assistants, and a real estate platform in five languages has grown without a single bought link.",
      picks: [
        "develop-and-optimize-a-personal-website-with-seo",
        "residency-by-investment-guide-with-sourced-figures",
        "consultant-website-design-retail-analytics",
        "build-and-optimize-a-multilingual-real-estate-platform",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for answer engine optimization",
      subtitle: "I reply within one business day with the questions I would check first in AI Overviews, ChatGPT and Perplexity, and a fixed price.",
      contextLabel: "Company name or website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you need first?", options: ["Find the questions worth answering", "Get our answers into AI Overviews", "Know where we are quoted now", "Not sure"] },
        { _key: k("z"), question: "Where are your customers?", options: ["One city", "One country", "Several countries"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I provide answer engine optimization services: the work of making your page the one that Google AI Overviews, AI Mode, ChatGPT, Perplexity and Gemini quote when someone asks a question you can answer. I map the questions, rewrite the pages myself and record which answers quote you before and after."),

        h2("AEO services: getting your wording quoted as the answer"),
        p("A growing share of questions is answered on the results page or in a chat, before anyone clicks. The answer is built from a few sources, and one of them is usually quoted almost word for word. AEO is the work of being that source: the question your buyer asks, stated as a heading on your site, and an answer in the next sentence that an engine can lift without rewriting."),
        p("It is narrower than SEO and more concrete than “AI visibility”. The unit of work is one question. For each one there is a page that owns it, a sentence that answers it, and a record of whether the engines quote that sentence."),

        h2("AEO vs SEO vs GEO: which of the three services your business needs"),
        p("The three labels are often sold as one thing, and they measure different results. SEO gets a page ranked so a person clicks it, and counts positions and clicks. AEO gets your wording used as the answer, and counts the questions where your page is quoted. GEO gets your company named, and named correctly, when an assistant recommends someone, and counts mentions and the facts said about you."),
        li("Your buyers ask how, how much, how long or which: start with AEO on this page."),
        li("Assistants do not name you, or describe you wrongly: start with ", link("generative engine optimization services", "/services/ai-ready-seo-and-geo-optimization"), "."),
        li("You want Google rankings and AI answers handled as one ongoing job: see ", link("AI SEO services", "/services/ai-seo-services"), "."),
        p(
          "A longer comparison with Google’s guidance and one question tested in three engines is in ",
          link("GEO vs SEO", "/blog/geo-vs-seo"),
          ", and the term itself in ",
          link("what is answer engine optimization", "/blog/what-is-answer-engine-optimization"),
          ".",
        ),

        h2("How AI Overviews, ChatGPT and Perplexity choose which answer to quote"),
        p("The engines differ in how many sources they use, and that decides how much one page can do. In September 2026 I sent the same 47 buying questions to ChatGPT, Perplexity and Google AI Mode and counted every citation in 141 answers: Perplexity cited 16.7 sources per answer, AI Mode 3.7 and ChatGPT 1.6. With sixteen sources there is room for a specialist page; with one or two, the quoted page is the one that answered most directly. The method and data are in the ",
          link("study of 141 AI answers", "/blog/ai-assistant-recommendations-study"),
          ".",
        ),
        p("What the quoted pages have in common is simple to describe and slow to build: the question appears on the page in the words people use, the answer comes first and stands on its own, the facts in it are specific and dated, and the page can be read without running scripts. A page that mentions the topic in its fourth paragraph, after an introduction about the company, is rarely the one quoted."),

        h2("Question map for answer engine optimization: Search Console, People also ask and assistant prompts"),
        p("The work starts with the questions, not with the pages. I collect them from four places:"),
        li("Search Console: queries that already bring impressions, especially the long ones written as questions."),
        li("People also ask and related searches in Google for your main services."),
        li("The questions buyers put to ChatGPT, Perplexity and Gemini about your field, asked and recorded."),
        li("Your own inbox and calls: what customers ask before they buy is usually what they typed first."),
        p("Each question gets one owner page. Two pages that answer the same question compete with each other and neither is quoted, so the map also decides which pages merge and which questions get a new page."),

        h2("AEO optimization of a page: the question in the heading, the answer in the next sentence"),
        p("An example from this site, because it is the clearest kind. The Polish SEO audit page had the heading “Ile kosztuje audyt SEO?” — how much does an SEO audit cost — and no price anywhere on it. The price was on the pricing page. The page ranked for the question and could not answer it, so nothing quoted it."),
        p("The fix is unglamorous, and it is most of what AEO is. The question stays as a heading in the words people use. The answer follows in the next sentence, with a number and the date it was true. Details, exceptions and the reasoning come after that. Where structured data is used, it repeats the same facts, so an engine reading the markup and one reading the text find the same answer."),
        p("What this is not: a block of questions added at the bottom of every page. Since 7 May 2026 Google shows FAQ rich results to no site at all, and questions nobody asks, answered in text nobody reads, only make the page longer."),

        h2("Google AI Overviews and AI Mode: what Google says about appearing in them"),
        p(
          "Google’s own ",
          link("guide to optimizing for generative AI features", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"),
          " is short on secrets. To be shown in AI Overviews or AI Mode, a page must be indexed and eligible to appear in Google Search with a snippet. LLMS.txt files and other special markup are not needed, structured data is not required, and there is no special schema. From Google’s side, optimizing for generative AI search is “still SEO”.",
        ),
        p("In practice this means AEO for Google rests on ordinary technical SEO: a page that is not indexed or is blocked from snippets cannot be quoted, however good its answer is. I add structured data only where it repeats facts already written on the page, because it helps other engines read them, not because Google asks for it. ChatGPT and Perplexity read pages through their own crawlers and search partners, so a site that blocks them, or shows its text only after running JavaScript, is invisible there as well."),

        h2("AEO company or AEO consultant: who to hire and how to check them"),
        p("AEO is offered by SEO agencies that added it to their packages, by agencies built around AI visibility tools and by independent consultants. The useful difference is not size but whether the same person maps the questions, changes the pages and measures the result. Most of the work ends in the text and code of your site, and a report that only lists questions leaves that part to you."),
        p("Before hiring anyone, me included, ask them to show the baseline they will record, which engines they will check, how they decide which page owns a question, and what they will report for the questions that did not move. Anyone who guarantees a place in AI Overviews is promising something no one controls."),
        p("I work as one specialist without an agency in between: a web developer and SEO consultant in Warsaw, working with businesses in Europe and worldwide in English, Polish and Russian, under a contract with invoices in euros."),

        h2("Answer engine optimization or another service: how to choose"),
        li("Assistants describe your company incorrectly — old prices, services you dropped: that is ", link("correcting wrong information in AI answers", "/services/fix-ai-misinformation"), ", fixed at the source they read."),
        li("The site cannot be read without JavaScript, or its facts are not stated anywhere: ", link("preparing the website for AI search", "/services/ai-search-readiness"), " comes first."),
        li("You do not yet know what assistants say about you at all: an ", link("AI visibility audit", "/services/ai-visibility-audit"), " is the cheaper first step."),
        p("AEO is the layer above these: which questions you intend to own, and whether your wording is the one quoted."),

        h2("Measuring AEO results: the questions where your page is quoted, before and after"),
        p("Before any change, every question on the map is asked in Google, ChatGPT and Perplexity, and the answers are recorded: whether an AI Overview appears, which sources it uses, whether your page is among them. After the pages are re-crawled the same questions are asked again, and the change is written down per question, including the ones that did not move."),
        p("In classic Google search the effect shows within weeks of a re-crawl. In assistants it is slower and less predictable: answers built from a live search can change within days, answers from training data only when the model is retrained. Monthly monitoring on the same questions shows which case you have."),

        h2("How much AEO services cost"),
        li("AEO audit — question map and a recorded baseline in AI Overviews, ChatGPT and Perplexity: from 250 €."),
        li("AEO optimization of pages — one owner page per question, answers and structured data: from 800 €."),
        li("AEO monitoring on the same questions every month: from 250 € a month."),
        p(
          "The page work is priced after the question map, as a fixed sum, not a range. All my prices are on the ",
          link("pricing", "/pricing"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Answer engine optimization services: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much do AEO services cost?", "An AEO audit with the question map and a recorded baseline costs from 250 €, optimizing the pages from 800 €, and monitoring the same questions from 250 € a month. After the question map I name a fixed price for the page work."],
          ["Is AEO legit, or a new name for SEO?", "It is real work with a narrower goal. SEO aims at a ranking and a click; AEO aims at being the answer quoted for a specific question. Much of the technical base is shared, which is why AEO without working SEO does not hold, but the question map, the answer format and the measurement are separate tasks."],
          ["Is AEO replacing SEO?", "No. Google states that a page must be indexed and eligible for a snippet to appear in AI Overviews and AI Mode, and calls optimizing for generative AI search “still SEO”. AEO is built on top of it and decides which questions your pages answer and how."],
          ["Do I need AEO if I already do SEO?", "If your buyers ask questions before they buy — how much, how long, which option — and your pages do not answer them in the first sentence, yes. If your SEO already covers that, the audit will show it, and then monitoring is enough."],
          ["Can you give an example of answer engine optimization?", "A page with the heading “How much does an SEO audit cost?” and no price on it ranked for the question and was never quoted. With the price and its date in the sentence after the heading, it became a page an engine can quote. Most AEO work looks like that."],
          ["Which answer engines does AEO cover?", "Google AI Overviews and AI Mode, People also ask, ChatGPT, Perplexity and Gemini. Each is checked separately, because they use different numbers of sources and quote differently."],
          ["How long does answer engine optimization take to show results?", "In Google, weeks after the pages are re-crawled. In assistants it depends on whether the answer comes from a live search, which can change within days, or from training data, which changes only when the model is retrained."],
          ["Can you guarantee a place in AI Overviews?", "No, and nobody can. The answer is decided per query and varies between runs. What can be controlled is whether your page answers the question in a form that can be quoted, and whether the result is measured rather than assumed."],
          ["Do you work with companies outside Poland?", "Yes. I work with businesses in Europe and worldwide, in English, Polish and Russian, under a contract with invoices in euros."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order AEO services: what to send me"),
        p(
          "Send your website, the questions your buyers ask before they contact anyone, and the countries and languages you sell in. I will reply with the questions I would check first and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
