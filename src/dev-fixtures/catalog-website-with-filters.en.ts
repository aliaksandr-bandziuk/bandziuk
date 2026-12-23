// Landing page fixture: Catalogue website with filters (EN), group
// «catalog-website». Rewrite of the existing old-template page (benefits →
// grid → text → steps → FAQ → CTA) on the landing template, same address.
// Kept from the old page: «The two halves of a working catalogue» (now with
// the keyword), instant filters, indexable pages for real demand, sync with
// CRM/ERP, speed at scale, admin panel, product/offer structured data; all 6
// old FAQ questions (the «Why do we need separate pages…» one reworded);
// links to the real estate article, manufacturing, property developer and
// SEO pages.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags): Cyprus
// real estate platform — five languages, listings fed daily from developers
// (no positions or leads); Felgilab — gallery of 118 works filtered by brand
// and colour, 68 service pages; 3D scanning site — 750+ landing pages, under
// 1 s; personal site — 1,000+ pages in 3 languages; residency guide — 12
// countries, 450+ sources.
// Owner’s rules: every page covers AI search; design included in the price.
import { p, h2, li, link, k } from "./pt";

export const catalogWebsiteWithFiltersEn = {
  lang: "en",
  group: "catalog-website",
  slug: "catalog-website-with-filters",
  title: "Catalogue website development",
  heading: "Catalogue Website Development with Filters",
  excerpt:
    "I build catalogue websites that are searched and found: filters that respond instantly, indexable pages for the combinations people actually search, automatic sync with your CRM, ERP or spreadsheet, speed that holds at thousands of items and an admin panel your team can run.",
  seo: {
    metaTitle: "Catalogue Website with Filters and CRM Sync | Bandziuk",
    metaDescription:
      "Catalogue website: instant filters, indexable filter pages, CRM/ERP sync, product data, speed at thousands of items, AI search. From 700 €, design included.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Filter by weight and reach", "Price per day on every item", "Available today", "Delivery to site"],
  heroVisual: "site",
  heroSite: {
    tone: "green",
    brand: "Hakon Rental",
    domain: "hakonrental.example",
    nav: ["Catalogue", "Delivery", "Contact"],
    navCta: "Enquire",
    title: "Construction equipment hire in Poznań",
    subline: "Every machine with its specs, daily price and availability. Filter by weight, reach and fuel.",
    phoneLine: "Excavators up to 3 t",
    primary: "Catalogue",
    secondary: "Call",
    banner: "Delivery to site",
    bannerNote: "Machines delivered and collected",
    rows: ["Mini excavator 1.8 t | available", "Scissor lift 8 m | from Monday"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Catalogue website with filters, item pages and an admin panel, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Catalogue website with CRM or ERP sync, indexable filter pages, structured data and several languages, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which features should a catalogue website with filters have?",
      answer: "A catalogue website needs filters that respond without reloading the page, separate indexable pages for the parameter combinations people search for, automatic sync with the system where your data lives, speed that does not drop as the catalogue grows, structured data for items and offers, and an admin panel your team can run. A smaller catalogue costs 700–1,400 €, one with CRM or ERP sync, filter pages and languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "list-checks", title: "Filters that respond instantly", text: "No page reload on every change of a parameter" },
        { _key: k("o"), iconName: "file-search", title: "Pages for real searches", text: "Combinations people search get their own address" },
        { _key: k("o"), iconName: "refresh-cw", title: "Sync with your data", text: "CRM, ERP, feed or spreadsheet — entered once" },
        { _key: k("o"), iconName: "gauge", title: "Speed at thousands of items", text: "Images, pagination and indexing planned from day one" },
        { _key: k("o"), iconName: "code", title: "Item and offer data", text: "Structured data search engines and AI can read" },
        { _key: k("o"), iconName: "settings", title: "An admin panel you can run", text: "Items, categories and parameters without a developer" },
      ],
      prices: [
        { _key: k("r"), label: "Catalogue website with filters", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "CRM or ERP sync, filter pages, languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: catalogues, filters and hundreds of pages",
      subtitle:
        "These sites deal with what a catalogue deals with: many items described by parameters, filters people use, data that changes and pages that must load fast however many there are. A Cyprus real estate platform runs in five languages with listings fed daily from developers. A Warsaw workshop’s gallery of 118 works is filtered by car brand and colour, next to 68 service pages. A 3D scanning company has more than 750 landing pages, each loading in under a second. My own site has over a thousand pages in three languages, and a residency guide compares twelve countries with more than 450 sources.",
      picks: [
        "build-and-optimize-a-multilingual-real-estate-platform",
        "felgilab-wordpress-rebuild",
        "architecture-website-rebuild-and-seo-scan",
        "develop-and-optimize-a-personal-website-with-seo",
        "residency-by-investment-guide-with-sourced-figures",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your catalogue website",
      subtitle: "I reply within one business day with the parameters I would filter by, which pages would be indexed, how the sync would work and a fixed price.",
      contextLabel: "Company name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Where does the catalogue data live now?", options: ["In a CRM or ERP", "In spreadsheets", "On the current site only", "Nowhere yet"] },
        { _key: k("z"), question: "What matters most?", options: ["Visitors finding items faster", "Catalogue pages in Google", "No more manual updates", "A faster site"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I build catalogue websites for companies whose items are described by parameters and chosen by comparison: property, equipment for hire, B2B product ranges, vehicles, materials. I plan the structure, design and develop the site myself, connect it to the system where your data lives and hand over an admin panel, at a price fixed before work starts."),

        h2("Catalogue website development: the two halves of a working catalogue"),
        p("A catalogue has two jobs that pull in different directions. For a visitor already on the site it is a tool: narrow hundreds of items down to the five worth looking at, quickly and without reloading the page. For someone who has not found you yet it is a set of pages a search engine can show: “2-bedroom apartments in Limassol with a sea view”, “mini excavator hire in Poznań”. Most catalogue sites do one half. Instant filters built as one dynamic page are invisible to search; a set of static category pages is findable but clumsy to use. A working catalogue does both, and that is decided in the structure, before any design."),

        h2("Instant filters on a catalogue website"),
        p("Filters respond to every change without reloading the page and without losing the scroll position: price, size, location, power, availability, whatever your items are compared by. Counts next to each option show how many items remain, so nobody filters down to an empty list. On a phone the filters open in a panel that keeps the results in view. The parameters themselves come from how your clients compare, which is why the work starts with mapping them, not with a template."),

        h2("Indexable filter pages for the searches people actually make"),
        p(
          "Dynamic filter results are generally not indexed, so a catalogue that exists only behind filters does not appear in search at all. The combinations with real demand — a type in a city, a category in a price range, a feature people ask for by name — get their own pages with their own addresses, headings and descriptions. The rest stay as filters, so the site does not produce thousands of thin pages. How those pages are chosen and grown is the subject of the ",
          link("SEO optimization and strategy", "/services/seo-optimization-and-strategy"),
          " page.",
        ),

        h2("Catalogue sync with your CRM, ERP or spreadsheet"),
        p("Listings go stale when someone has to keep two copies up to date. The catalogue reads from the system where your data already lives — a CRM, an ERP, a supplier feed, an XML or CSV export, even a shared spreadsheet — through an API or a scheduled import. Prices, availability and new items appear on the site without anyone retyping them, and sold or withdrawn items leave it on their own. On the Cyprus real estate platform in the portfolio, listings come in daily from developers this way."),

        h2("Catalogue speed at thousands of items"),
        p("A catalogue that is fast with fifty items and slow with five thousand was built for fifty. Pagination, image sizes, lazy loading, caching and how filter queries hit the database are planned for the size you expect in two years, not the size you have today. Each image is served in a modern format at the size the screen needs. The result is checked on a mid-range phone on a mobile connection, because that is where most catalogue visitors browse."),

        h2("Product and offer structured data in the catalogue"),
        p("Every item page carries structured data for what it is — a product, an offer, a property, a vehicle — with price, availability and the key parameters. That is what lets search engines show price and availability in results and lets AI assistants read the catalogue as data rather than guess from layout. Category and filter pages get breadcrumb data, so the structure of the catalogue is visible from outside."),

        h2("An admin panel for the catalogue your team can run"),
        p("Adding an item, changing a price, creating a category or adding a new parameter to filter by is done in the admin panel without a developer. Bulk changes — a price list for a whole category, a new season’s range — are handled by import rather than by editing items one by one. Where the catalogue syncs from another system, items update from there, and the panel is for what the source does not hold: photos, descriptions, featured items."),

        h2("Catalogue websites beyond real estate: equipment, B2B ranges, vehicles"),
        p(
          "The structure is the same wherever items are described by parameters and chosen by comparison: equipment hire, B2B product ranges with specifications, used vehicles, building materials, property. What changes is the parameters and the language buyers use. For property the planning starts with ",
          link("what a real estate agency website needs", "/blog/what-a-real-estate-agency-website-needs"),
          " and the ",
          link("property developer website", "/property-developer-website"),
          " page; for products described by specification, the ",
          link("manufacturing company website", "/manufacturing-company-website"),
          " page.",
        ),

        h2("A catalogue website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "People now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews to “find a 3-tonne excavator to hire near Poznań” or “compare two-bedroom new builds in Limassol under 400,000 €”. The assistant answers from what it can read, and a catalogue rendered only by JavaScript behind filters gives it nothing. So item pages and filter pages are delivered as HTML text with structured data, and prices, parameters and locations are written out rather than shown as images. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a catalogue website costs"),
        li("A catalogue website with filters, item pages and an admin panel, items entered by hand or imported from a file: 700–1,400 €."),
        li("A catalogue website with CRM, ERP or feed sync, indexable filter pages, structured data and several languages: from 2,000 €."),
        p(
          "Design is part of the price in both cases. The main variables are the number of parameters, how the sync works and how many filter pages are worth indexing. After launch you pay the hosting provider and the domain registrar, with no monthly fee to me. The steps of a build are on the ",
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
      title: "Catalogue website with filters: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a catalogue website cost?", "700–1,400 € for a catalogue with filters, item pages and an admin panel; from 2,000 € with CRM or ERP sync, indexable filter pages, structured data and languages. Design is included. Describe your items and where the data lives, and I will give a fixed quote."],
          ["Can the catalogue connect to our existing CRM or ERP?", "In most cases yes — through an API, a scheduled feed or an export file, depending on what your system supports. The goal is that nobody maintains the same data in two places."],
          ["Do we need separate pages if we already have filters?", "Yes, for the combinations people search for. Dynamic filter results generally are not indexed: filters serve the visitor already on your site, dedicated pages bring in visitors who have not found you yet."],
          ["How large a catalogue can this handle?", "Size is not the limiting factor if the architecture accounts for it from the start. Indexing, pagination, image handling and how filter queries are run decide whether a catalogue stays fast at thousands of items."],
          ["Will we be able to add items ourselves?", "Yes. You get an admin panel for adding items and categories and adjusting parameters. Where the catalogue syncs from another system, items update from there automatically."],
          ["Does a catalogue with filters work for industries other than real estate?", "Yes. The structure is the same wherever items are described by parameters and chosen by comparison: equipment hire, B2B product ranges, vehicles, materials."],
          ["Can the catalogue have several language versions?", "Yes. Each language gets its own addresses, filter pages and hreflang, and parameter names are translated once and reused across all items."],
          ["Will AI assistants show items from our catalogue?", "They can when the catalogue is readable: item pages as HTML text with prices and parameters, plus structured data. ChatGPT, Perplexity and Gemini cannot read what only appears after a filter is clicked."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a catalogue website: what to send me"),
        p(
          "Send a link to your current site, what your items are and roughly how many, the parameters your clients compare them by, where the data lives now (CRM, ERP, spreadsheets) and how often it changes. I will reply with a proposed filter and page structure and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
