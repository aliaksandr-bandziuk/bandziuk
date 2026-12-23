// Landing page fixture: Photographer website development (EN), group
// «photographer». Rewrite of the existing old-template page (benefits → grid
// → portfolio → text → steps → FAQ → CTA) on the landing template, same
// address.
// Kept from the old page: «Wedding photographer website or portrait
// portfolio: style is judged in seconds, and genres don't mix», portfolios by
// genre, fast galleries, package pricing, date enquiries, deposits, private
// client galleries, genre and location pages; all 6 old FAQ questions; links
// to artist, author, band, builder-vs-custom and photographer SEO pages.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md and card tags): DJ
// site — loads in under a second, booking form; personal site — 1,000+ pages
// in three languages, cited by Bing Copilot; consultant site — 153 pages,
// 100/100/100/100; Felgilab — gallery of 118 works filtered by brand and
// colour; Landi Room — Stripe and BLIK, unique access link, 100+ sales.
// Owner’s rules: every page covers AI search; design included in the price.
import { p, h2, li, link, k } from "./pt";

export const photographerWebsiteEn = {
  lang: "en",
  group: "photographer",
  slug: "photographer-website",
  title: "Photographer website development",
  heading: "Photographer Website Development",
  excerpt:
    "I build websites for photographers: portfolios separated by genre, galleries that load fast without lowering image quality, packages with prices, date enquiries, deposits paid online and private galleries for delivering finished work to clients.",
  seo: {
    metaTitle: "Photographer Website with Galleries and Booking | Bandziuk",
    metaDescription:
      "Photographer website: portfolios by genre, fast galleries, packages and prices, date enquiries, deposits, private client galleries, AI search. From 700 €.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Design + build, one price", "From 700 €", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["2027 dates open", "Packages with prices", "Check your date", "Private client galleries"],
  heroVisual: "site",
  heroSite: {
    tone: "rose",
    brand: "Ola Wren Photo",
    domain: "olawren.example",
    nav: ["Weddings", "Portraits", "Prices"],
    navCta: "Contact",
    title: "Wedding and portrait photographer in Gdańsk",
    subline: "Natural light and no hours of posing. Packages with prices; check your date in one step.",
    phoneLine: "2027 dates open",
    primary: "Check date",
    secondary: "Gallery",
    banner: "Client galleries",
    bannerNote: "Your photos online, ready to download",
    rows: ["Wedding, full day | package", "Family session | 1 hour"],
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Photographer portfolio website with galleries, packages and an enquiry form, design included", price: 700, maxPrice: 1400, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Photographer website with portfolios by genre, package pricing, date enquiries, online deposits and private client galleries, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which pages and features should a photographer website have?",
      answer: "A photographer website needs a portfolio for each genre you shoot, galleries that appear quickly on a phone without compromising the images, packages with prices or at least a starting figure, an enquiry that captures the date first, deposits paid online where you want them, private galleries for delivering finished work, and pages for the genre and city searches clients make. A portfolio site costs 700–1,400 €, one with genres, packages, date enquiries, deposits and client galleries from 2,000 €.",
      items: [
        { _key: k("o"), iconName: "grid", title: "Portfolios by genre", text: "Weddings, families, business portraits, products" },
        { _key: k("o"), iconName: "gauge", title: "Fast galleries", text: "Full quality, delivered in the size each screen needs" },
        { _key: k("o"), iconName: "tag", title: "Packages and prices", text: "The question in almost every enquiry, answered" },
        { _key: k("o"), iconName: "calendar-check", title: "Date enquiries", text: "The date comes first, so the reply is an answer" },
        { _key: k("o"), iconName: "credit-card", title: "Deposits online", text: "A date held when the deposit is paid" },
        { _key: k("o"), iconName: "file-lock", title: "Private client galleries", text: "Finished photos on your site, not an expiring link" },
      ],
      prices: [
        { _key: k("r"), label: "Photographer portfolio website", value: "700–1,400 €", note: "design included" },
        { _key: k("r"), label: "Genres, packages, dates, deposits, client galleries", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Web development portfolio: personal brands where the portfolio is the product",
      subtitle:
        "What these have in common with a photographer: the visitor decides from the site alone, the images have to stay sharp without slowing the page, and the name has to be found on its own. A DJ and producer’s site loads in under a second and takes bookings through a form. My own site has more than a thousand pages in three languages and is cited by Bing Copilot. A consultant’s site has 153 pages and scores 100 in all four PageSpeed tests. A Warsaw workshop’s gallery of 118 works is filtered by car brand and colour, and a course page takes payment by Stripe and BLIK with more than 100 sales.",
      picks: [
        "official-website-for-dj-and-producer-sasha-dith",
        "develop-and-optimize-a-personal-website-with-seo",
        "consultant-website-design-retail-analytics",
        "felgilab-wordpress-rebuild",
        "e-commerce-landing-page-with-secured-video-access",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your photographer website",
      subtitle: "I reply within one business day with a proposed structure for your genres, how packages and date enquiries would work and a fixed price.",
      contextLabel: "Your name or current website",
      contextPlaceholder: "Link, Instagram or name",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What do you mainly shoot?", options: ["Weddings", "Portraits and families", "Business and products", "Several genres"] },
        { _key: k("z"), question: "What matters most?", options: ["More enquiries from my city", "Fewer questions about price", "Delivering photos to clients", "A faster gallery"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p(
          "I build websites for wedding, portrait, family, business and product photographers and small photo studios. I plan the structure, design and develop the site myself, prepare the galleries so they stay sharp and fast, connect date enquiries, deposits and client galleries, and hand over an admin panel where you publish new sessions yourself, at a price fixed before work starts. If you are weighing a builder against a custom site, the comparison is in the article ",
          link("website builder vs custom development", "/blog/website-builder-vs-custom-development"),
          ".",
        ),

        h2("Wedding photographer website or portrait portfolio: style is judged in seconds, and genres don’t mix"),
        p("Choosing a photographer is unlike choosing most services. There is no specification to compare and little to research: the decision is made by looking, quickly, and asking whether this person’s work looks like what I want. A couple planning a wedding scrolls past product shots and corporate headshots; a company looking for staff portraits scrolls past weddings. Both leave less convinced than they arrived. The site is built so that each visitor reaches a coherent body of work in the style they came for within one click."),

        h2("Portfolio galleries separated by genre"),
        p("Weddings, family sessions, business portraits and product work each get their own section with their own selection, description and call to action, rather than one mixed feed. Within a genre, galleries are organised by story — a full wedding day, a session in a park — because clients want to see how you work through a whole event, not only the best twenty frames of the year. New sessions are added in the admin panel with images, a short description and the genre, without a developer, because a portfolio that is awkward to update stops being updated."),

        h2("Fast photo galleries without lowering image quality"),
        p("In photography the image is the product, so uncompromised files are the natural instinct, and a gallery that takes ten seconds to appear on a phone is the natural result. The images a visitor sees stay uncompromised; what changes is delivery. Each photo is served in a modern format at the size the screen needs, the first images load at once and the rest as the visitor scrolls, and the full-resolution file is never sent to a phone that cannot show it. The DJ site in the portfolio loads in under a second on the same principles."),

        h2("Packages and prices on the photographer website"),
        p("Two questions arrive with almost every enquiry: what does it cost, and are you free on this date. Answering neither on the site means answering both by email, repeatedly, including to people who were never going to book. Packages show what each includes — hours of coverage, number of edited photos, delivery time, an album or prints — and what it costs, or at least a starting figure. That filters enquiries down to people for whom the price already works."),

        h2("Date availability enquiries for weddings and events"),
        p("For date-driven work the enquiry asks for the date first, along with the place, the package of interest and how the couple found you. Your first reply can then be an answer — free or taken, and what happens next — rather than a question. If you want, booked dates can be shown on the site, so nobody writes for a day that is gone. Every enquiry is saved on the server before the notification goes out, so a lost email never costs you a wedding."),

        h2("Online deposits for photo sessions"),
        p("A date is held when a deposit is paid. Payment by card or BLIK through Stripe or a local provider takes the deposit at the end of the enquiry or from a link you send after the conversation, with a confirmation for the client and a record for you. On a course page in the portfolio, payment by Stripe and BLIK with a unique link after purchase has handled more than 100 sales."),

        h2("Private client galleries for delivering finished photos"),
        p("Finished work sent by expiring transfer links, with clients asking for re-uploads months later, is the last impression a client gets of working with you, and it usually undercuts everything before it. Private galleries on your own site, each behind its own link or password, let clients view, share and download their photos when they want. The delivery becomes part of the experience, and the gallery brings clients back to your site, where the next booking starts."),

        h2("Genre and city pages for photographer search"),
        p(
          "People search for “wedding photographer Gdańsk”, “family photo session Sopot”, “business headshots Warsaw”. Each genre gets a page for the cities you work in, with the business name, address and service area in structured data, so you appear where those decisions start. How a photographer gets found in search — genre and city pages, Google reviews and AI answers — is covered on the ",
          link("SEO for photographers", "/seo-for-photographers"),
          " page. Websites for other creative work are on the ",
          link("artist website design", "/artist-website-design"),
          ", ",
          link("band website design", "/band-website-design"),
          " and ",
          link("author website design", "/author-website-design"),
          " pages.",
        ),

        h2("A photographer website that ChatGPT, Perplexity and Gemini can read"),
        p(
          "Couples and companies now ask ChatGPT, Perplexity, Gemini or Google’s AI Overviews for “a documentary wedding photographer in Gdańsk” or “a photographer for business headshots in Warsaw under 500 €”. The assistant cannot judge your images; it answers from text. So genres, style in plain words, the cities you cover, packages and prices are written on the pages, each gallery has a short description, and the business has structured data. When the answer appears in search itself, the work is called answer engine optimization (AEO); being named by generative assistants is GEO. Staying in those answers is the subject of the ",
          link("AI SEO and GEO optimization", "/services/ai-ready-seo-and-geo-optimization"),
          " page.",
        ),

        h2("How much a photographer website costs"),
        li("A photographer portfolio website with galleries, packages and an enquiry form: 700–1,400 €."),
        li("A photographer website with portfolios by genre, package pricing, date enquiries, online deposits and private client galleries: from 2,000 €."),
        p(
          "Design is part of the price in both cases. After launch you pay the hosting provider, the domain registrar and the payment provider’s fees on deposits, with no monthly fee to me. The steps of a build are on the ",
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
      title: "Photographer website: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a photographer’s website cost?", "A portfolio site with galleries, packages and an enquiry form is 700–1,400 €. A site with portfolios by genre, package pricing, date enquiries, deposits and private client galleries starts from 2,000 €. Design is included. Describe your work and I will give a fixed quote."],
          ["Can I keep full-quality images without a slow site?", "Yes, and this is exactly what proper implementation is for. Modern formats, per-device sizes and a loading strategy that puts the visible images first let galleries load fast without lowering the quality a visitor sees."],
          ["Should I separate my genres?", "If you shoot more than one seriously, yes. A couple looking for a wedding photographer and a company looking for staff portraits are not browsing the same collection, and showing both the same mixed feed convinces neither."],
          ["Can clients receive their photos through the site?", "Yes. Private galleries let you deliver finished work through your own site instead of expiring transfer links. Clients can return to them, share them and download months later without asking you to re-upload."],
          ["Can I take deposits online?", "Yes. Card or BLIK payment handles deposits or full payments, depending on how you work. For date-driven work a deposit is what actually holds the date, so it fits naturally at the end of the enquiry."],
          ["Can I add new work myself?", "Yes. Publishing new sessions — images, description, genre — is done in the admin panel without a developer, which matters because a portfolio that is awkward to update stops being updated."],
          ["Should a photographer show prices on the website?", "Usually yes, or at least a starting figure for each package. It is the most common reason people write, and answering it on the page leaves you with enquiries from people for whom the price already works."],
          ["Will clients find a photographer through ChatGPT?", "Increasingly, when there is text to quote: genres, style described in words, cities, packages and prices. ChatGPT, Perplexity and Gemini cannot see your photos, so they repeat what is written on your pages."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a photographer website: what to send me"),
        p(
          "Send a link to your current site or Instagram, the genres you shoot and which of them you want more of, the cities you work in, your packages and prices, how enquiries reach you now and how you deliver photos. I will reply with a proposed structure for your genres, packages and date enquiries and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
