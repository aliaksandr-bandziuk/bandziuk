// Landing page fixture: Manufacturing company website development (EN), group
// «manufacturing-company». Rewrite of the existing old-template page
// (benefits → grid → text → steps → FAQ → CTA) on the landing template, same
// address. A separate, older page /manufacturing-website-design covers the
// design side; this one stays on development: specifications, documentation,
// capabilities, certifications, RFQ with drawings, export languages, catalogue.
// Kept from the old page: «Your buyer already knows what they need» (now with
// the keyword); all 6 old FAQ questions (the «Why publish specifications…» one
// reworded); links to B2B SEO, B2B design, catalogue, manufacturing SEO and
// manufacturing design pages.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags): 3D
// scanning company — from no enquiries to weekly enquiries, 750+ landing
// pages, under 1 s, moved from a no-code builder to WordPress with the design
// kept; Cyprus platform — five languages, daily feeds from developers;
// Felgilab — 68 service pages, quote form with photos; renovation and
// investment site — design system, two languages, 96/98/100/100 in
// PageSpeed; anti-spam — −98% spam, no CAPTCHA.
// Owner’s rules: every page covers AI search; design included in the price.
import { p, h2, li, link, k } from "./pt";

export const manufacturingCompanyWebsiteEn = {
  lang: "en",
  group: "manufacturing-company",
  slug: "manufacturing-company-website",
  title: "Manufacturing company website development",
  heading: "Manufacturing Company Website Development",
  excerpt:
    "I build websites for manufacturers: products described by specification, datasheets open to download, a page for every capability, certifications where they qualify you, a quote request with drawing upload that arrives complete, and language versions for the markets you export to.",
  seo: {
    metaTitle: "Manufacturer Website with Specs and RFQ Form | Bandziuk",
    metaDescription:
      "Manufacturing company website: specs, open datasheets, capability pages, certifications, RFQ with drawing upload, export languages, AI search. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["Upload a drawing", "Tolerances and materials", "Datasheets without a form", "ISO 9001 certified"],
  heroVisual: "site",
  heroSite: {
    tone: "steel",
    brand: "Steelbirch Parts",
    domain: "steelbirch.example",
    nav: ["Capabilities", "Products", "Quality"],
    navCta: "RFQ",
    title: "CNC machining and sheet metal parts made to drawing",
    subline: "Prototypes and series in steel, stainless and aluminium. Upload a drawing and get a quote.",
    phoneLine: "Upload a drawing",
    primary: "Get a quote",
    secondary: "Datasheets",
    banner: "Exporting to Germany",
    bannerNote: "German version and a contact in your language",
    rows: ["Aluminium 6082 | ±0.02 mm", "Stainless 304 | laser cut"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Manufacturing company website with capability and product pages, documentation and a quote request, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Manufacturing company website with a product catalogue by specification, RFQ with drawing upload, certifications and export language versions, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a manufacturing company website have?",
      answer: "A manufacturing company website needs products described by specification rather than by adjectives, technical documentation open to download, a page for every capability and process, certifications and standards stated where buyers check them, a quote request with drawing upload and the fields pricing depends on, and versions in the languages of your export markets. A smaller site costs 700–1,400 €, one with a specification catalogue, RFQ workflow and export languages from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "file-text", title: "Products by specification", text: "Material, tolerance, process, standard" },
        { _key: k("o"), iconName: "file-search", title: "Open documentation", text: "Datasheets and drawings without a form in front" },
        { _key: k("o"), iconName: "wrench", title: "A page for every capability", text: "Machining, welding, coating, assembly" },
        { _key: k("o"), iconName: "badge-check", title: "Certifications in place", text: "ISO, CE and industry standards where they qualify you" },
        { _key: k("o"), iconName: "list-checks", title: "Quotes that arrive complete", text: "Drawing upload, material, quantity, timeline" },
        { _key: k("o"), iconName: "languages", title: "Export languages", text: "German, English and your other markets" },
      ],
      prices: [
        { _key: k("r"), label: "Manufacturing company website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Specification catalogue, RFQ, export languages", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: technical services, hundreds of pages and several markets",
      subtitle:
        "These sites deal with what a manufacturer’s site deals with: technical buyers who search by process and parameter, many pages that must stay fast, quote requests with files and several markets. A 3D scanning company went from no enquiries to weekly ones after its site moved from a no-code builder to WordPress with the design kept; it now has more than 750 landing pages, each loading in under a second. A Cyprus platform runs in five languages with data fed daily from developers. A Warsaw workshop has 68 service pages and a quote form that takes photos, a renovation and investment site scores 96, 98, 100 and 100 in PageSpeed in two languages, and form spam on a real estate site dropped by 98% without a CAPTCHA.",
      picks: [
        "architecture-website-rebuild-and-seo-scan",
        "build-and-optimize-a-multilingual-real-estate-platform",
        "felgilab-wordpress-rebuild",
        "renovation-and-investment-website-with-premium-design",
        "anti-spam-protection-for-website-forms",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your manufacturing company website",
      subtitle: "I reply within one business day with a proposed structure for products and capabilities, how quote requests would work and a fixed price.",
      contextLabel: "Company name or current website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you mainly sell?", options: ["Our own product range", "Manufacturing to drawing", "Both", "Components for OEMs"] },
        { _key: k("z"), question: "What matters most?", options: ["More quote requests", "Buyers from abroad", "Products found in Google", "Documentation buyers can download"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p(
          "I build websites for manufacturers: contract manufacturing and machining, metal and plastics processing, makers of machines, components and building products, companies selling their own range and companies making to drawing. I plan the structure, design and develop the site myself, connect the product data and the quote workflow, and hand over an admin panel for products and documents, at a price fixed before work starts. How a manufacturing site looks — photography of the plant, spec tables, RFQ layouts — is covered on the ",
          link("manufacturing website design", "/manufacturing-website-design"),
          " page; this one is about what the site has to do.",
        ),

        h2("Manufacturing company website development: your buyer already knows what they need"),
        p("A technical buyer does not arrive to be persuaded. An engineer or a purchasing manager comes with a requirement — a material, a tolerance, a process, a standard, a quantity — and wants to know in under a minute whether you can meet it. Most manufacturer sites answer a different question: who the company is, when it was founded, what its values are. The specification is three clicks away or in a catalogue PDF from several years ago. The site is built the other way round: what you make and to which parameters first, the company story after."),

        h2("Product pages described by specification: materials, tolerances, processes"),
        p(
          "Each product or product family gets a page with what a buyer compares: dimensions, materials, tolerances, load ratings, finishes, the standards it meets and the applications it is used in. Specifications are HTML tables, not images, so they can be searched, copied and read by search engines and AI. A range with many variants becomes a catalogue with filters by parameter, the approach described on the ",
          link("catalog website with filters", "/catalog-website-with-filters"),
          " page.",
        ),

        h2("Technical documentation and datasheets without a form in front"),
        p("Gating datasheets behind a contact form collects details from a few and loses you inclusion in the comparison everyone else is making. Datasheets, drawings, CAD files, declarations of conformity and installation manuals are open to download from the product page, each with its own address so a buyer can send a link to a colleague. Where something is truly confidential, it sits behind a client login rather than a lead form."),

        h2("Capability pages: machining, welding, coating, assembly"),
        p("A contract manufacturer is chosen by process, not by name. Buyers search for “5-axis CNC machining”, “robotic welding of steel frames”, “powder coating for series parts”. Each capability gets a page with the machines, the working envelope, the materials, the batch sizes, the tolerances you hold and examples of parts. Industries you serve — automotive, food machinery, construction — can have their own pages too, because buyers in each ask different questions about the same process."),

        h2("Certifications and standards where they qualify you"),
        p("ISO 9001, ISO 14001, IATF 16949, EN 1090, CE marking, material certificates: for many buyers these decide whether you are considered at all. They belong on the capability and product pages where they apply, with the scope and validity stated, not on a single “quality” page in the footer. A supplier audit often starts on the website, and a certificate that cannot be found is treated as missing."),

        h2("A quote request with drawing upload that arrives complete"),
        p("A quote request that says “please contact me” starts an email exchange before any price. The request collects what pricing depends on: drawing upload (PDF, STEP, DXF), material, quantity and batch size, tolerances, surface finish, delivery date and destination. Files go to secure storage with the request, which is saved on the server before notifications go out, and spam is stopped without a CAPTCHA. Your sales team receives a request they can price, not a conversation to start."),

        h2("Export language versions for the markets you sell into"),
        p(
          "Technical searches happen in the buyer’s language: a German purchaser searches in German, using German technical terms. Each export market gets a version with its own addresses and hreflang, terminology checked by someone who knows the industry, units and standards as they are used there, and a contact person who speaks the language. A translated home page with Polish product pages behind it does not win that search. The method is on the ",
          link("multilingual website development", "/services/multilingual-website-development"),
          " page, and growing those markets in search is covered on the ",
          link("manufacturing SEO", "/manufacturing-seo"),
          " and ",
          link("B2B SEO", "/b2b-seo"),
          " pages.",
        ),

        h2("Managing products and documentation in the admin panel"),
        p(
          "Adding a product, updating a specification, replacing a datasheet or publishing a new certificate is done in the admin panel without a developer. Product data can also come from an ERP or PIM through an API or an export, so specifications are entered once. That matters in manufacturing, where an outdated datasheet on the site is worse than none. Companies selling mainly to other businesses face many of the same questions, described on the ",
          link("B2B website design", "/b2b-website-design"),
          " page.",
        ),

        h2("A manufacturing company website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "Engineers and buyers now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a CNC machining supplier in Poland for aluminium parts” or “a manufacturer of stainless steel tanks with EN 1090”. The assistant answers from what it can read: capabilities, materials, tolerances, certifications and industries written as text, specifications as HTML tables, with structured data for the company and its products. A catalogue in a PDF gives it little to quote. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a manufacturing company website costs"),
        li("A manufacturing company website with capability and product pages, documentation and a quote request: 700–1,400 €."),
        li("A manufacturing company website with a catalogue by specification, RFQ with drawing upload, certifications, ERP or PIM data and export language versions: from 2,000 €."),
        p(
          "Design is part of the price in both cases. The main variables are the size of the product range, whether documentation and quote workflows are involved and how many languages you export to. After launch you pay the hosting provider and the domain registrar, with no monthly fee to me. The steps of a build are on the ",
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
      title: "Manufacturing company website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website for a manufacturing company cost?", "700–1,400 € for a site with capability and product pages, documentation and a quote request; from 2,000 € with a catalogue by specification, RFQ with drawing upload, certifications and export languages. Design is included. Describe your products and markets and I will give a fixed quote."],
          ["Should technical documentation be behind a form?", "Usually not. Gating datasheets collects contact details from a few and loses you inclusion in the comparison everyone else is making. Where something is truly confidential, a client login works better than a lead form."],
          ["Should a manufacturer publish specifications rather than describe the company?", "Yes, because that is what buyers search. A technical buyer looks for a material, a tolerance, a process or a standard, not for a company description, and the specification is what qualifies you."],
          ["Can quote requests include drawings?", "Yes. File upload is part of the quote workflow: PDF, STEP or DXF drawings arrive with material, quantity, tolerance and timeline, so the request can be priced without a round of questions."],
          ["How many languages does a manufacturing website need?", "As many as the markets you sell into, since technical searches happen in the buyer’s language. Each version needs its own addresses and hreflang and terminology checked for the industry, not only a translation."],
          ["Can we manage products and documents ourselves?", "Yes. Products, specifications, datasheets and certificates are edited in the admin panel without a developer, or come from your ERP or PIM, so an outdated document never stays online."],
          ["Can the site show certifications for each process?", "Yes. Certificates sit on the capability and product pages they apply to, with scope and validity, and are also collected on a quality page for supplier audits."],
          ["Will buyers find a manufacturer through ChatGPT?", "Increasingly, when there is something to quote: capabilities, materials, tolerances and certifications written as text. ChatGPT, Perplexity and Gemini repeat what they can read on your pages, not what sits in a PDF catalogue."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a manufacturing company website: what to send me"),
        p(
          "Send a link to your current site, what you make or which processes you offer, the parameters buyers ask about, your certifications, how quote requests reach you now and which export markets and languages matter. I will reply with a proposed structure for products and capabilities, the quote request fields and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
