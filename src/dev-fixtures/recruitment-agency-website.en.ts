// Landing page fixture: Recruitment agency website development (EN), group
// «recruitment-agency». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Kept from the old page (keyword H2s): «Recruitment agency website design:
// what the site includes», «Web design for recruitment agencies: two
// audiences…»; job pages with JobPosting data, employers vs candidates,
// filters, discreet applications, specialisation pages, candidate languages;
// all 6 old FAQ questions; links to /seo-for-recruitment-agencies and
// /catalog-website-with-filters.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags): Cyprus
// real estate platform — five languages, daily feeds from developers (no
// positions or leads); education agency — one country to ten, team edits it;
// Felgilab — four languages including Ukrainian, gallery filtered by brand and
// colour; anti-spam case — server-side filtering, no CAPTCHA; tyre storage —
// form saves every request, GDPR consent.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const recruitmentAgencyWebsiteEn = {
  lang: "en",
  group: "recruitment-agency",
  slug: "recruitment-agency-website",
  title: "Recruitment agency website development",
  heading: "Recruitment Agency Website Development",
  excerpt:
    "I build websites for recruitment agencies: job pages with the structured data job search needs, separate paths for employers and candidates, vacancies filtered the way people search, applications handled discreetly, a page for every sector you recruit in, and candidate languages set up properly.",
  seo: {
    metaTitle: "Recruitment Agency Website with Job Listings | Bandziuk",
    metaDescription:
      "Recruitment agency website: job pages with JobPosting data, employer and candidate paths, filters, discreet applications, sectors, languages. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["New jobs this week", "Apply in two minutes", "For employers", "Jobs by city"],
  heroVisual: "site",
  heroSite: {
    tone: "navy",
    brand: "Northbridge Talent",
    domain: "northbridgetalent.example",
    nav: ["Jobs", "Employers", "About"],
    navCta: "Hire with us",
    title: "Recruitment for logistics and warehouse roles",
    subline: "Vacancies updated daily. Apply in two minutes; your current employer never sees it.",
    phoneLine: "New jobs this week",
    primary: "Browse jobs",
    secondary: "Hire staff",
    banner: "For employers",
    bannerNote: "How we find and screen candidates",
    rows: ["Forklift driver | full-time", "Warehouse team lead | shifts"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Recruitment agency website with employer and candidate pages, vacancies and an application form, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Recruitment agency website with job pages and JobPosting data, filters, sector pages, several languages and integrations, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a recruitment agency website have?",
      answer: "A recruitment agency website needs a page for every vacancy with JobPosting structured data, separate paths for employers and candidates, filters by sector, location, contract and language, a short and discreet application, a page for each specialisation, and language versions for the candidates you recruit. A smaller site costs 700–1,400 €, one with job pages, filters, sector pages, languages and integrations from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "file-search", title: "Job pages built to be found", text: "JobPosting data that job search results can read" },
        { _key: k("o"), iconName: "users", title: "Employers and candidates apart", text: "Two paths, two tones, two sets of calls to action" },
        { _key: k("o"), iconName: "list-checks", title: "Filters the way people search", text: "Sector, city, contract, seniority, language" },
        { _key: k("o"), iconName: "file-lock", title: "Discreet applications", text: "Who sees the CV, how long it is kept, in plain words" },
        { _key: k("o"), iconName: "layers", title: "A page for every specialisation", text: "Employers search by sector, not for agencies in general" },
        { _key: k("o"), iconName: "languages", title: "Candidate languages", text: "The languages your candidates read, set up correctly" },
      ],
      prices: [
        { _key: k("r"), label: "Recruitment agency website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Job pages, filters, sectors, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: sites with listings, filters and two audiences",
      subtitle:
        "These sites deal with what a recruitment site deals with: listings that change daily, filters people actually use, several languages and forms that must not lose anything. A Cyprus real estate platform runs in five languages with listings fed daily from developers. An education agency speaks to students and partners from ten countries, and its team publishes on its own. A Warsaw workshop’s site has four languages, Ukrainian included, and a gallery filtered by brand and colour. A real estate site stopped form spam without a CAPTCHA, and a tyre-storage page saves every request before notifications go out.",
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "full-multilingual-website-development-and-seo-for-student-services",
        "felgilab-wordpress-rebuild",
        "anti-spam-protection-for-website-forms",
        "tyre-storage-landing-page-with-editable-seo",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your recruitment agency website",
      subtitle: "I reply within one business day with a proposed structure for both audiences, how vacancies would be published and a fixed price.",
      contextLabel: "Agency name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Where do vacancies live now?", options: ["In our ATS", "In spreadsheets and email", "On job boards only", "On our current site"] },
        { _key: k("z"), question: "What matters most?", options: ["More applications from candidates", "More briefs from employers", "Vacancies in job search results", "Candidates in several languages"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for recruitment and staffing agencies: I plan the structure, design and develop the site myself, connect your vacancies, and hand over an admin panel where your consultants publish and close jobs without a developer, at a price fixed before work starts."),

        h2("Web design for recruitment agencies: two audiences that want opposite things"),
        p("A recruitment agency’s website has a problem few other businesses face: it has to persuade two groups whose interests point in different directions, on the same domain, at the same time. An employer wants evidence of rigour — how candidates are found, how they are screened, what happens if a placement does not work out. A candidate wants speed and discretion — the right jobs, a short application and no risk that the current employer finds out. Most agency sites serve one side: a corporate brochure with vacancies three clicks down, or a job board with nothing that would persuade a company to brief you."),

        h2("Recruitment agency website design: what the site includes"),
        p("Separating the audiences is structural, not cosmetic. The employer path answers the questions that decide a briefing: sourcing method, screening depth, timelines, fees, guarantees and the sectors you know. The candidate path is built for browsing and applying: search, filters, job pages, a short form, job alerts. Each has its own navigation, tone and calls to action, and the home page sends each visitor down the right one in one click."),

        h2("Job pages with JobPosting structured data for job search"),
        p("A large share of candidates start in job search results rather than on agency sites. Listings published as ordinary text do not appear there. Each vacancy gets its own page with correct JobPosting structured data — title, location or remote, contract type, salary range if you publish it, the date posted and the closing date — so it is legible to job search. When a role is filled, the page closes properly instead of staying up and costing you candidate trust. Vacancies can come from your ATS through its API or be entered in the admin panel."),

        h2("Vacancy filters on a recruitment website"),
        p(
          "Candidates filter by sector, city, contract, seniority, shift pattern and language requirement. The filters are built so that meaningful combinations — “warehouse jobs in Poznań”, “remote finance roles” — also work as pages with their own addresses, which is what search engines and candidates find. The approach to filterable catalogues is described on the ",
          link("catalog website with filters", "/catalog-website-with-filters"),
          " page.",
        ),

        h2("Discreet applications and candidate data"),
        p("The strongest candidates are almost always employed, and applying carries risk for them. The site states plainly who sees an application, where the data is stored, how long it is kept and that a current employer will never be contacted without consent. The application itself is short enough to finish on a phone during a lunch break: name, contact, a CV upload or a LinkedIn link, consent in plain language. Every application is saved on the server before notifications go out, and spam is stopped without a CAPTCHA."),

        h2("Specialisation pages for employers"),
        p(
          "Employers do not search for recruitment agencies in general; they search for agencies that recruit in their sector — IT, logistics, healthcare, construction, finance. An agency covering several sectors from one page competes for none of those searches. Each specialisation gets its own page with the roles you fill, the markets you cover, how you source for that sector and examples of placements. Getting found by employers and candidates in Google is covered on the ",
          link("SEO for recruitment agencies", "/seo-for-recruitment-agencies"),
          " page.",
        ),

        h2("A recruitment website in the languages your candidates read"),
        p(
          "In recruitment the languages your candidates read may differ entirely from the language your clients use. An agency in Poland placing workers from Ukraine needs Ukrainian and often Russian job pages next to the Polish employer pages; an agency placing engineers abroad needs English. Each version gets its own addresses and hreflang and is written for its own audience, not translated word for word. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("A recruitment agency website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "Employers now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a recruitment agency for warehouse staff in Poland” and candidates for “logistics jobs in Wrocław with accommodation”. The assistant answers from what it can read. So sectors, locations, the way you screen, fees and vacancies go into the HTML as text, with structured data for the agency and every job. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a recruitment agency website costs"),
        li("A recruitment agency website with employer and candidate pages, vacancies and an application form: 700–1,400 €."),
        li("A recruitment agency website with job pages and JobPosting data, filters, sector pages, several languages and an ATS integration: from 2,000 €."),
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
      title: "Recruitment agency website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a recruitment agency cost?", "700–1,400 € for a site with employer and candidate pages, vacancies and an application form; from 2,000 € with job pages and JobPosting data, filters, sector pages, languages and integrations. Design is included. Describe your agency and I will give a fixed quote."],
          ["How does structured data help job listings?", "It makes each vacancy legible to job search results, where many candidates start. Without it, listings exist only inside your site. It is a technical requirement rather than a ranking promise."],
          ["Should employers and candidates have separate sections?", "Yes, and the separation should be real. Employers want evidence of rigour, candidates want speed and discretion; a single page trying both persuades neither and usually ends up serving whoever wrote it."],
          ["Can we publish and manage vacancies ourselves?", "Yes. Publishing, editing, closing and archiving vacancies happens in the admin panel without a developer, or vacancies come in automatically from your ATS. A listing left up after a role is filled costs you candidate trust."],
          ["How do we handle candidate confidentiality?", "By stating plainly what happens to an application: who sees it, where the data is stored, how long it is kept and that a current employer is never contacted without consent. Most strong candidates are employed, and silence on this stops them applying."],
          ["Do we need language versions?", "Often yes, and for a specific reason: your candidates may read a different language from your clients. The versions then serve different audiences, so each is written for its readers, with its own addresses and hreflang."],
          ["Can the site connect to our ATS?", "In most cases yes, through the ATS API or an XML feed, so vacancies are entered once and appear on the site with their structured data."],
          ["Will employers find our agency through ChatGPT?", "Increasingly, when there is something to quote: the sectors you recruit in, locations, how you screen and your fees, written as text. ChatGPT, Perplexity and Gemini repeat what they can read on your pages."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a recruitment agency website: what to send me"),
        p(
          "Send a link to your current site, the sectors you recruit in, where your candidates come from and which languages they read, where vacancies live now (ATS, spreadsheets, job boards) and how applications reach you. I will reply with a proposed structure for both audiences and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
