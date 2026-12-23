# Online Store Products in ChatGPT Shopping and AI Answers: Why They Rarely Appear and What to Fix

Title: Online Store Products in ChatGPT Shopping and AI Answers: Why They Rarely Appear and What to Fix
Slug: products-in-chatgpt-shopping-and-ai-answers
Meta title: ChatGPT Shopping for Online Stores: Products in AI Answers
Meta description: How ChatGPT, Google AI Mode, Gemini and Perplexity pick products in 2026, where they get product data, and seven reasons a store's products stay out of answers.

---

**In short.** In 2026 people ask ChatGPT, Gemini, Perplexity and Google AI Mode which product to buy, and the assistant answers with product cards, prices and a short comparison. A store's products get into those answers in three ways: the assistant reads the store's pages through its own search crawler, the store sends a product feed, or the assistant takes product data from Google Merchant Center. ChatGPT's own shopping features and feed submission work in the United States for now, but ChatGPT reads store pages everywhere. Most reasons why products stay out of AI answers sit on the store's side: a blocked crawler, prices that only appear after JavaScript runs, missing product markup, copied descriptions, missing attributes, no mentions outside the store and prices that differ between the site, the feed and comparison sites.

I build and optimize online stores and work on GEO and AEO, generative and answer engine optimization: making sure ChatGPT, Perplexity and Gemini can read a company's pages and quote them. Below is how product selection works now, based on what OpenAI, Google and Perplexity have published, and the checks I run when a store owner asks why their products never come up in AI answers.

## How ChatGPT picks products in 2026: product cards, the Agentic Commerce Protocol and the end of Instant Checkout

ChatGPT's shopping features changed twice in six months, and much of what is written about them is already out of date.

