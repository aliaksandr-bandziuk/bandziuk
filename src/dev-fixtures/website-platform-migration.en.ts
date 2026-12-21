// Landing page fixture: Website platform migration (EN), group
// «platform-migration». Rewrite of the existing old-template page (benefits →
// grid → steps → FAQ → CTA) on the landing template, same address.
// Planned move to a new platform; repair after a failed one is
// /services/traffic-drop-recovery, a redesign on the same platform is
// /services/website-redesign-services — each linked once.
// Kept from the old page: why migrations go wrong (URLs, exports, language
// versions, invisible metadata); baseline, URL map, metadata and markup,
// languages, staging, verification; when a migration is worth doing; the
// swapped-languages repair story; all 6 old FAQ questions; prices from €1,000
// / from €2,000, audit from €250.
// Portfolio facts (claude/portfolio-texts-2026-12-18.md): Felgilab — MODX to a
// custom WordPress theme, four languages, mobile ~50 → 92; Milan psychotherapist
// — WordPress to Next.js and Sanity, 468 of 468 posts kept, every old URL
// redirected; 3D scanning — no-code builder to WordPress, design kept;
// Felgilab SEO on the old MODX site before the rebuild; education agency.
// Owner’s rules: every page covers AI search; never say there are no clients
// from the visitor’s industry.
import { p, h2, li, ol, link, k } from "./pt";

