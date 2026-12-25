// Landing page fixture: Architecture studio website development (EN), group
// «architecture-studio». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Development page (speed, project pages, structure, process, credentials);
// the look lives on /architecture-website-design, search on /seo-for-architects
// — each linked once.
// Kept from the old page: heavy portfolios, projects in galleries instead of
// pages, segmentation by project type, process explained in stages,
// languages, credentials and structured data; all 6 old FAQ questions.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags): 3D
// scanning and BIM company — custom WordPress theme, portfolio with project
// pages and filters, under one second; renovation company — premium site
// around interior photos, 96/98/100/100; Felgilab — gallery of 118 finished
// jobs filtered by car brand and colour; Cyprus real estate platform — five
// languages, no positions or leads; consultant site — 153 pages, 100 in all
// four PageSpeed categories.
// Owner’s rules: every page covers AI search; design included in the price;
// never say there are no clients from the visitor’s industry.
import { p, h2, li, link, k } from "./pt";

export const architectureStudioWebsiteEn = {
  lang: "en",
  group: "architecture-studio",
  slug: "architecture-studio-website",
  title: "Architecture studio website development",
  heading: "Architecture Studio Website Development",
  excerpt:
    "I build websites for architecture studios: portfolios that stay fast at full image quality, a page for every project with the brief and the decisions, separate paths for houses, interiors and commercial work, the process explained stage by stage, and credentials that search engines and AI assistants can read.",
  seo: {
    metaTitle: "Architecture Firm Website with a Fast Portfolio | Bandziuk",
    metaDescription:
      "Architecture studio website: fast full-quality portfolio, a page per project, project types, process in stages, credentials, Google and AI. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Projects by type", "A page per project", "Process in stages", "Start a project"],
  heroVisual: "site",
  heroSite: {
    tone: "sand",
    brand: "Halden Studio",
    domain: "haldenstudio.example",
    nav: ["Projects", "Studio", "Process"],
    navCta: "Start a project",
    title: "Architecture and interiors for homes and workplaces",
    subline: "From the first sketch to the building permit and site supervision.",
    phoneLine: "Taking new projects",
    primary: "See projects",
    secondary: "Start a project",
    banner: "How a project runs",
    bannerNote: "From brief to completion, stage by stage",
    rows: ["Family house | completed", "Loft interior | in design"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Architecture studio website with a project portfolio, studio, process and contact pages, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Architecture studio website with a page for every project, filters by project type, several languages and structured data, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should an architecture studio website have?",
      answer: "An architecture studio website needs a portfolio that stays fast at full image quality, a page for every project with the brief, constraints and decisions, separate paths for houses, interiors and commercial work, the process explained stage by stage, language versions where clients are international, and credentials with structured data for search and AI assistants. A smaller site costs 700–1,400 €, one with project pages, filters, languages and structured data from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "image", title: "A portfolio that stays fast", text: "Full-quality images, modern formats, sizes per screen" },
        { _key: k("o"), iconName: "layers", title: "Every project as its own page", text: "Brief, constraints, decisions, materials, outcome" },
        { _key: k("o"), iconName: "grid", title: "Projects by type", text: "Houses, interiors, commercial and public work" },
        { _key: k("o"), iconName: "list-checks", title: "Your process in stages", text: "What happens, what the client gives and gets, how long" },
        { _key: k("o"), iconName: "award", title: "Credentials and structured data", text: "Qualifications, memberships, awards, publications" },
        { _key: k("o"), iconName: "sparkles", title: "Readable by AI assistants", text: "Projects and services described in text, not only images" },
      ],
      prices: [
        { _key: k("r"), label: "Architecture studio website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Project pages, filters, languages, structured data", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: sites where the work itself has to sell",
      subtitle:
        "On these sites the visitor judges from the screen, and the structure decides whether the work is found. A 3D scanning and BIM company has a custom WordPress theme with a portfolio of project pages and filters, hundreds of pages by building type and city, and pages that load in under a second. A renovation company’s premium site is built around large interior photos and still scores 96/98/100/100. A Warsaw workshop’s gallery of 118 finished jobs filters by brand and colour. A Cyprus real estate platform runs in five languages, and a consultant’s 153-page site scores 100 in all four PageSpeed categories.",
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "renovation-and-investment-website-with-premium-design",
        "felgilab-wordpress-rebuild",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "consultant-website-design-retail-analytics",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your architecture studio website",
      subtitle: "Tell me about your studio and the work you want more of. I reply within one business day with a proposed structure for the portfolio and a fixed price.",
      contextLabel: "Studio name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What kind of work do you want more of?", options: ["Private houses", "Interiors", "Commercial and offices", "Public and competition projects"] },
        { _key: k("z"), question: "What do you have now?", options: ["No website yet", "A portfolio on a builder", "An older WordPress site", "A site that is too slow"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build websites for architecture studios and practices: I plan the structure, design and develop the site myself, and hand over an admin panel where your team publishes new projects without a developer, at a price fixed before work starts. Architecture websites have an awkward paradox: the work is visual, so the instinct is to show it at full quality, and that instinct, followed without technical discipline, produces a site where the work is never seen."),

        h2("A fast architecture portfolio at full image quality"),
        p("Full-resolution renders and photographs are the fastest way to lose a visitor on a phone over mobile data. The answer is not smaller images but engineering:"),
        li("modern formats such as AVIF and WebP, generated automatically from the files you upload"),
        li("a size for every screen, so a phone never downloads a desktop render"),
        li("the first image on screen loads first; the rest follow as the visitor scrolls"),
        li("no heavy slider or animation library in the way of the work"),
        p("The images a visitor sees are as sharp as you exported them, and the portfolio appears before they decide to leave."),

        h2("Project pages on an architecture website: one page per building"),
        p("Most studio sites treat projects as gallery items: a thumbnail, a lightbox, perhaps a caption. Search engines find nothing there to read, so the studio’s strongest asset contributes nothing to being found. Each project gets its own page:"),
        li("the brief and the client’s situation, the site and its constraints"),
        li("the decisions and why they were made, materials, area and budget range if you share it"),
        li("drawings, renders and photos of the finished building, with the stage of the project"),
        li("location, year, team and partners, and links to similar projects"),
        p("A project page like this is both findable and more persuasive: serious clients want to know how you think, not only what the result looks like."),

        h2("Segmenting an architecture portfolio by project type"),
        p("A family commissioning a house, a developer planning flats and a company fitting out an office are three clients searching three different ways. The portfolio separates houses, interiors, commercial and public work, with filters by type, location and year, so each visitor lands on work relevant to their own brief. If you do both architecture and interiors, they get separate paths: different searches, different budgets."),

        h2("The design process explained in stages"),
        p("Clients who have never commissioned design do not know the stages, what each one produces, how long it takes or what drives the cost, and that uncertainty quietly ends many enquiries. The site explains your process plainly: the first meeting and brief, concept, design development, the permit application, technical documentation, tender and site supervision — what happens at each stage, what the client provides and receives, how long it usually takes and how fees are structured."),

        h2("Credentials, awards and structured data for an architecture studio"),
        p("Qualifications, chamber or institute memberships, awards, competitions and publications go on a page of their own and next to the projects they belong to. Structured data names the studio as an architectural practice with its address, area served, services and people, so search engines and AI assistants understand what kind of studio this is and what it does."),

        h2("An architecture studio website in several languages"),
        p(
          "Studios that take commissions abroad or serve foreign clients locally need language versions that each work in their own market: own addresses, hreflang and project texts written for each audience. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page.",
        ),

        h2("An architecture studio website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "Clients now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “an architect who designs passive houses near me” or “a studio that does loft conversions in an old tenement”. The assistant answers from what it can read, and it cannot read a render. So each project and service is described in text — building type, location, approach, materials, stage — with structured data that names them. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Getting found by building type and location is covered on the ",
          link("SEO for architects", "/seo-for-architects"),
          " page, and staying in AI answers on the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("Architecture website templates or a custom studio website"),
        p(
          "Portfolio templates and builders put a studio online quickly and look good with three projects. Their limits show with dozens of projects, real project pages, filters, a fast gallery at full quality, languages and structured data. A custom site is built on WordPress or Next.js around your portfolio, and your team adds projects from the admin panel. How the portfolio and project pages look — the grid, typography, the first screen — is covered on the ",
          link("architecture website design", "/architecture-website-design"),
          " page.",
        ),

        h2("How much an architecture studio website costs"),
        li("An architecture studio website with a project portfolio, studio, process and contact pages: 700–1,400 €."),
        li("A studio website with a page for every project, filters by type, several languages and structured data: from 2,000 €."),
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
      title: "Architecture studio website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for an architecture studio cost?", "700–1,400 € for a site with a project portfolio, studio, process and contact pages; from 2,000 € with a page for every project, filters by type, languages and structured data. Design is included. Describe your studio and the work you want more of, and I will give a fixed quote."],
          ["Can we keep full-quality images without a slow site?", "Yes, that is the point of doing it properly. Modern formats, a size for every screen and loading that starts with what is visible keep the portfolio sharp and fast. The images a visitor sees are as good as you exported them."],
          ["Does each project need its own page?", "Because a gallery contains nothing a search engine can read, so your strongest work does nothing for being found. A project page with the brief, constraints and decisions is findable and more persuasive: serious clients want to see how you think."],
          ["Can we add new projects ourselves?", "Yes. Publishing a project — images, description, type, location, year — is done in the admin panel without a developer, and the site generates the image sizes itself."],
          ["Do you build multilingual sites for studios working abroad?", "Yes, with each language on its own addresses and hreflang, so every version works in its own market instead of competing with the others."],
          ["Should we separate architecture from interior design?", "Usually yes, if you do both. They are different searches by different clients with different budgets; separate paths let each type of enquiry find relevant work."],
          ["Can the site show our design process and fees?", "Yes, and it is worth it. A page that explains each stage, what the client gives and receives, typical timing and how fees are structured removes the uncertainty that ends many first enquiries."],
          ["Will clients find our studio through ChatGPT?", "Increasingly, when there is something to quote: projects, building types, locations and approach written as text. ChatGPT, Perplexity and Gemini cannot read renders, so a portfolio of images alone stays invisible to them."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order an architecture studio website: what to send me"),
        p(
          "Send a link to your current site or portfolio, the kinds of projects you take and want more of, how many projects you want to show, the languages your clients speak and any awards or publications. I will reply with a proposed structure and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