In September 2025 OpenAI launched [Instant Checkout](https://openai.com/index/buy-it-in-chatgpt/): users in the United States could buy from Etsy sellers without leaving the chat, and the payment ran on the Agentic Commerce Protocol (ACP), built with Stripe. The same announcement stated that product results are "organic and unsponsored", ranked on relevance to the user, and that when several merchants sell the same product ChatGPT considers availability, price, quality and whether the merchant is the primary seller.

On 24 March 2026 OpenAI [changed course](https://openai.com/index/powering-product-discovery-in-chatgpt/). It wrote that the first version of Instant Checkout did not offer the flexibility it wanted, so purchases now finish on the merchant's own website or app, and ChatGPT concentrates on product discovery. ACP was extended from payments to product data: merchants send product feeds and promotions through it, directly or through providers such as Salesforce and Stripe. Shoppers got visual product browsing, search by uploaded photo and side-by-side comparisons by price, reviews and features. For Shopify stores the catalog reaches ChatGPT through Shopify Catalog with no action from the merchant.

![Timeline of AI shopping changes from November 2024 to May 2026: Perplexity shopping, ChatGPT Instant Checkout, AI Mode in 200+ countries, ChatGPT moving to product discovery, Google AI performance insights](article-figures/fig-shop-ai-timeline-en.png)

The [merchant page](https://chatgpt.com/merchants) sums up the current state: shopping is live for ChatGPT users in the United States, merchants apply to share a product feed and join a waitlist, Shopify and Etsy catalogs are already integrated, a self-serve merchant platform is planned, and there is no fee on purchases that start in ChatGPT.

## Where AI assistants get product data: crawler, product feed or Google Merchant Center

For a store outside the United States, the feed program is not the main route today. The route that works everywhere is the oldest one: the assistant searches the web and reads your pages.

OpenAI's [crawler documentation](https://developers.openai.com/api/docs/bots) separates three agents. OAI-SearchBot is used to show websites in ChatGPT search results, and sites that opt out of it "will not be shown in ChatGPT search answers". GPTBot collects content for training models; blocking it does not remove a site from search. ChatGPT-User visits a page when a user's question needs it. The merchant page answers the obvious question directly: a feed gives more control over how products are shown even though ChatGPT already crawls the site.

Google takes product data for AI Mode, AI Overviews and the Gemini app from Merchant Center. In May 2026 Google [announced AI performance insights](https://support.google.com/merchants/answer/17117204?hl=en) in Merchant Center: share of voice in AI Mode, AI Overviews and Gemini, popular product terms and an attribute completeness score that shows which products miss structured attributes such as color, style or material. The report is rolling out in the United States, Canada, Australia, India and New Zealand first. AI Mode itself has been available in [more than 200 countries and territories](https://blog.google/products/search/ai-mode-expands-languages-locations/), including many in Europe, since October 2025.

Perplexity launched its shopping features in the United States in November 2024 together with a [free merchant program](https://www.perplexity.ai/hub/blog/shop-like-a-pro) for large retailers that want to share product data. Its product cards are not sponsored.

![Three routes from an online store to AI answers: OAI-SearchBot crawling for ChatGPT search, a product feed through ACP for ChatGPT shopping in the United States, and Google Merchant Center for AI Mode, AI Overviews and Gemini](article-figures/fig-shop-ai-paths-en.png)

| Assistant | Where it gets product data | What the store does | Outside the US |
|---|---|---|---|
| ChatGPT search | Store pages read by OAI-SearchBot, other websites | Allow OAI-SearchBot, put prices, stock and attributes in HTML | Works |
| ChatGPT shopping cards | Product feed through ACP, Shopify Catalog, Etsy | Apply at chatgpt.com/merchants, or sell through Shopify | US only, waitlist |
| Google AI Mode, AI Overviews, Gemini | Merchant Center product data, the store's pages | Complete product attributes in Merchant Center | AI Mode works in Europe |
| Perplexity | Its own index, merchant program data, Shopify | Keep pages crawlable; large retailers can join the program | Shopping launched in the US |

## Seven reasons why a store's products do not appear in AI answers

These are the causes I check first, in this order, because the first ones block everything after them.

### 1. robots.txt or bot protection blocks OAI-SearchBot

Many stores blocked "AI bots" in 2023–2024 with one rule and blocked search crawlers together with training crawlers. Bot protection at the CDN or hosting level can also reject crawlers that robots.txt allows. Check robots.txt for OAI-SearchBot and PerplexityBot separately, and check the firewall logs for blocked requests from the IP ranges OpenAI publishes. OpenAI notes that a robots.txt change takes about 24 hours to reach search.

### 2. Price and stock appear only after JavaScript runs

If the product page loads the price, availability and variants with a script after the page opens, a crawler that does not run JavaScript sees a product without a price. Open the page source rather than the rendered page: price, currency, stock and the main attributes have to be in the HTML.

### 3. No Product and Offer markup

Structured data tells a crawler which number is the price, which is the old price and which is the rating. A product page needs Product with brand, GTIN or MPN, images and description, an Offer with price, currency, availability and condition, and reviews if they are real.

### 4. The description is copied from the manufacturer

When fifty stores publish the same text, an assistant has no reason to quote yours. Add what only you can say: who the product suits, how it compares with the model next to it, sizing notes from returns, what is in the box, delivery time to the customer's city.

### 5. Missing attributes people ask about

People ask assistants long questions: "a quiet dishwasher under 45 cm for a small kitchen", "running shoes for flat feet under 100 euros". Each condition in that question is an attribute. If width, noise level or arch support is not on the page and not in the feed, the product cannot match the question. Google's attribute completeness score measures exactly this.

### 6. Nobody mentions the store or the product outside the store

Assistants build answers from many sources: reviews, comparison sites, "best of" lists, forums, YouTube transcripts. A product that exists only on its own product page rarely makes the list. Reviews on independent platforms, presence on price comparison sites and a few independent comparisons by others do more here than another page on your own site.

### 7. Prices differ between the site, the feed and comparison sites

When the feed says 89 euros, the page says 99 and a comparison site shows a promotion that ended last week, the assistant either picks the cheaper competitor or quotes the wrong price. OpenAI lists price and availability among the factors for choosing a merchant, and its merchant page stresses keeping prices and stock in sync.

| Reason | How to check | What to fix |
|---|---|---|
| OAI-SearchBot blocked | robots.txt, CDN firewall logs | Allow OAI-SearchBot and PerplexityBot; decide on GPTBot separately |
| Price only in JavaScript | View page source, search for the price | Render price, stock and variants on the server |
| No Product and Offer markup | Rich Results Test, Schema validator | Product, Offer, brand, GTIN, availability, reviews |
| Copied description | Search a sentence in quotes | Your own text: who it suits, comparison, sizing, delivery |
| Missing attributes | Merchant Center, the feed, the page | Fill size, material, compatibility, use cases |
| No outside mentions | Ask the assistant for the best products in your category | Reviews, comparison sites, mentions in rankings |
| Different prices | Compare site, feed and comparison sites | One source of truth for price and stock |

## How to check what ChatGPT, Perplexity and Gemini say about your products

Write ten to twenty questions the way customers ask them: with a budget, a use case and a constraint. Ask each one in ChatGPT, Perplexity, Gemini and Google AI Mode, and record which products and stores appear, which pages are cited and what price is quoted. Repeat after each change; answers vary between runs, so one answer proves little and a series shows the trend. The method is described in detail in [how to check what AI assistants say about your company](/blog/how-to-check-what-ai-says-about-your-company).

Then look at the data you already have. Server logs show whether OAI-SearchBot and PerplexityBot fetch your product pages and what status they get. Analytics show visits from chatgpt.com, perplexity.ai and gemini.google.com. Merchant Center shows disapproved products and missing attributes.

## Checklist for an online store: product visibility in AI answers

- OAI-SearchBot and PerplexityBot are allowed in robots.txt and not blocked by the firewall.
- Price, currency, stock and variants are in the HTML of every product page.
- Product and Offer markup with brand, GTIN, availability and real reviews.
- A description of your own on bestsellers: who it suits, comparison, sizing, delivery.
- Attributes customers ask about, on the page and in the feed.
- A complete Merchant Center feed without disapproved products.
- The same price and stock on the site, in the feed and on comparison sites.
- Reviews and mentions outside the store.
- For stores selling in the United States: an application at chatgpt.com/merchants, or the Shopify Catalog route.
- A monthly test of the same questions in four assistants.

## Questions about products in ChatGPT and AI answers

**Can a store outside the United States submit a product feed to ChatGPT?**

It can apply at chatgpt.com/merchants, but shopping features are live for users in the United States and applications go to a waitlist. ChatGPT still finds products from other countries through its search crawler, so the page-level work matters everywhere.

**Do I need Shopify to appear in ChatGPT shopping results?**

No. Shopify stores reach ChatGPT through Shopify Catalog without setup, but other stores appear through search and, in the United States, through a feed sent over the Agentic Commerce Protocol.

**Can I pay to appear in ChatGPT product results?**

OpenAI says product results are organic and unsponsored. ChatGPT does have an ad program, but it is separate from the product results.

**Does blocking GPTBot remove my products from ChatGPT?**

No. GPTBot collects content for training. Search visibility depends on OAI-SearchBot, which is a separate setting in robots.txt.

**How long until changes show up in AI answers?**

A robots.txt change reaches ChatGPT search in about a day, according to OpenAI. New descriptions and attributes need the pages to be crawled again, usually days to weeks. Mentions outside the store take months.

**Does Google Merchant Center matter for AI answers?**

Yes, for Google's own AI surfaces. Google describes its new Merchant Center insights as showing how products are discovered in AI Mode, AI Overviews and the Gemini app, and recommends completing product attributes.

## AI visibility audit for an online store

I check robots.txt and bot protection, product pages, markup, the feed and what ChatGPT, Perplexity, Gemini and Google AI Mode say about your products and your competitors', and you get a list of fixes in order of impact. The [AI visibility audit](/services/ai-visibility-audit) starts at 250 €. Ongoing work for stores is described on the [ecommerce SEO services](/services/ecommerce-seo-services) page, and the background on ChatGPT search on the [ChatGPT SEO](/blog/chatgpt-seo) page.