export const websitePlatformMigrationEn = {
  lang: "en",
  group: "platform-migration",
  slug: "website-platform-migration",
  title: "Website migration to a new platform",
  heading: "Website Migration to a New Platform Without Losing Rankings",
  excerpt:
    "I move websites to a new platform without losing what they have earned in search: a baseline recorded first, every old address kept or redirected to its new one, titles, structured data and language versions carried over, the new site checked on staging, and rankings verified for weeks after launch.",
  seo: {
    metaTitle: "Website Platform Migration Without Losing SEO | Bandziuk",
    metaDescription:
      "Website migration to WordPress or Next.js: URL map and 301 redirects, metadata, structured data and languages carried over, staging, checks after launch.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["From 1,000 €", "Rankings kept through the move", "Google + ChatGPT, Perplexity, Gemini"],
  heroPhonePoints: ["Baseline first", "Every URL mapped", "Staging check", "Weeks of monitoring"],
  heroVisual: "serp",
  heroSerp: {
    query: "kitchen fitter near me",
    brand: "Oakline Kitchens",
    category: "Kitchen remodeler",
    status: "Open · Closes 5 p.m.",
    actions: ["Call", "Website", "Directions"],
    other: "Northway Kitchens",
    otherCategory: "Kitchen remodeler",
    question: "Who designs and fits kitchens with a showroom nearby?",
    intro: "Oakline Kitchens explains on its site:",
    quote: "“kitchens designed, made and fitted by one team, showroom open on Saturdays”",
    source: "oaklinekitchens.example › kitchens",
  },
  offers: [
    { _key: "offer1", _type: "offer", name: "Website migration to a new platform when the structure and content largely carry over", price: 1000, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Website migration with a rebuild of the site during the move, design included", price: 2000, currency: "EUR", unit: "one-off" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which steps does a website platform migration include?",
      answer: "A website platform migration includes a baseline of rankings and pages before anything moves, a complete URL map with 301 redirects, titles, descriptions and structured data carried over, language versions rebuilt with hreflang, the new site checked on a closed staging copy, and verification against the baseline for weeks after launch. A migration costs from 1,000 € when the structure carries over and from 2,000 € when the site is rebuilt during the move.",
      items: [
        { _key: k("o"), iconName: "activity", title: "Baseline before anything moves", text: "Pages, queries and positions recorded as the reference" },
        { _key: k("o"), iconName: "link", title: "Every URL kept or mapped", text: "301 redirects to the relevant new page, never to the home page" },
        { _key: k("o"), iconName: "file-text", title: "Metadata and markup carried over", text: "Titles, descriptions, canonicals, structured data" },
        { _key: k("o"), iconName: "languages", title: "Language versions preserved", text: "Routing and hreflang rebuilt and checked" },
        { _key: k("o"), iconName: "shield-check", title: "Staging before launch", text: "The new site checked where search engines cannot see it" },
        { _key: k("o"), iconName: "trending-up", title: "Verification after launch", text: "Indexing, redirects and rankings tracked for weeks" },
      ],
      prices: [
        { _key: k("r"), label: "Migration, structure carries over", value: "from 1,000 €", note: "one-off" },
        { _key: k("r"), label: "Migration with a rebuild", value: "from 2,000 €", note: "design included", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Migration portfolio: rebuilds where the rankings survived the move",
      subtitle:
        "On each of these sites an existing site with existing traffic moved to a new platform, and the addresses were carried across on purpose. A Warsaw wheel workshop moved from MODX to a custom WordPress theme with four languages intact and mobile performance up from around 50 to 92; before that I ran SEO on the old site. A psychotherapist in Milan moved from WordPress to Next.js and Sanity with all 468 posts kept and every old address redirected. A 3D scanning company moved from a no-code builder to WordPress with its design kept, and an education agency’s site was reworked from one country to ten.",
      picks: [
        "felgilab-wordpress-rebuild",
        "psychotherapist-website-milan",
        "auto-repair-seo-and-ux-boost",
        "architecture-website-rebuild-and-seo-scan",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Get a quote for your website migration",
      subtitle: "Tell me what you are on now and where you want to move. I reply within one business day with the risks I see, the order of work and a fixed price.",
      contextLabel: "Current website",
      contextPlaceholder: "https://…",
      buttonText: "Send and get a quote",
      note: "Or write on WhatsApp — same reply time.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "What is the site on now?", options: ["A website builder (Wix, Squarespace, Tilda)", "WordPress", "An older CMS or a custom system", "Not sure"] },
        { _key: k("z"), question: "Where do you want to move?", options: ["WordPress", "Next.js with a headless CMS", "Not decided yet", "Same platform, new design"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("I migrate websites from builders and older systems to WordPress or Next.js with a headless CMS, and I do the SEO side of the move myself: the inventory, the redirect map, the checks on staging and the monitoring afterwards. A migration done properly is unremarkable — the site gets faster and easier to run, and search traffic carries on as if nothing happened. That is the point."),

        h2("When a website migration is worth doing"),
        p("Most businesses do not migrate because they want to. They migrate because the current platform has stopped allowing something:"),
        li("the site cannot be made faster, whatever is done to it"),
        li("a needed feature exists only as a workaround, or not at all"),
        li("the language versions do not work properly"),
        li("every small change means going around the system rather than through it"),
        li("the builder’s monthly plan grows with every feature you add"),
        p(
          "At that point staying costs more than moving. Sometimes, though, the better answer is fixing the current site; the assessment says so when it is. If the platform stays and only the look and conversion need work, that is a ",
          link("website redesign", "/services/website-redesign-services"),
          ", not a migration. The choice of platform itself is discussed in the guide ",
          link("what to build a business website on", "/blog/what-to-build-a-business-website-on"),
          ".",
        ),

        h2("How website migrations lose rankings: the four usual causes"),
        p("The fear of losing rankings is justified: a badly executed migration does exactly that, and the damage is neither gradual nor self-correcting. It usually comes from one of four places:"),
        li("addresses change without a complete redirect map, and years of trust tied to the old URLs and every external link pointing at them resets"),
        li("the old platform does not export cleanly: proprietary markup, content locked in blocks, metadata that does not come across"),
        li("language versions break in transit: routing and hreflang are the most fragile part of any move"),
        li("titles, descriptions, canonicals and structured data quietly disappear; nothing looks broken, and traffic simply never comes back"),
        p("I have repaired a site where a redesign was pushed straight to production: addresses changed with no redirects, language versions ended up swapped, and markup still pointed at old pages. Each of those faults is preventable before launch and expensive after it."),

        h2("SEO website migration checklist: baseline, URL map and 301 redirects"),
        p("The work treats the old site’s search equity as an asset to transfer, not a side effect that will hopefully survive:"),
        ol("Baseline: pages, queries, positions and traffic recorded before anything moves, so after launch anyone can tell whether something broke or the market moved."),
        ol("Inventory: every address the old site has, from the sitemap, a crawl, Search Console and analytics, including images and old campaign pages."),
        ol("URL map: addresses kept where possible; where they must change, each old one points to a specific relevant new page with a 301, never to the home page and never nowhere."),
        ol("Content and metadata: titles, descriptions, headings, canonicals and structured data carried across deliberately rather than regenerated by a template."),
        ol("Staging: the new site built and checked on a copy closed to search engines and visitors, including every redirect and language version."),
        ol("Launch and monitoring: Search Console, indexing, 404s, redirects and rankings checked against the baseline for weeks after the switch."),

        h2("Moving a website from a builder: Wix, Squarespace, Tilda, Webflow"),
        p(
          "Builders rarely export cleanly: the markup is proprietary, some content is locked into blocks, and SEO fields often do not come across. In practice part of a builder migration is a rebuild, which is worth knowing before starting because it affects both price and timeline. For a 3D scanning company I moved a site from a no-code builder to a custom WordPress theme and kept the design the client liked; the new site loads in under a second and is open to SEO work the builder never allowed. When the reasons to leave are speed, see also ",
          link("why a website is slow", "/blog/why-is-my-website-slow"),
          ".",
        ),

        h2("Migrating to WordPress or to Next.js with a headless CMS"),
        p(
          "Most migrations I do end on one of two stacks. WordPress with a custom theme suits sites that rely on editors who know its admin and on proven plugins; a Warsaw wheel workshop moved there from MODX with its address structure intact, four languages working and mobile performance up from around 50 to 92. Next.js with Sanity suits sites that need speed, several languages and structured content; a psychotherapist in Milan moved there from WordPress with all 468 posts and every old address redirected. Details are on the ",
          link("WordPress development", "/services/wordpress-development-services"),
          " and ",
          link("Next.js development", "/services/nextjs-development-services"),
          " pages.",
        ),

        h2("Language versions in a website migration: routing and hreflang"),
        p("Multilingual sites are where migrations break most often and where the damage is hardest to spot. Each version keeps its own addresses, translated slugs map one to one, hreflang links are rebuilt between the new pages, and the language switcher leads to the same page in the other language. All of it is checked explicitly on staging and again after launch rather than assumed to have worked."),

        h2("A website migration that keeps visibility in ChatGPT, Perplexity and Gemini"),
        p("AI assistants cite pages by their addresses too. A migration that changes URLs without redirects breaks the links ChatGPT, Perplexity, Gemini and Google’s AI Overviews already use, and a new site that renders its text in the browser can look almost empty to AI crawlers that do not run JavaScript. So the new site serves full HTML on the first request, keeps or redirects every cited address, carries structured data across and states in robots.txt which AI crawlers may read it. When the answer appears in search itself, this is answer engine optimization (AEO); being named by generative assistants is GEO. The psychotherapist’s site I moved to Next.js shows up in ChatGPT answers with its new pages."),

        h2("After the migration: what to watch in the first weeks"),
        p(
          "Positions often wobble for a week or two while search engines re-crawl, which is normal. A lasting drop points to something specific — a missing redirect, lost markup, broken locale routing — and the monitoring exists to catch it early. If a migration has already happened and traffic fell afterwards, the work is different and is described on the ",
          link("traffic drop recovery", "/services/traffic-drop-recovery"),
          " page. The wider reasoning is in the guide ",
          link("website redesign without losing traffic", "/blog/website-redesign-without-losing-traffic"),
          ".",
        ),

        h2("How much a website migration costs"),
        li("A migration where the existing structure and content largely carry over: from 1,000 €."),
        li("A migration where the site is effectively rebuilt during the move, design included: from 2,000 €."),
        li("A technical audit before deciding: from 250 €, often the sensible first step."),
        p(
          "The price depends on the number of pages and templates, how much must be rebuilt rather than transferred, and the number of languages. All prices are on the ",
          link("pricing", "/pricing"),
          " page. Ongoing SEO after the move is on the ",
          link("SEO optimization and strategy", "/services/seo-optimization-and-strategy"),
          " page, and a migration that comes with a new product site is discussed on the ",
          link("startup website", "/startup-website"),
          " page.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Website platform migration: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["How much does a website migration cost?", "From 1,000 € when the existing structure and content largely carry over, and from 2,000 € when the site is effectively rebuilt during the move. A technical audit before deciding costs from 250 € and often shows whether migrating is worth it at all."],
          ["Will we lose our search rankings?", "That is the risk the whole process is designed around. Positions often wobble for one to two weeks while search engines re-crawl. A lasting drop points to something specific going wrong — missing redirects, lost markup, broken language routing — and those are checked before and after launch."],
          ["Can we keep our current addresses?", "Usually yes, and it is the safest option. Where the old structure has to change, every old address is mapped with a 301 to a specific new page, with nothing pointing at the home page or nowhere."],
          ["Our site is on a website builder. Can it be moved?", "Yes, though builders rarely export cleanly: markup is proprietary, some content is locked in blocks and SEO fields often do not come across. Part of such a migration is a rebuild, which affects price and timeline."],
          ["How are our language versions moved?", "They are rebuilt with their own addresses, translated slugs and hreflang on the new platform, then checked explicitly on staging and after launch. This is the part that breaks most often and is hardest to spot later."],
          ["How long does a migration take?", "It depends on the size of the site and how much is rebuilt rather than transferred. The assessment gives a realistic timeline, and sometimes the conclusion that fixing the current site is the better move."],
          ["Do you migrate from WordPress to Next.js?", "Yes. A psychotherapist’s site in Milan moved from WordPress to Next.js and Sanity with all 468 posts kept and every old address redirected."],
          ["Will ChatGPT still find our pages after the move?", "If every cited address is kept or redirected and the new site serves full HTML with structured data, yes. ChatGPT, Perplexity and Gemini follow addresses like search engines do, and broken ones drop out of their answers."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order a website migration: what to send me"),
        p(
          "Send the address of your site, the platform it runs on, where you want to move and why, the number of languages, and, if you can, access to Google Search Console. I will reply with the risks I see, the order of work and a fixed price. Use the ",
          link("form above", "#quote"),
          " or write on ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
