// Landing page fixture: SEO for pharmacies (EN), group «pharmacy-seo».
// NEW page — create-landing.cjs, root level.
//
// Why it exists (04.11.2026). Measured: «pharmacy seo» 150, taken as the
// LOCAL/community pharmacy half of the term. The SERP splits in two:
// community pharmacy (Pharmacy Mentor, Digital Pharmacist, HiPharmacist,
// Pharmacy Media) and pharma manufacturing (Indegene, Capptoo, The
// MedWriters). This page takes the first and says so in its opening section.
// No paired website page in any language.
//
// LEGAL BASIS — checked against the statute text on 04.11.2026, not against
// articles about it, per the rule in claude/medical-ad-claims.md.
//   Art. 94a ust. 1 Prawa farmaceutycznego: «Zabroniona jest reklama aptek i
//   punktów aptecznych oraz ich działalności. Nie stanowi reklamy informacja
//   o lokalizacji i godzinach pracy apteki lub punktu aptecznego.»
//   Supervision: wojewódzki inspektor farmaceutyczny (ust. 2), who orders the
//   advertising stopped (ust. 3) with immediate enforceability (ust. 4).
//   Penalty today: up to 50 000 zł (art. 129b ust. 1).
// A pharmacy is NOT a «podmiot wykonujący działalność leczniczą», so art. 14
// ustawy o działalności leczniczej — the norm behind the site's doctor and
// clinic pages — does not apply here. Different statute, stricter rule. That
// is also why this page does not cannibalise /medical-seo, /healthcare-seo,
// /seo-for-doctors or /dentist-seo.
//   AMENDMENT IN FLIGHT: a law lifting the total ban passed the Sejm
//   18.09.2026, was amended by the Senate 13.10.2026, the Senate amendments
//   were accepted 22.10.2026, and the bill went to the President 23.10.2026
//   (21 days to decide; in force 14 days after publication). It raises the
//   ceiling from 50 000 zł to up to 1 000 000 zł, charged separately per
//   pharmacy. Written so the page stays true either side of that date.
//
// The angle: this is a page whose main value is saying what cannot legally be
// done — the same move as declining streaming work on the musician page and
// declining a retainer to a full nursery on the daycare page.
//
// Not legal advice, and the page says so explicitly.
import { p, h2, h3, li, link, k } from "./pt";

export const pharmacySeoEn = {
  lang: "en",
  group: "pharmacy-seo",
  slug: "seo-for-pharmacies",
  title: "SEO for Pharmacies Within Advertising Restrictions",
  heading: "SEO for a pharmacy: how to be found in markets where advertising a pharmacy is restricted or banned",
  excerpt:
    "Most of what agencies sell to pharmacies is illegal in some markets. In Poland the total ban on pharmacy advertising ended on 3 December 2026, replaced by eight prohibitions and fines of up to a million złoty per pharmacy. The work is being found within those rules — and it is substantial. Audit from €250.",
  seo: {
    metaTitle: "Pharmacy SEO — audit from €250",
    metaDescription:
      "SEO for pharmacies where advertising is restricted: what the rules allow, duty hours and «open now» searches, Google profile, AI answers. Audit €250.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Within the advertising rules", "Audit from €250", "Named by ChatGPT and AI search"],
  heroPhonePoints: ["«Pharmacy open now» searches", "Night and duty hours", "Location and hours, done properly", "Named by ChatGPT"],
  offers: [
    { _key: "offer1", _type: "offer", name: "SEO audit for a pharmacy, including what the advertising rules permit", price: 250, currency: "EUR", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "One-off work: location and hours, duty roster, Google profile, structured data", price: 250, maxPrice: 800, currency: "EUR", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Ongoing SEO for a pharmacy or pharmacy chain", price: 800, currency: "EUR", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Scope of work",
      title: "Which services does SEO for a pharmacy include?",
      answer: "SEO for a pharmacy starts with checking what your market's advertising rules allow. It then covers location and opening hours, night and duty hours, the technical state of the site and being named by AI assistants, with a written note of what was left out and which rule excluded it.",
      items: [
        { _key: k("o"), iconName: "shield-check", title: "First, what your market permits", text: "Checked before anything is written" },
        { _key: k("o"), iconName: "map-pin", title: "Location and opening hours, done properly", text: "The part that is allowed almost everywhere" },
        { _key: k("o"), iconName: "activity", title: "Night and duty hours, kept current", text: "The most urgent search in the sector" },
        { _key: k("o"), iconName: "gauge", title: "Technical state of the site", text: "Speed, structure, how it is read" },
        { _key: k("o"), iconName: "bot", title: "Being named by AI assistants", text: "«Pharmacy open now near me»" },
        { _key: k("o"), iconName: "file-text", title: "A written note of what was excluded", text: "And which rule excluded it" },
      ],
    },    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio: regulated and local businesses whose visibility I have run",
      subtitle:
        "The first is a psychotherapist's site in Italy, where what may be published is limited by professional rules — the closest case to a pharmacy. The rest are businesses needing accurate location data and pages for specific services: an architecture practice rebuilt and scanned for search problems, a car service business, a renovation and investment firm, and an education agency taken from one country to ten.",
      picks: [
        "psychotherapist-website-milan",
        "architecture-website-rebuild-and-seo-scan",
        "auto-repair-seo-and-ux-boost",
        "renovation-and-investment-website-with-premium-design",
        "seo-case-study-education-agency",
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        h2("Which pharmacies this page is for, and what it deliberately leaves out"),
        p("I do SEO for pharmacies: pages for the services you actually offer, opening hours and stock in text, the map listing, and visibility in AI answers. For pharmaceutical manufacturers and distributors I do pharma SEO, which is a different job and has its own section at the end of this page."),
        p("Most of this page is about community pharmacies — a dispensary serving the people who live and work nearby. Pharmaceutical manufacturing and distribution shares the word and almost nothing else: it is a business-to-business market with its own regulations, its own buyers and a completely different kind of website, so it gets its own section below."),
        p(
          "If you run a clinic or a practice rather than a pharmacy, the governing rules are different and the pages for that are ",
          link("medical SEO", "/medical-seo"),
          " and ",
          link("SEO for doctors", "/seo-for-doctors"),
          ". The distinction is not cosmetic: a pharmacy is not a healthcare provider in the legal sense used by those rules, and the norm that applies to it is stricter.",
        ),

        h2("Advertising rules decide this work before a single keyword is looked at"),
        p("In most of Europe a pharmacy cannot advertise itself the way a shop can, and the rules differ sharply from one market to the next. That is not a detail to be managed later; it decides what the website is allowed to contain, and therefore what the work can consist of. An agency that sells a pharmacy the standard package — promotional landing pages, offers, product promotions, review campaigns — is selling something that in some markets carries an order to take it down and a fine."),
        p("So the first thing I do on a pharmacy is not keyword research. It is establishing which regime applies where you operate, what the published exceptions are, and what is left. That usually turns out to be less than the owner was promised by somebody else and more than the owner feared, because being findable and advertising are not the same activity, and search rewards the first."),
        p("This page describes rules as they stood when it was written and is not legal advice. I am not a lawyer, and for a pharmacy the stakes are high enough that the final word on a borderline page should come from one, or from the supervising inspectorate."),

        h3("Poland: pharmacy advertising allowed since 3 December 2026, within eight prohibitions"),
        p("Until 2 December 2026 Poland had one of the strictest regimes in the European Union: Article 94a of the Pharmaceutical Law prohibited advertising a pharmacy and its activity, and only information about location and opening hours was exempt. The amendment of 22 October 2026 (Journal of Laws 2026, item 1518), in force since 3 December 2026, replaced the ban with a definition. Advertising a pharmacy is now activity that encourages people to use its offer — its products, services and programmes — and it is allowed unless it breaks one of eight prohibitions in the new paragraph 1b."),
        p("The eight prohibitions are specific. Pharmacy advertising may not offer any benefit in exchange for a purchase, a service or proof of purchase, which rules out discounts, points, coupons and loyalty schemes. It may not compare the pharmacy with others, be aimed at under-18s, or use the image or voice of well-known people or of people with, or appearing to have, medical training; a pharmacist's image may be used only within the profession's rules, and digitally generated faces and voices count as real ones. It may not suggest that health will suffer without the offer, mislead or play on fear, or be combined with products and services unrelated to the pharmacy. The rules apply whoever runs the advertising, an agency included."),
        p("The liberalisation came with a much larger penalty. The voivodeship pharmaceutical inspector can fine anyone who runs, finances or organises unlawful pharmacy advertising up to a million złoty, against fifty thousand before, and where a breach covers several pharmacies the fine is imposed separately for each one — which matters for chains, where one template repeats on every branch page. The act does not mention websites by name, but its definition does not depend on the channel. Borderline cases, such as a free-delivery threshold in an online pharmacy, are for a lawyer or the inspectorate."),
        h3("Germany: SEO for Apotheken within the Heilmittelwerbegesetz"),
        p("German pharmacy owners search for this service as “SEO Apotheken”, and in Germany a pharmacy may advertise. The limits come from the Heilmittelwerbegesetz (HWG), which governs how medicines and health claims may be presented, and from the professional rules of the regional chamber of pharmacists. In practice, service pages and seasonal information are allowed, and every claim about a product or its effect is checked before it is published."),

        h2("Being findable rather than advertised: what stays legal and still works"),
        p("Strip out everything promotional and a surprising amount is left, because the searches that bring somebody to a pharmacy are not persuadable. Nobody is talked into needing a dispensary. They need one now, near where they are standing, that is open, and the pharmacy that answers those three things first gets the visit."),
        li("the location, written as an address a search engine and a map can both read, with the entrance described;"),
        li("the opening hours, accurate, including the days and weeks you are closed;"),
        li("duty and night hours, which change on a roster and go stale faster than anything else on the site;"),
        li("accessibility, parking and which languages are spoken at the counter;"),
        li("and the technical state of the site, which no advertising rule touches at all."),
        p("Nothing in that list is promotion. All of it is information somebody is actively searching for, and most pharmacy websites get at least half of it wrong — most often the hours, which is the single most consequential field on the entire site."),

        h3("«Pharmacy open now» and the duty roster, the most urgent search in the sector"),
        p("The largest and most valuable pharmacy search is someone standing in the street at nine in the evening looking for somewhere open. It is answered almost entirely from opening hours and location data — the two things explicitly permitted even under the strictest regime — and it is won or lost on whether those are correct in every place they appear."),
        p("Duty rosters are where this falls apart. A pharmacy on night duty one week in six has hours that differ from its published ones on exactly the nights when demand is highest, and a site showing the standard hours sends that person elsewhere. Getting the roster onto the site and into the map profile, in a form that updates rather than rots, is the highest-value piece of work available to most pharmacies and is entirely inside the exception."),

        h3("Prescription medicines cannot be advertised to the public, in any market in the European Union"),
        p("Separately from whether the pharmacy itself may advertise, advertising prescription-only medicines to the public is prohibited across the European Union. That rules out product pages, promotions and content built around prescription products, whatever the pharmacy's own regime permits, and it is the mistake I see most often on pharmacy sites built by general web agencies."),
        p("Non-prescription products are advertisable but regulated, with requirements about what claims may be made and how the product is described. The safe default for a community pharmacy's website is to describe services and availability rather than to promote products, and to treat any product content as something to clear before publishing."),

        h2("Services and specialisms, where the market permits mentioning them"),
        p("Many pharmacies do considerably more than dispense: vaccinations, blood-pressure and other measurements, medication reviews, compounding, equipment hire, dressings. Where the local regime permits describing the services offered, these are worth their own pages, because each is a distinct search made by somebody who does not know which pharmacy near them does it."),
        p("In Poland this became possible on 3 December 2026: a pharmacy may now describe its services and encourage people to use them, provided the page offers no benefit for using them, makes no promise about health and does not use a model in a white coat to suggest a doctor's recommendation. Where a market's regime still does not permit it, the honest answer is that those pages cannot go up, and that the work worth paying for is the permitted material plus the technical state of the site. I would rather tell a pharmacy owner that in the first conversation than build a set of service pages that an inspector orders taken down."),
        p(
          "The map profile and local search groundwork is on the ",
          link("local SEO page", "/services/local-seo-services"),
          ", and if you want the position on your own site established before committing to anything, that is the ",
          link("SEO audit", "/services/seo-audit"),
          ".",
        ),

        h2("Pharma SEO agency work for pharmaceutical manufacturers and distributors"),
        p("Pharma SEO for a manufacturer or a distributor is business-to-business work. The people searching are pharmacists, doctors, hospital buyers, wholesalers and licensing partners. They look for an active substance, a dosage form, a certificate or a supplier that can deliver to their market, not for a pharmacy that is open now."),
        p("The rules change with the audience. Across the European Union, prescription medicines may be advertised to healthcare professionals but not to the public. A pharma site therefore usually has a public part and a part for professionals only, and search engines see only the public part. What SEO for pharma companies covers:"),
        li("product and portfolio pages built around the active substance, the form and the strength, with the approved product information linked rather than rewritten;"),
        li("pages for each market and language, with the product’s registration status in that country stated;"),
        li("company pages for partners and buyers: manufacturing sites, certificates such as GMP, export markets and licensing contacts;"),
        li("plain facts and structured data that ChatGPT, Perplexity and Google AI Overviews can quote when a buyer asks who makes or supplies a substance;"),
        li("every claim cleared by your regulatory or medical team before it goes live: I write and structure, they approve."),
        p("Manufacturing outside pharma, from industrial equipment to building materials, is covered on the ", link("manufacturing SEO", "/manufacturing-seo"), " page."),

        h2("Pharma SEO audit services: what the audit of a pharmaceutical website checks"),
        p("A pharma SEO audit starts with what may be public and what may not, then checks the rest as on any large site:"),
        li("which pages are indexed, and whether anything meant only for professionals is visible to search engines;"),
        li("duplicate product pages across countries and languages, and the hreflang that should separate them;"),
        li("the technical state: speed, rendering, crawl errors and structured data;"),
        li("how ChatGPT and other assistants describe the company and its products, and which sources they quote."),
        p("The audit costs from €250, one-off, and ends with a list of fixes in order of impact. Prices for ongoing work are on the ", link("pricing", "/pricing"), " page."),
      ],
    },

    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "An SEO audit for your pharmacy",
      subtitle: "Send the site and I reply within one working day: what the rules allow in your market, what is wrong now, and what I would do first.",
      contextLabel: "Pharmacy name or website",
      contextPlaceholder: "Link or name",
      buttonText: "Send and get the audit",
      note: "Or message me on WhatsApp — I answer just as quickly.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Where is the pharmacy?", options: ["Poland", "Elsewhere in the EU", "Outside the EU", "Several countries"] },
        { _key: k("z"), question: "How many locations?", options: ["One", "Two to five", "More than five", "Part of a chain"] },
        { _key: k("z"), question: "Do you take night or duty shifts?", options: ["Yes, on a roster", "No", "Extended hours only", "Not sure"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Being named when somebody asks ChatGPT for an open pharmacy (GEO, AEO)"),
        p("«Which pharmacy near me is open now» is a question people increasingly put to ChatGPT, Perplexity or Gemini rather than to a map, and for a pharmacy it is unusually important, because the answer is built from exactly the two facts the rules permit you to publish: where you are and when you are open. There is nothing promotional to argue about — the assistant either has current, consistent hours for you or it does not, and if it does not it names a competitor."),
        p(
          "Getting a site into a state where that data is readable is ",
          link("preparing a site for AI search", "/services/ai-search-readiness"),
          ", and if assistants state the wrong hours, an old address or a branch you closed, that is ",
          link("fixing AI misinformation", "/services/fix-ai-misinformation"),
          " — which for a pharmacy is not a marketing problem but somebody arriving at a locked door at eleven at night.",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "SEO for pharmacies: frequently asked questions",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Is SEO for a pharmacy even legal?", "Being findable is not advertising, and in Poland, since 3 December 2026, advertising a pharmacy is itself allowed within eight specific prohibitions. Accurate location data, correct hours, a working duty roster, service pages and a technically sound site are all available. Discounts, loyalty schemes, comparisons with other pharmacies and endorsements by well-known people or doctors are not. Which side a specific page falls on is sometimes genuinely unclear, and that is a question for a lawyer rather than for me."],
          ["How much does it cost?", "An audit is €250, one-off work €250–800 depending on scope, ongoing work €800 a month. For a single pharmacy the audit plus one-off work is usually the right size, because the permitted surface is small and does not need monthly content. A chain with many branches and rosters is the case where ongoing work earns its keep."],
          ["What changed with the new Polish pharmacy advertising law?", "Since 3 December 2026 the total ban is gone. Advertising a pharmacy means encouraging people to use its offer, and it is allowed unless it breaks one of eight prohibitions: benefits for a purchase, comparisons, targeting minors, endorsements by well-known people or medical professionals, a pharmacist's image used against professional rules, health fears, misleading content, and mixing with unrelated products. The penalty ceiling rose from fifty thousand złoty to a million, imposed separately for each pharmacy covered by a breach. The act is the amendment of 22 October 2026, Journal of Laws 2026, item 1518."],
          ["Can we write a blog about health topics?", "In many markets yes, and it is often the most useful thing a pharmacy can publish. Two cautions: content built around prescription medicines runs into the European ban on advertising them to the public regardless of your own regime, and in a market where advertising the pharmacy's activity is prohibited, content that functions as promotion for the pharmacy can be treated as advertising whatever it is labelled."],
          ["Do reviews and the Google profile matter?", "The profile matters enormously, because it is where the location and hours live and where the «open now» search is answered. Asking for reviews is fine as long as nothing is offered in return: reviews for a discount break Google's rules, and in Poland a benefit tied to a purchase is one of the eight prohibitions for pharmacy advertising."],
          ["What is the first thing you would fix?", "The hours, in every place they appear, including the duty roster. It sounds trivial and it is the highest-value change on most pharmacy sites: it is permitted everywhere, it answers the largest search in the sector, and when it is wrong somebody drives to a closed door."],
          ["How long before it shows?", "First movement after about a month and a half, growth on a three to six month horizon. For a pharmacy the map results usually move faster than that once the data is correct and consistent, because the fix is a data problem rather than a content one."],
          ["Will patients find the pharmacy through ChatGPT?", "Increasingly, when there is something to quote: services, stock and opening hours named in text with prices, each pharmacist with a specialisation and registration, hours and languages. ChatGPT, Perplexity and Gemini repeat what they can read, so a price list kept as an image leaves the pharmacy out of the answer."],
          ["Will you tell me if there is nothing you can legally do?", "Yes, and I would rather do it in the first email than after an invoice. If your market's rules leave only the permitted information and your site already has it right, the work is an audit and the technical state, not a retainer."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Order an SEO audit for a pharmacy: what to send me"),
        p("Send the site, say which country the pharmacy operates in and how many locations there are, and tell me whether you take night or duty shifts. I reply within one working day with what your market's rules appear to allow, what is wrong on the site now — starting with the hours — and what I would do first. If the honest answer is that very little may be published, I will say that and tell you what is still worth fixing."),
      ],
    },
  ],
};
