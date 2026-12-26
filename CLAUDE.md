# Bandziuk — Codebase Map & Analysis

> Generated 2026-06-25. Analysis only — nothing was changed.

---

## 1. Stack & Configuration

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16.3.5, App Router, Turbopack (migrated from 14 in September 2026, see §15) |
| Runtime | React 19, Node 24.x (`engines` in `package.json`) |
| Language | TypeScript 5.8 (strict) |
| CMS | Sanity 6 + next-sanity 13 (Studio only); the site uses `@sanity/client` 8 and `groq` directly |
| i18n | next-intl 4 — EN (no prefix, default), PL, RU |
| Styling | SCSS modules + CSS custom properties (Tailwind was removed in July 2026) |
| Animation | Lenis 1.3.4 (smooth scroll), Framer Motion 11, GSAP 3, AOS 2 |
| Forms | Formik + Yup validation |
| Lint | ESLint 9 flat config (`eslint.config.mjs`), `npm run lint`; `next lint` no longer exists |
| Path alias | `@/` → `src/` |
| Domain | `https://www.bandziuk.com` |

**next.config.mjs** — custom image loader (Sanity CDN, not Vercel; §12) and remote patterns for `cdn.sanity.io`, GitHub, Google CDN; `/sitemap.xml` rewritten to `/api/sitemap`.

---

## 2. App Router Structure

```
src/app/
├── layout.tsx                  root — null (no UI)
├── page.tsx                    root — null (redirect only)
├── robots.ts                   Next.js Metadata Route
├── globals.css
├── context/
│   └── ModalContext.tsx        "use client" — global modal state
│
├── [lang]/                     dynamic locale segment (en | pl | ru)
│   ├── layout.tsx              fonts, LenisProvider, ModalProvider, analytics (GDPR-gated), CookieConsent
│   ├── page.tsx                homepage — server component, async
│   │
│   ├── blog/
│   │   ├── page.tsx            blog listing — server component
│   │   ├── loading.tsx
│   │   └── [slug]/page.tsx     blog post — server component, generateMetadata
│   │
│   ├── portfolio/
│   │   ├── page.tsx            portfolio listing — server component
│   │   ├── loading.tsx
│   │   └── [slug]/page.tsx     portfolio item — server component, JSON-LD
│   │
│   ├── files/[slug]/page.tsx   file download handler (redirects to Sanity asset URL)
│   │
│   └── [...slug]/page.tsx      catch-all for all single/service pages
│       ├── dynamicParams = false
│       ├── revalidate = 86400 (refreshed on publish, see §13)
│       └── generateStaticParams() — builds nested slug arrays from parent-child tree
│
├── admin/
│   ├── layout.tsx              bare wrapper (no i18n, no LenisProvider)
│   └── [[...index]]/page.tsx   "use client" — Sanity Studio (NextStudio)
│
└── api/
    ├── email/route.ts          POST — Nodemailer via Hostinger SMTP
    ├── sitemap/route.ts        GET — generates full XML sitemap for all languages
    ├── getMorePosts/route.ts   GET — paginated blog posts
    ├── monday/route.ts         POST — Monday.com CRM integration
    └── monday-newsletter/route.ts  newsletter subscription
```

**Proxy** (`src/proxy.ts`, called middleware before Next 16): next-intl `createIntlMiddleware` with `localeDetection: false`, `localePrefix: "as-needed"`. Matcher excludes `/api`, `/admin`, `/robots`, `/sitemap`, `/favicon.ico`.

---

## 3. Sanity Integration

### Client (`src/sanity/sanity.client.ts`)

`client` is a thin wrapper around `createClient` from `@sanity/client` (never from
the `next-sanity` root, see §15): its only method, `fetch`,
adds an explicit cache lifetime and the `sanity` tag to every query. See §13
before changing anything here.

`SANITY_API_TOKEN` is a private env var (server-only) and is **required**:
documents whose `_id` contains a dot — every translation, e.g. `blog-foo.pl` —
are private in Sanity. Without the token roughly half the site disappears
(checked 2026-09-15: 128 blog posts with it, 54 without). `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` are public (used in Studio config too).

### Queries (`src/sanity/sanity.utils.ts` — ~1,300 lines)

All GROQ queries live in one file. Data fetching pattern:

```ts
const data = await client.fetch(groqQuery, { lang });
// the wrapper adds { next: { revalidate: 86400, tags: ["sanity"] } }
```

Pages are cached for a day and refreshed on publish: the Sanity webhook at
`/api/indexnow/webhook` calls `revalidateTag("sanity", "max")` before its IndexNow
work (§8, §13). Many calls still pass `{ next: { revalidate: 60 } }`; the
wrapper overrides that value on purpose.

### Translation pattern (Sanity Document Internationalization v3)

Every translatable document query includes:
```groq
"_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{ slug }
```
Do not change this shape — it is what the plugin produces.

Slug field structure: `slug: { en: { current: "..." }, pl: { current: "..." }, ru: { current: "..." } }`.

### Schema types (`src/sanity/schemaTypes/` — 44 files)

| Group | Types |
|-------|-------|
| Core pages | `homepage`, `singlepage`, `blog`, `portfolio`, `blogPage`, `portfolioPage`, `header`, `footer` |
| Content blocks | `textContent`, `doubleTextBlock`, `imageFullBlock`, `gridBlock`, `tableBlock`, `accordionBlock`, `faqBlock`, `serviceFeaturesBlock`, `animationBulletsBlock`, `benefitsBlock`, `landingCtaBlock`, `workProcessBlock`, `portfolioBlock`, `formMinimalBlock`, `formFullBlock`, `contactMethodsBlock`, `locationBlock`, `reviewsFullBlock` |
| Reference types | `category`, `projectCategory`, `service`, `technology`, `serviceFeature` |
| Utilities | `localizedSlug`, `blockContentWithStyle`, `docFile`, `formStandard`, `formStandardDocument` |

Studio is at `/admin`, configured in `src/sanity.config.ts` (plugins: Structure Tool, Vision, Document Internationalization).

---

## 4. Server vs Client Components

### Correctly server-side (no `"use client"`)
All `page.tsx` files, `layout.tsx` files, Header, Footer, Hero, About, Services, Portfolio, WorkProcess, Reviews, Contacts, FaqHomepage, and all content block components that only render props.

### "use client" — justified

| Component | Reason |
|-----------|--------|
| `LenisProvider` | calls `useLenis()` hook (DOM scroll API) |
| `ModalContext` | `useState` for modal open/close |
| `ModalFull` | consumes `ModalContext` |
| `FormStandard`, `FormFull`, `FormStatic` | Formik, `onChange`, `onSubmit` |
| `FormMinimalBlockComponent`, `FormFullBlockComponent` | wraps forms |
| `LocaleSwitcher` | reads `usePathname` + `useRouter` |
| `NavController` (Header) | toggles `data-open` on the server-rendered menu (MegaNav) and footer accordions, opens `a[data-nav-link]` through the router; renders nothing, holds no links |
| `SliderReviews`, `SliderScreenshots` | Swiper (needs DOM) |
| `BlogPostsRenderer` | "load more" pagination |
| `AccordionContainer` | open/close state |
| `StickyStack` | GSAP scroll pin |
| `FadeInOnScroll`, `Floating`, `CountNumber` | Framer Motion / intersection |
| `ParticlesBackground` | tsParticles (canvas) |
| `Problems` | Framer Motion + `ButtonModal` |
| `ClientAnimationLayer`, `AnimatedMarker`, `FillSegment` | GSAP scroll |
| `MapContact` | Leaflet (browser-only) |
| `VideoPreview` | `useState` for play |
| `ResponsiveMedia` | `useEffect` / resize |
| `CurrentTime` | `setInterval` |
| `GoogleAnalyticsWrapper`, `MicrosoftClarity`, `GoogleAdsScript` | `<Script>` injection |
| `CustomCookieConsent` | `js-cookie` reads |
| `ButtonModal` | calls `openModal()` from context |
| `PortfolioIntroClient` | animation on mount |
| `WorkProcess > ClientAnimationLayer` | GSAP timeline |
| `SliderScreenshots` | Swiper |
| `HeaderWrapper` | adds the `scrolled` class on scroll (home page) |

### "use client" — questionable / unnecessary

None currently known.

**Correction, 2026-09-12.** This table used to claim `SchemaBlogPost` carried a
`"use client"` directive that should be removed to get JSON-LD into the initial
HTML. **That was wrong on the facts** — the file never had the directive, and
anyone acting on the note would have gone looking for a line that does not
exist. The symptom was real, the cause was not: see §10.

---

## 4a. JSON-LD must use a plain `<script>`, never `next/script`

Verified 2026-09-12 against the dev server. `next/script` — with or without
`strategy="beforeInteractive"` — does not put JSON-LD in the server HTML. It
queues the content into `self.__next_s` and injects it after hydration. The
proof was visible on a single page: `Accordion` emitted its `FAQPage` through a
plain `<script>` and appeared in `curl` output, while `SchemaBlogPost` emitted
`BlogPosting` through `next/script` on the same page and did not.

Google executes JavaScript and would eventually see either. Most of the fetchers
behind LLM answers do not, so anything rendered through `next/script` is
invisible to them.

**Rule: every `application/ld+json` block in this project uses a plain
`<script>` tag with `suppressHydrationWarning`.** Do not "modernise" these back
to `next/script`.

---

## 5. Identified Issues

### A — Dead code / orphaned vertical — RESOLVED

The real-estate queries, types and schemas were already gone when checked on
2026-09-15 (zero documents of those types in the dataset). The same sweep
removed six more modules nothing imported: `FeaturesBlock`, `SchemaFaq`,
`NavLink`, `src/lib/consent.ts`, and the unregistered `howWeWorkBlock` and
`projectsSectionBlock` schemas (zero documents each). `PropertyIntro` is still
used by the catch-all route and stays.

### B — Duplicate portfolio query functions — partly resolved

The dead `getAllPortfoliosByLang` is gone. Two remain, both in use:
`getAllPortfolioByLang` (sitemap) and `getPortfolioItemsByLang` (portfolio
page). Merging them is optional tidying, not a bug.

### C — Missing revalidation on header and footer queries — RESOLVED

Header and footer already carry `{ next: { revalidate: 60 } }`. The last
per-page query without it, `getFormStandardDocumentByLang`, got the same option
on 2026-09-14.

### D — `urlFor(source: any)` — weak typing

The image URL builder accepts `any`. Should be typed as `SanityImageSource` from `@sanity/image-url/lib/types/types`.

### E — Images bypassing optimisation — RESOLVED 2026-09-15, see §12

Every `next/image` now goes through a Sanity loader; the remaining raw `<img>`
tags are deliberate (§12).

### F — Dead import in homepage page — RESOLVED

The unused `homepage` schema import is no longer in `src/app/[lang]/page.tsx`.

### G — Dependencies — RESOLVED 2026-09-15

Removed because nothing imports them: `negotiator`,
`@formatjs/intl-localematcher`, `@types/negotiator`, `react-select`,
`react-use`, `swr`. (`locomotive-scroll`, `node-fetch`, `@studio-freight/lenis`,
`node-cron`, `xml2js` were already gone.)

**Keep, despite looking unused in `src/`:**
- `styled-components` — a peer dependency of Sanity Studio and its plugins.
  Removing it breaks `/admin`.
- `dotenv`, `csv-parse` — used by the one-off scripts in `scripts/`.
- `react-is`, `sass`, `postcss`, `eslint-config-next`, all `@types/*` — peers,
  build tooling or type packages, never imported directly.

**Trap found doing this:** `react-use` was silently supplying `@types/js-cookie`.
Removing it made `tsc` fail, which on Vercel means a failed build. The types
and `@sanity/image-url` (imported directly, previously only arriving through
`next-sanity`) are now declared in `package.json`. After removing any package,
run `npx tsc --noEmit` before pushing.

`react-tsparticles` + `tsparticles` + `tsparticles-engine` are still v2; an
upgrade to v3 changes the API and is its own task.

### H — `Math.random()` shuffle in a cached server function

`getThreeProjectsBySameCity` (dead code, see A) shuffles results with `Math.random()` after fetching. Because this runs inside `client.fetch()` with ISR, the order is fixed per cache entry, not actually random. Even if the function were alive, this pattern defeats deterministic page output.

### I — Russian-language code comments

Comments in `sanity.utils.ts`, `sanity.client.ts`, and several components are in Russian (e.g., `// строим дерево`, `// Экспорт настроек для Node.js`). Not a bug, but creates friction for non-Russian collaborators.

### J — Non-standard 404 for unknown single pages — RESOLVED

`[...slug]/page.tsx` calls `notFound()` and unknown single pages return a real
404 (verified 2026-09-14). Unknown **blog** and **portfolio** slugs still return
200: those routes have a `loading.tsx` Suspense boundary, so the response is
already streaming when `notFound()` runs. That is deliberate and mitigated —
`generateMetadata` emits `noindex, nofollow` with no canonical for a missing
post. Do not "fix" it by removing the check; the status can only change if the
loading boundary goes.

### K — `api/email` accepted any request body — RESOLVED 2026-09-15

The route only ever mailed the owner, so it could not spam third parties; the
risk was flooding the inbox and tripping Hostinger's sending limits, which
would stop real enquiries. `src/lib/formGuard/server.ts` now checks, in order:

1. `Origin` must match the request host (keeps localhost and Vercel previews working).
2. Body under 20 KB, valid JSON.
3. Honeypot field `fax_extension_2` filled → **200 with no mail** (a bot learns nothing).
4. `fillMs` (time since the form mounted) at least 1.5 s → otherwise 400.
5. Rate limit: 5 per IP and 40 per instance per 10 minutes.
6. Field lengths, email shape, consent `true`.

The three forms (`FormFull`, `FormMinimalBlockComponent`,
`FormFullBlockComponent`) add the fields through `useFormGuard()`. Any new form
posting to `/api/email` must use the hook too, or every submission is rejected.

- **A missing `fillMs` is a 400, never a silent 200.** A visitor on a page
  bundle from before a deploy must see the error with the email fallback, not a
  false "sent".
- **Do not rename the honeypot to anything autofill recognises** (`website`,
  `url`, `company`…): browsers would fill it and real leads would vanish silently.
- The rate limit is per serverless instance, not global. If a distributed flood
  ever gets through, add Cloudflare Turnstile (needs keys from the owner).
- SMTP errors are logged, not returned.

### L — `scripts/capture-portfolio-screenshots.cjs` silently skips text-only website fields

The script only captures a portfolio case whose `keyFeatures.website.type === "link"`. Several real cases (confirmed: Felgilab, Cyprus VIP Estates) store their site as `type: "text"` (a plain label like `"felgilab.pl"`, not a clickable URL) — the script has no way to derive a fetchable URL from that, so it drops straight into the "skipped, no URL" bucket with no warning that a real, working website was right there as text. Found while using the script for portfolio-cover verification (2026-08-25): only 2 of 12 EN portfolio cases have `type: "link"`, so in practice this script currently captures a sixth of the archive and silently no-ops on the rest. Not fixed — reported for the owner to decide (e.g. treat `text` as a URL when it looks like a bare domain, or require a real link field before capture).

A second, nastier failure in the same script: `dismissCookieBanner`'s generic selector list (`text=Accept`, `text=OK`, `text=Got it`, etc.) is tried blind against the whole page, with no check that a cookie banner is even present. On a site with no consent banner, one of those generic selectors can coincidentally match unrelated page text — a button, a nav item, anything — and click it, changing page state before the screenshot is taken. Caught this by accident building the Orzeł Realty portfolio cover (2026-08-26): a capture of `orzel-realty.pl`'s homepage using this selector list landed on a different hero state entirely (a single-CTA living-room image) than the page's actual default (a two-button "renovation vs. investment" split) — the misclick almost certainly hit some unrelated text matching one of the generic patterns. The capture itself succeeded, the screenshot looked completely normal, and nothing in the script's output flagged anything wrong. Unlike the `type: "text"` skip above (which is at least visible as a "skipped" line), this failure is silent — the only way to catch it is to look at the actual output image and know what the page is supposed to show. Worth a real fix (check for a specific known consent-banner selector, or verify page state is unchanged after the click) before trusting this script's captures unattended.

### M — Homepage's "4 latest" portfolio cases are selected by `_id`, not recency — RESOLVED 2026-09-14

The sort now uses `publishedAt`; the homepage shows the four most recent cases.
The history below explains why `_publishedAt` must not come back.

`getLastFourPortfolioByLang` (`src/sanity/sanity.utils.ts`, feeds both the homepage's Portfolio section and `/about`'s `portfolioBlock`) sorts on `order(_publishedAt desc)` — Sanity's own system field, set only when a document goes through Studio's Publish action. Every portfolio document in this dataset was created directly via the API (same pattern this whole project uses), so `_publishedAt` is `null` on all of them. With the sort key null everywhere, GROQ falls back to a stable secondary order that — confirmed empirically against the live homepage on 2026-08-26 — is ascending `_id`. The result: the "4 latest" cases shown to every visitor are actually just the 4 with the lowest document IDs, which has no relationship to when the work was actually done or published. Publishing a new case doesn't reliably rotate the block either — a new doc's `_id` can sort anywhere in that ordering, so it may never surface there no matter how recent or good the work is (confirmed: the new Orzeł Realty case, `_id` starting with `p`, sorts after all 12 existing UUID-style ids and would not appear).

The archive page (`getPortfolioItemsByLang`) does **not** have this problem — it already sorts on the document's own `publishedAt` field, which every case has populated with a real, sensible value (verified across all 13 cases, none null). The fix for the homepage/`/about` block is a one-line query change (`_publishedAt` → `publishedAt` in that one `order()` clause) with no data cleanup needed. Not fixed as part of this task — reported for the owner to decide, along with whether curated selection (reviving `portfolioBlock.portfolioItems`, an already-built same-locale reference array that's fetched and silently ignored by `PortfolioBlockComponent.tsx`) would serve better than any automatic ordering for a homepage block that's really a sales decision. Note `portfolioBlock.portfolioItems` only covers `/about`'s block — the homepage's own `portfolioSection` (`homepage.ts`) has no equivalent field at all (just `pretitle`/`title`/`subtitle`); giving the homepage the same curation would mean adding a new field there, not just wiring up an existing one.

---

## 6. What NOT to Touch

These are deliberate, working solutions that look unusual but must stay:

### The `[...slug]` static path tree-builder
`generateStaticParams` in `src/app/[lang]/[...slug]/page.tsx` (lines 81–122) iterates parent-child documents in multiple passes to build correct nested slug arrays. The `while(added)` loop is intentional BFS. Do not replace it with a simpler flat approach — it breaks nested service routes (e.g., `services/web/frontend`).

### `dynamicParams = false` + `revalidate` on `[...slug]`
These work together: pages are generated at build time and ISR-refreshed. Removing `dynamicParams = false` would allow Next.js to attempt server-rendering unknown slugs, bypassing the content check. Removing `revalidate` would freeze pages at build-time permanently.

**The value is 86400, not 60, since 2026-09-15.** Sixty seconds, together with
uncached authenticated fetches, exceeded Vercel's free ISR-write and CPU limits
with almost no human traffic. Do not lower it to make edits appear faster:
edits already appear on publish through the webhook. Full story in §13.

### Sanity API CDN is off in production
It used to be on (`useCdn = NODE_ENV === "production"`). Now Next's data cache
sits in front of every query, so Sanity is only called when a page regenerates,
and regeneration happens right after a publish, which is exactly when the API
CDN can still return the old version and freeze it into the cache for a day.
Keep `useCdn: false` in the site client.

### Translation metadata GROQ pattern
```groq
"_translations": *[_type == "translation.metadata" && references(^._id)].translations[].value->{ slug }
```
This is the correct query shape for `@sanity/document-internationalization` v3. Do not "simplify" it.

### Admin route excluded from i18n middleware
The middleware `matcher` omits `/admin`. If you add it back, Sanity Studio redirects break.

### Cookie-consent-gated analytics in layout
`[lang]/layout.tsx` reads `cookies()` to gate `GoogleAnalyticsWrapper` and `MicrosoftClarity`. This is the GDPR consent implementation. Do not move analytics scripts outside this conditional.

### The `formDocument` prop pattern
`formDocument` (a `FormStandardDocument`) is fetched on every page that renders a modal or form, then passed down to `ModalFull` and footer forms. This is how multi-language form validation strings reach client components without a separate API call. Don't refactor this into a context/store without confirming SSR implications.

### Hardcoded content in `landingCtaBlock`, `benefitsBlock`, `workProcessBlock`, and `portfolioBlock`'s auto-fetch

Four singlepage builder blocks look editable in Sanity Studio but aren't, and this is **intentional**, not a bug:

- `landingCtaBlock` (44 uses) — the component only takes `lang`; all copy (title, description, button label) and the panel photo are hardcoded per-language inside `LandingCtaBlock.tsx`. The schema's `title` field is never read.
- `benefitsBlock` (44 uses) — the schema has a real `benefits[]` array (counting number/sign/title/description), but `BenefitsBlock.tsx` ignores it entirely and renders a hardcoded 4-stat array per language instead.
- `workProcessBlock` (38 uses) — the schema only has `title` (no field for steps at all); the 6 timeline steps and their copy are hardcoded per language in `WorkProcessBlockComponent.tsx`.
- `portfolioBlock` (3 uses, /about only) — the schema's `portfolioItems[]` reference array is fetched but never read; the component always shows the 4 most recent portfolio docs via `getLastFourPortfolioByLang`, same as the homepage's `Portfolio.tsx`.

**Why:** single source of truth across ~44 pages per block, without needing to keep dozens of documents in sync. **Do not** wire these Sanity fields through to "fix" this without an explicit request from the owner — editing their copy today means editing the component, not Studio. (Full block-by-block audit: `drafts/singlepage-block-audit.md`.)

### `reviewsFullBlock` with empty fields = homepage reviews, single source of truth

Unlike the four blocks above, `reviewsFullBlock`'s own Sanity fields (`pretitle`, `title`, `subtitle`, `reviews[]`) ARE read and rendered when present — this is a genuine content-optional fallback, not hardcoding. `getSinglePageByLang` (`src/sanity/sanity.utils.ts`) checks each `reviewsFullBlock` instance after fetching: if `reviews` is empty, it fetches the current locale's `homepage` `reviewsSection` and substitutes its `pretitle`/`title`/`subtitle`/`reviews` wholesale (mapping `reviewText` → the block's own `text` field). A block with its own reviews (e.g. the `/seo-for-law-firms` etalon) is never touched by the fallback. This means most landing pages can insert an empty `reviewsFullBlock` and automatically show the same real testimonials as the homepage, kept in sync from one place, while pages that need different testimonials can still fill in their own.

---

## 7. Summary & Improvement Priorities

**Overall health:** The codebase is production-quality for its primary purpose — a multilingual portfolio+blog site with Sanity CMS. The App Router usage is correct, ISR is in place, SEO metadata is thorough, and the server/client component split is well-considered. The main liabilities are accumulated dead code from a past real-estate phase and a few low-effort consistency gaps.

### Improvement list — status 2026-09-15

All five original items and both bonus items are done (see §5 C, A, B, E, G,
J, F). What remains open: typing `urlFor` (#D), merging the two portfolio
queries (#B, optional), the `tsparticles` v3 upgrade (#G), and the screenshot
script bugs (#L).

## 8. IndexNow Integration

Added 2026. Notifies Bing, Yandex, and other IndexNow participants that a
`singlepage`, `blog`, or `portfolio` document was published or changed — the
part of the index that feeds AI-assistant answers, since Google does not
participate in IndexNow. **It notifies; it does not guarantee indexation and
has no effect on rankings.** Don't let any future doc, comment, or copy near
this feature imply otherwise.

### Pieces

| Piece | Location |
|---|---|
| Key file | `src/app/indexnow-key.txt/route.ts` — serves `INDEXNOW_KEY` as plain text from an env var, nothing else |
| URL resolver | `src/lib/indexnow/resolveUrls.ts` — reuses `getAllPathsForLang` (the same nested-path resolver as the sitemap, `generateStaticParams`, and the page's own canonical URL) rather than a new URL builder |
| Submission helper | `src/lib/indexnow/submit.ts` — dedupes, batches at 10,000 URLs/request, logs the documented response code (200/202/400/403/422/429) |
| Webhook endpoint | `src/app/api/indexnow/webhook/route.ts` — validates a shared secret, **calls `revalidateTag("sanity", "max")` for any document type** (§13, §15), then resolves affected URLs and submits |
| One-off bulk script | `scripts/indexnow-bulk-submit.cjs` — sources its URL list from the live `/sitemap.xml`, not a reimplementation; run once by hand, not scheduled |

### Env vars

`INDEXNOW_KEY` and `INDEXNOW_WEBHOOK_SECRET` live in `.env.local` (gitignored)
and must be mirrored into Vercel's project env vars for production. Neither
value should ever appear in a report, log line, or commit message — treat
both like any other credential.

### Why the key file is a route handler, not a static file — and why it's at the root

The IndexNow standard is a static `<key>.txt` at the site root. This project
put it behind a route handler instead, for two reasons: (1)
`public/images/landing-cta-photo.jpg` was deleted wholesale by an unrelated
"cleanup" commit in August 2026 and had to be manually restored — `public/`
has already lost a file it needed once; (2) the standard naming convention
puts the raw key into a committed filename permanently, in git history, which
a route reading from an env var avoids entirely. Every submission includes
`keyLocation` pointing at it, per the IndexNow spec's "Option 2" verification.

**It must be at the site root, not nested under `/api/`.** The first version
of this route lived at `/api/indexnow/key.txt` and every real submission
came back 422. That wasn't a caching fluke — IndexNow's Option 2 scopes
validation to the key file's own path prefix ("a key file at `/catalog/`
can only validate URLs under `/catalog/`"). A key nested under
`/api/indexnow/` can never vouch for `/services/...`, `/blog/...`,
`/pl/...`, or any other real page. It has to sit at a path that's a prefix
of everything being submitted — for a whole-site claim, that's only the
root. The filename itself (`indexnow-key.txt`, not the key value) is still
free to be anything; only the location was ever the constraint.

### The noindex substitute — deliberate, not a gap

There is no per-document `noindex` field anywhere in this schema. Rather than
add one or skip the check, `resolveDocumentUrls` treats "does this locale
resolve to a real path via `getAllPathsForLang`" as the reachability guard: a
document that's unpublished, orphaned, or has a broken parent chain
structurally cannot produce a URL, so nothing unreachable can ever be
submitted. This is stronger than a flag, because it can't drift out of sync
with what's actually live. **If a real `noindex` field is ever added to the
schema, that's where the check belongs** — inside `resolveDocumentUrls`,
before a URL is added to the result set.

### Webhook configuration (done outside this repo, in manage.sanity.io)

- Trigger on `singlepage`, `blog`, `portfolio`; filter:
  `!(_id in path("drafts.**"))`. Without this filter every autosave fires a
  submission and the account looks like a spammer within a day.
- Projection sent as the payload body: `{ _id, _type, language, slug }`.
- Custom header: `Authorization: Bearer <INDEXNOW_WEBHOOK_SECRET>`.

This is also the first authenticated API route in the codebase — the
header-plus-env-var shared-secret pattern in `isAuthorized()`
(`src/app/api/indexnow/webhook/route.ts`) is written to be reusable by future
webhooks. It does not fix `api/email`'s lack of auth (#K) — that's a separate,
pre-existing gap this change happened to surface, not touch.

### Verifying a submission actually worked — check two layers, not one

`POST /api/indexnow/webhook` returning 200 means our own route accepted the
request, resolved URLs, and forwarded them. **It says nothing about whether
IndexNow accepted them.** That's a general pattern, not just an IndexNow
quirk: a success code from your own layer only confirms your own layer;
whatever's beyond it needs its own check. The two are separate here on
purpose — our 200 body carries a `results` array with IndexNow's *own*
response code inside it:

```json
{"submittedUrls": [...], "results": [{"status": 202, "urlCount": 2}]}
```

Read `results[].status`, not the HTTP status of the call to our endpoint.
This is exactly the gap that produced a false "it's working" earlier: the
webhook returned 200 while IndexNow itself was rejecting every URL with 422
(see the path-prefix bug above) — the 200 was real, it just wasn't the
check that mattered. Confirming the mechanism works means confirming the
*inner* status is 200/202, and separately, in Bing Webmaster Tools after a
day or two, that submitted URLs aren't coming back rejected.

## 9. Portfolio Cover Mockup Generator

`scripts/build-portfolio-cover.py` composites site screenshots into the
device mockup (desktop/laptop/tablet/phone) used on portfolio covers, using
the two prepared layers in `scripts/images/` (`mockup_back.png`,
`mockup_front.png`) and a per-case JSON config in `scripts/cover-configs/`.

**This is the only Python in the project — everything else here is
Node/Next.js.** It needs a real Python install (not the Windows Store stub
that ships on PATH by default) and Pillow, tracked in
`scripts/requirements.txt` (`python -m pip install -r
scripts/requirements.txt`). If the script errors on `import PIL` or `python`
isn't found at all, that's an environment gap, not a broken script — install
Python and the requirements file before assuming something's wrong with the
code itself.

## Build policy

- **NEVER run `npm run build` locally. No exceptions.** Vercel builds
  on every push; a local build buys nothing and actively breaks things.
  Owner's instruction, 2026-09-12.
- Why it breaks things: `next build` and `next dev` share the `.next`
  directory. Running a build while the dev server is up overwrites the
  chunks the dev server is serving, and every route then 500s with
  `MODULE_NOT_FOUND` from `webpack-runtime.js`. Happened 2026-09-12.
  Recovery is to stop the dev server, delete `.next`, and restart it.
- This supersedes an earlier rule that allowed a local build when the
  session touched schemas, types, or component structure. It does not.
- **The one exception: a separate git worktree** (own `node_modules` and
  `.next`, e.g. `D:/applications/bandziuk-next16`), and only when the owner
  approves it for that task — dependency or framework upgrades, where only a
  real `next build` catches the errors (§15). Serve it with
  `npx next start -p 3005`, never on 3000, and stop it afterwards.
- Use `next dev` for all in-session checks, including Playwright 
  screenshots.
- For type safety without a build, run `npx tsc --noEmit`. It is safe
  to run at any time and does not touch `.next`.
- Never leave orphaned node processes on port 3000 — always kill 
  the server you started.
- Verify against localhost, NOT against www.bandziuk.com. Every 
  request to the live site burns Vercel quota, so status-code, 
  canonical, hreflang and redirect checks are run against the dev 
  server on port 3000. Hitting production is the owner's call, and 
  only when the question genuinely cannot be answered locally 
  (e.g. confirming a deploy actually shipped) — then it is a 
  handful of requests, not a sweep. Owner's instruction, 
  2026-09-06.

## Git & deploy policy

- Do NOT commit and do NOT push unless the owner explicitly asks 
  in the current session. Leave all changes uncommitted in the 
  working tree.
- When the owner asks to commit: one commit for the session with a 
  descriptive message (or the structure the owner specifies).
- Pushing deploys to production via Vercel — deploy timing is 
  always the owner's call. Never push as a side effect of 
  "finishing" a task.
- `vercel.json` skips the build when nothing outside `drafts/`,
  `scripts/` and `CLAUDE.md` changed since the last successful
  deployment (`VERCEL_GIT_PREVIOUS_SHA`). Added 2026-09-18 after the
  daily deployment limit was hit: 8 of 11 pushes in two days changed
  no site code. Consequences: an empty commit no longer redeploys (use
  "Redeploy" in the Vercel dashboard), and if the previous SHA cannot
  be resolved the command exits non-zero, so Vercel builds as before.
  Still batch drafts-only commits with the next code change rather than
  pushing them alone.
- At the end of each session, include a short summary of the 
  uncommitted changes (files touched, one line what/why) so the 
  owner can decide when to commit and push.
- Reading repo state: ALWAYS use `git --no-optional-locks` for 
  inspection (`status`, `diff`, `log`). Plain `git status` and 
  `git diff` refresh the index and take `.git/index.lock` — and an 
  agent shell that cannot delete files (the Cowork device shell 
  can't) leaves that lock behind, after which every git command 
  the owner runs on Windows dies with "Unable to create 
  .git/index.lock: File exists". Happened 2026-09-06; the fix was 
  renaming the stale lock, since it couldn't be deleted.
- Never run mutating git commands (`add`, `commit`, `checkout`, 
  `stash`, `restore`) from an agent shell that lacks delete 
  permission: they all take the same lock and can strand it.

## Content policy

- Before proposing a NEW page for a query, check whether existing 
  pages already cover that topic — read their headings and body, 
  don't just check whether a URL with that slug exists. Absence of 
  a URL is not absence of coverage. Two pages answering one query 
  is the cannibalisation this site already suffers from 
  (`/pricing` vs the RU cost article: 9 697 impressions, 1 click).
  Happened 2026-09-06: a PL article on audit pricing was proposed 
  and dropped after finding the topic already covered by an H2 on 
  the service page AND a full H2 section in the SEO-cost article.
- When a page's headings promise an answer, the answer must be on 
  the page. Found the same day: the PL audit service page carries 
  the heading "Ile kosztuje audyt SEO?" and contains no price at 
  all — the figure lives only on /pl/cennik. That loses enquiries, 
  not rankings.

- **Search volume without a look at the results page misleads, and the biggest
  numbers mislead most.** Measured 2026-09-27 (`research/dataforseo/relocation-topic.md`):
  `immigration services` 5 400/mo is held by charities and legal-aid nonprofits
  ("where can I get free immigration help?"), `relocation assistance` 4 400 by
  state subsidy programmes ("what states will pay you to relocate?"),
  `relocation services` 2 900 by furniture movers, `immigration consultant`
  2 900 by LinkedIn profiles and Payscale salary pages. The one query in that
  niche with a buyer behind it, `golden visa` 6 600, is held by firms selling
  the service. Earlier examples of the same trap: `strona dla konsultanta` is a
  medical consultant, `сайт для консультанта` is a chat widget. **Before
  committing a page or an article to a keyword, read who holds the first page.**
- Keywords belong in subheadings, not only in body text. H2 and H3
  are the strongest on-page signal after the title, and they are
  what assistants quote when summarising a page. Generic headings
  ("The fix", "What changed", "Что дальше") waste that slot — each
  one should carry the term the section is about. Stated by the
  owner 2026-09-08 after a draft came back with 5 of 7 H2s carrying
  no target term.
- Every article about SEO is also about the new kinds of search: GEO, AEO, AI
  search, ChatGPT and Perplexity are named in the H1, headings, text, meta
  description and FAQ, unless the owner says otherwise. Articles do not name or
  link other companies (owner, 26.12.2026).

## 10. Entity identity graph (`src/lib/schema/identity.ts`)

Added 2026-09-12. **One file defines who this site is about, and everything
else references it by `@id`.** Do not declare an inline `Person` or
`Organization` anywhere else — that is the exact bug this replaced.

### Why it exists

A SERP check on `"Aliaksandr Bandziuk"` (Poland, depth 30) returned at least
five different entities sharing the surname: a rower (`worldrowing.com`), a
transport company (`DP-TRANS.PL`, three separate registry domains), a news item
about a namesake's detention, `Tatiana Bandziuk`, and — at position 7 — a
**different** developer's LinkedIn, while the site owner's own LinkedIn was
absent from the top 20. There is no knowledge panel for the name.

With the entity that ambiguous, an assistant asked "who should I hire" cannot
tell which Bandziuk builds websites, so it names someone whose entity is clean.
This is the best available explanation for the measured result: **named in 1 of
141 AI answers** (Google AI Mode 0/47, ChatGPT 0/47, Perplexity 1/47, plus 4
source-only citations). Full method and data: `drafts/ai-visibility-results-2026-09.md`.

### Shape

| Node | `@id` | Notes |
|---|---|---|
| `Person` | `/#person` | `jobTitle`, `knowsAbout`, `knowsLanguage`, `sameAs` |
| `ProfessionalService` | `/#organization` | `areaServed`, `logo`, `founder` → Person |
| `WebSite` | `/#website` | `publisher` → org |

Emitted once per page by `SchemaIdentity` from `[lang]/layout.tsx`.

### Rules

- **`SAME_AS` is the entity-merge signal.** Every new directory or social
  profile goes in that array. An incomplete list is the most common reason
  disambiguation fails.
- **The homepage Proof block keeps its own profile list.** It lives in Sanity
  (`homepage.proofSection.profiles`, one list per language) and is rendered
  with `rel="me"`, but nothing syncs it with `SAME_AS`. Adding or removing a
  profile means changing both. Found 2026-09-17: the deleted Wikidata item
  was gone from `SAME_AS` but still linked from all three homepages.
- `provider`, `author`, `publisher`, `mainEntity` reference `personRef()` /
  `orgRef()`. Never restate the object.
- A blog post by a guest author (name ≠ `PERSON_NAME`) still gets its own
  inline `Person`. Only the owner's posts reference the shared node.
- **Never emit a second node under an `@id` the identity graph owns.**
  `SchemaPortfolio` used to declare its own `WebSite` at `/#website` with
  different content, putting two conflicting definitions of one entity on the
  same page.
- `FAQPage` comes from `Accordion`, co-located with the visible questions.
  `SchemaBlogPost` must not also emit one — that produced two `FAQPage` blocks
  per article.

### Google Business Profile: a secondary source, not zero

This section went through two wrong versions, and both mistakes are worth
remembering.

1. The first AI-visibility draft claimed ChatGPT cites GBP listings, because it
   linked to Google Maps in 23 of 47 answers.
2. Checking the link shapes seemed to kill that: all 507 Maps links are
   `maps/search/<name>,+<city>`, constructed queries, and real listing links
   (`maps/place/`) number **zero**. The conclusion drawn — "a listing plays no
   part" — was published in the study.
3. **Corrected 2026-09-14.** The answer *text* tells a different story. In 3 of
   47 ChatGPT answers, all to location-bound questions (law-firm SEO in Warsaw,
   a developer in Cyprus, clinics targeting German patients), ChatGPT quoted
   listing data: `Open now · Marketing agency · 4.8 (28 reviews)`. The first
   run of the AI checker showed the same for a Warsaw query. The study was
   corrected in all three locales with a visible note.

What holds: a listing is not the main route into an answer (3 in 47), but for
city-bound questions it is read, and ratings and review counts are what gets
quoted. The owner's GBP verification was rejected (home address); re-applying
as a service-area business is worth doing, not optional.

**Lesson:** a link's shape shows what a model links to, not everything it
reads. Check the text before concluding a source is unused.

## 11. Free AI visibility checker (`/tools/ai-visibility-checker`)

Added 2026-09-14. A visitor enters a company, website, what they sell and an
email; the server asks ChatGPT and Perplexity three questions each through
DataForSEO and returns a report: named when a buyer asks who to hire, recognised
when asked about the company, own site cited.

### Pieces

| Piece | Location |
|---|---|
| Page (EN/PL/RU, same slug) | `src/app/[lang]/tools/ai-visibility-checker/page.tsx` |
| Form and report (client) | `src/app/components/tools/AiVisibilityChecker/` — all copy in `copy.ts` |
| API | `src/app/api/ai-check/route.ts` |
| Logic | `src/lib/aiCheck/` — `config`, `prompts`, `engines`, `analyze`, `store`, `notify` |
| Studio record | `aiVisibilityCheck` schema, read-only, hidden from "create new" |

### It is off by default, and that is the safety mechanism

Every check spends real money. The API returns 503 and the form renders
disabled unless **all** of these are set: `AI_CHECK_ENABLED=true`,
`DATAFORSEO_API_LOGIN`, `DATAFORSEO_API_PASSWORD`. While off, the page is
`noindex`. On Vercel, env changes need a redeploy; the page is static and reads
the flag at build time.

Optional: `AI_CHECK_DAILY_LIMIT` (default 20 reports / 24 h, all visitors),
`AI_CHECK_PER_EMAIL_LIMIT` (2), `AI_CHECK_PER_IP_LIMIT` (3), `AI_CHECK_IP_SALT`
(falls back to the Sanity token). Owner notification reuses `EMAIL_USER` /
`EMAIL_PASSWORD`.

**Putting DataForSEO credentials into Vercel is the owner's decision.** They
asked on 2026-09-11 not to mirror them. A sub-account or a key with a hard
budget cap is the safer way to reverse that.

### Cost, measured

One report = 6 live answers, **$0.107** in the end-to-end test (ChatGPT live
≈ $0.03 per answer, Perplexity ≈ $0.006). The default daily limit caps spend at
about $2.14 a day. ChatGPT's `task_post` is a third of the price but
asynchronous, unusable for a visitor waiting on the page.

### Rules

- Limits are counted from `aiVisibilityCheck` documents in the last 24 h, read
  through a **non-CDN** client. The record is created before any engine call,
  so parallel requests see each other. Do not edit or duplicate these
  documents in Studio; that changes who gets blocked.
- "Named" counts **only** on the recommendation question. The other two prompts
  contain the company name and assistants repeat it even when they found
  nothing, so counting them reports visibility that does not exist.
- IPs are stored only as a salted SHA-256 hash.
- Protection today is a honeypot, consent, validation and the limits. A captcha
  (e.g. Cloudflare Turnstile) is recommended before promoting the page; it
  needs keys from the owner.

## 12. Images are resized by Sanity, not Vercel

Added 2026-09-15 at the owner's request, to stop spending Vercel's image
optimisation quota. `next.config.mjs` sets `images.loader: 'custom'` with
`src/lib/images/sanityLoader.ts`, so **no image goes through `/_next/image`**.

### How it works

- `cdn.sanity.io/images/...` URLs get `w`, `q`, `auto=format` (WebP or AVIF by
  browser support) and `fit=max` (never upscales). Crop and hotspot params that
  `urlFor()` added are kept; a baked-in `.width()` is overridden by the srcset.
- Everything else is returned untouched: Sanity `files/` URLs (not
  transformable), local `/public` paths (`?w=` appended only so srcset entries
  differ), other hosts.
- SVGs pass through unchanged: Sanity serves an SVG as SVG even with params.

Measured on the dev server, five pages at two widths: image weight
**7.9 MB → 3.7 MB**; the homepage on mobile **1.56 MB → 0.28 MB**. The single
biggest cause was three homepage icons marked `unoptimized` (up to 357 KB each,
shown at ~70 px; 11 KB now).

### Rules

- **Do not add `unoptimized` to a Sanity raster image.** It skips the loader and
  ships the original file. The one remaining use is a 2 KB `files/` PNG.
- **`fill` images need a real `sizes`**, or the browser picks a
  viewport-wide candidate for a small card.
- **Do not switch back to the default loader** without the owner: that returns
  every image to Vercel's quota.
- A picture uploaded to Sanity as a *file* cannot be resized. Re-upload it as an
  *image* asset if it needs optimising (done for the review avatar placeholder).
- Deliberate raw `<img>` tags: the footer world map in `Contacts.tsx` (indexed
  PNG; WebP is larger, 99 KB vs 73 KB, so it stays the original, lazy-loaded
  with dimensions) and `files/[slug]/page.tsx` (arbitrary uploaded files).
- Sanity's own CDN bandwidth now carries the image traffic instead. It is a
  different, larger allowance than Vercel's transformation count, but it is not
  unlimited.

## 13. Caching: a day by default, refreshed on publish

Changed 2026-09-15 after Vercel's free limits were exceeded with almost no
human traffic: **ISR Writes 254K / 200K** and **Fluid Active CPU 4h33m / 4h**.

### What was wrong

Production response headers showed two separate problems:

| Route | Header before | Meaning |
|---|---|---|
| `/`, `/[lang]`, blog posts, `/portfolio` | `private, no-store`, `X-Vercel-Cache: MISS` on every request | rendered from scratch for every visitor and every bot |
| `[...slug]` service pages | `STALE` / `HIT` | cached, but regenerated for any request more than 60 s after the last one |

**There were two causes, and the first fix only removed one.** After the
wrapper below shipped, production still answered `MISS` with `no-store` for the
homepage, blog posts and the portfolio, while service pages were cached. The
pattern matched exactly: cached routes were the ones exporting
`generateStaticParams`. **In Next.js 14 a page under the dynamic `[lang]`
segment without `generateStaticParams` is rendered on every request and never
cached**, however its fetches are configured. All five such pages now export
one (`getStaticSlugParams` supplies blog and portfolio slugs). Any new page
under `[lang]` needs one too.

The cause of the first: the Sanity client sends an `Authorization` header (the
token is required, §3), and **Next.js 14 does not cache a fetch with an
Authorization header unless the fetch or the segment sets an explicit cache
lifetime**. One such fetch makes the whole route dynamic. `[...slug]` escaped
only because it exported `revalidate = 60` at segment level. The second was
that 60-second lifetime itself: every bot pass over ~500 pages rewrote them.

### What it is now

- `src/sanity/sanity.client.ts` wraps `fetch`: every query gets
  `next: { revalidate: 86400, tags: ["sanity"] }`. `{ cache: "no-store" }` is
  passed through untouched, for the webhook's own URL lookup.
- Every page under `[lang]` exports `generateStaticParams` (languages, or
  language + slug). `dynamicParams` stays true for blog and portfolio, so a post
  published after a build renders once on first visit and is then cached.
- `[lang]/layout.tsx` and `[...slug]/page.tsx` export `revalidate = 86400`.
  These must be literals; keep them equal to `SANITY_REVALIDATE_SECONDS`.
- `/api/indexnow/webhook` calls `revalidateTag("sanity", "max")` for **every**
  document type, before the IndexNow logic. A publish marks the whole site stale:
  the first request to a page after it gets the old version and triggers
  regeneration, every later request gets the new one. Never `{ expire: 0 }` (§15).
- `useCdn: false` (§6).
- `robots.ts` disallows SEO-tool crawlers (Ahrefs, Semrush, MJ12, DotBot,
  DataForSeoBot and others). Search engines, AI crawlers and link-preview bots
  (`facebookexternalhit`, LinkedInBot, WhatsApp) stay allowed on purpose.

Verified on the dev server: fetch-cache entries carry the tag and the 86400
lifetime, a repeat request leaves them untouched, and a webhook call makes the
next request refetch from Sanity.

### Rules

- **Never call Sanity with the raw `createClient` result from a page or
  component.** Always go through `client` from `sanity.client.ts`, or the route
  goes dynamic again. The only exceptions are scripts and `src/lib/aiCheck`,
  which need uncached writes.
- **Content edited through the API or Studio appears on publish.** If it does
  not, the webhook did not fire. Refresh by hand:
  `POST /api/indexnow/webhook`, header `Authorization: Bearer <INDEXNOW_WEBHOOK_SECRET>`,
  body `{"_id":"manual","_type":"manual"}`.
- The webhook in manage.sanity.io triggers on `singlepage`, `blog`, `portfolio`
  only. Edits to `homepage`, `header`, `footer`, `formStandardDocument`,
  `blogPage` or `portfolioPage` wait up to a day, or need the manual call above.
  Widening the webhook filter fixes that (keep excluding drafts and
  `aiVisibilityCheck`).
- After a deploy, confirm with a handful of requests that `/`, a blog post and
  `/portfolio` answer `X-Vercel-Cache: HIT` or `STALE` on a repeat request, not
  `MISS` with `no-store`.

## 14. Homepage sections (rebuilt September 2026)

Order in `src/app/[lang]/page.tsx`: Hero, Proof, About, Services, Problems,
DesignCode, CaseStudy, Portfolio, Compare, WorkProcess, Reviews, FAQ, Pricing,
then the footer contact block. Copy for EN, RU and PL was written from separate
keyword research per language (`drafts/homepage-*-research-2026-09.md`), not
translated.

- **New sections render nothing until their Sanity field is filled**
  (`proofSection`, `designSection`, `caseSection`, `compareSection`). Services
  falls back to the old `serviceItems` cards and About to `description` when
  `pillars` / `paragraphs` are empty, so a language can be migrated on its own.
- **Animated figures stay server-rendered.** `ScrambleOnView` only rewrites the
  text nodes of markup rendered on the server; never pass it data as props.
- **Decimal commas.** RU and PL write "16,7"; `Proof` parses values with the
  comma replaced. Keep that when adding charts.
- **FAQ heading bug, fixed.** `FaqHomepage` used to render only the bare
  pretitle whenever one was set, so the homepage FAQ had no H2 in any language.
- **The contact block is the footer document**, shared by every page of a
  language: changing its heading changes it site-wide.
- **Russian copy:** the owner's surname is "Бандюк"; do not write "частный";
  cover both "раскрутка" and "продвижение"; no Yandex. Polish prices are in PLN.

## 15. Next.js 16 (migrated from 14, September 2026)

Done in a separate worktree, verified with a real build: 457 static pages, all
444 sitemap URLs 200, redirects 308, canonicals and hreflang unchanged, JSON-LD
still in the server HTML, no page errors in the browser, client-side navigation
without full reloads. Homepage JS 497 → 441 KiB, unused JS 240 → 135 KiB, the
PageSpeed "Legacy JavaScript" warning is gone.

### Rules that changed

- **`params` and `searchParams` are Promises.** Pages and layouts take `props`
  and `await props.params`. `generateStaticParams` still returns plain objects.
- **`src/proxy.ts`, not `middleware.ts`.** Same matcher, same next-intl setup.
- **`revalidateTag("sanity", "max")` — never `{ expire: 0 }`.** Found in the
  migration test: `expire: 0` deletes the cached pages, and every route with
  `dynamicParams = false` (`[...slug]`, the AI checker) then answers 404
  (`NoFallbackError`) until the next deploy — one publish would take down every
  service page. With `"max"` the first request after a publish gets the old
  page and regenerates it with fresh Sanity data (checked against GROQ `now()`).
- **`next/dynamic` with `ssr: false` only inside a Client Component.** In a server
  component it is a build error that `tsc` does not catch. Use the wrappers
  `ParticlesBackgroundLazy` and `MapContactLazy`.
- **No `next-sanity` root imports in site code.** The root entry pulls
  live-preview code and the whole client into every page's bundle. Use
  `@sanity/client`, `import groq from "groq"`, `@portabletext/react`,
  `createImageUrlBuilder` from `@sanity/image-url`. Only Studio imports
  `next-sanity/studio`.
- **`NextRequest.ip` is gone.** The form guard reads `x-forwarded-for`, then
  `x-real-ip`.
- **Polyfills are aliased to an empty file** (`turbopack.resolveAlias` in
  `next.config.mjs`, `src/lib/empty-polyfills.js`). After every Next upgrade,
  check that `node_modules/next/dist/client/app-globals.js` still requires
  `../build/polyfills/polyfill-module`, and after a build that no chunk in
  `.next/static/chunks` contains `"trimStart"in String.prototype`.
- **`next build` no longer lints.** Run `npm run lint` yourself. Four React
  Compiler rules (`set-state-in-effect`, `refs`, `immutability`,
  `static-components`) are warnings: they flag working code here.
- **Particles start from our own effect, not the `react-tsparticles` component.**
  Its v2 class runs twice under React 19 StrictMode (dev) and crashed the
  animation loop ("reading `position`"). `ParticlesBackground` loads the
  engine once and destroys its container on unmount. `react-tsparticles` is
  no longer imported; remove it with the tsparticles v3 upgrade.
- `react-icons` is pinned to 5.5.0: 5.7 removed `SiAdobephotoshop`, used by
  `PortfolioTechnologies`.

### Known and harmless

- Some segment prefetches (`/services?_rsc=…` for a segment of another route)
  answer 404 in the console. The router drops them; navigation works.
- Studio on any new origin (`localhost:3005`, Vercel previews) shows "This
  Studio isn't connected": add the origin to CORS in manage.sanity.io.
- Still open, separate tasks: swiper 14 and nodemailer 10 (security advisories),
  tsparticles v3.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 16. PageSpeed: what keeps the mobile score up (September 2026)

Mobile Lighthouse, locally with CPU slowdown 2 (calibrated to PageSpeed's
machines; this laptop's benchmark index is ~700): homepage 37 → ~90, service
page 39 → ~90, blog post ~85; accessibility 100. Measure with
`research/next16/measure.sh` in the worktree, median of 3 runs.

**How Lighthouse scores LCP here.** The H1 paints at first paint (~0.6 s). The
simulated LCP is when everything *requested before that paint* would finish on
a slow 4G link: scripts, fonts and non-low-priority images. So LCP is decided
by bytes requested early, not by when the H1 appears. Every rule below follows
from that.

- **Nothing optional before the first paint.** `src/lib/defer.ts`:
  `afterInteraction` (GA, Clarity: first scroll/tap/key or 4 s after load) and
  `afterLoadIdle` (Lenis, particles: 1.5 s after load, then idle). `load` can
  fire before the first paint, hence the delay.
- **Fonts are not preloaded** (`preload: false`, `display: "swap"` in
  `[lang]/layout.tsx`). Preloads went onto the H1's path.
- **`FadeInOnScroll` is CSS and leaves on-screen blocks alone.** The
  framer-motion version hid the whole page after hydration and re-showed it.
  Do not bring framer-motion back into anything that renders on page load; it
  now lives only in the lazily loaded contact dialog.
- **Heavy client widgets load when needed:** the contact dialog on first open
  (warmed on hover/focus of `ModalButton`), the footer form and in-page form
  blocks (`FormFullOnView`, `FormBlockOnView`, which still server-render the
  block's H2), the reviews Swiper (`SliderReviewsOnView`, all reviews stay in
  the HTML). Swiper autoplay runs only while the slider is visible.
- **Client components import `urlFor` from `@/sanity/imageUrl`,** never from
  `sanity.client.ts`: that pulled the whole Sanity client into the browser.
- **Particles use `tsparticles-basic` + the twinkle updater,** not `loadFull`
  (a single 0.5 s task).
- **Images:** no `priority` below the fold (portfolio cards had it); a
  `fill` or oversized image needs a real `sizes` (the loader logo in
  `loading.tsx` was fetched at 1920 px).
- **The cookie banner is server-rendered** so it is in the first paint (a late
  banner cost Speed Index). An inline script in `<head>` hides it for returning
  visitors before paint; the buttons are a small client component. Its
  constants live in `consent.ts`, not in a `"use client"` module.
  **A class set imperatively on `<html>` does not survive a client-side
  navigation between languages** (fixed 2026-09-23): switching language
  re-renders the `[lang]` layout, React rewrites the attributes of `<html>`,
  and the `cookie-consent-set` class goes with them — the head script only runs
  on a full document load, so the banner came back on every switch and stayed
  until the next hard reload, however many times the visitor had accepted.
  `CookieConsentButtons` re-applies the class on mount, in a layout effect so
  nothing flashes. Anything else that keeps state in a class on `<html>` needs
  the same treatment (Lenis already re-adds its own).
- **`LocaleSwitcher` uses a plain `<a>`, not `next/link`** (2026-09-27). A
  client-side navigation across the `[lang]` segment makes React rebuild that
  layout, including the inline consent script in `<head>`, and React then logs
  "Encountered a script tag while rendering React component" on every language
  switch. The message is development-only — it exists only in
  `react-dom-client.development.js` — but the full load also guarantees the
  right `lang` attribute and a clean state for a rare action. Do not convert it
  back to `next/link`. Moving the script out of the `[lang]` layout is the only
  other fix and it costs the server-rendered `lang`, because the root layout
  cannot know the language without `headers()`, which would make every page
  dynamic (§13).
- **`--text-tertiary` is #84848d** (≥4.5:1 on every dark background).
- `experimental.inlineCss` was tried and made the service page slower. Off.

**Also fixed on the way:** any path with a dot skips the proxy and reached
`[lang]` as a language: `/llms.txt` answered 500 in production. Every page
under `[lang]` now calls `assertLocale()` right after awaiting params (the
layout check alone lost the race to the page and still gave 500), and
`src/app/llms.txt/route.ts` serves an llmstxt.org file built from Sanity.

**Still open:** JetBrains Mono (31 KB) is requested before first paint for the
eyebrow labels; a system monospace stack measured +2-3 points and half the
homepage CLS (owner's design call). Blog posts occasionally show CLS ~0.12
from the `loading.tsx` fallback swap (§5 J explains why that boundary stays).

## 17. Temporary sitemap of old addresses (`/sitemap-old.xml`)

Added 21 September 2026, **to be removed in late November 2026** together with
its entry in Search Console.

Pages moved to nested URLs on 7–9 September (`/pl/oferty/…`, `/ru/uslugi/…`,
`/services/…`), and internal links to the old addresses were fixed only on
16 September. The GSC export of 20 September (`drafts/gsc-20-09/`) showed the
result: 69 pages "discovered, currently not indexed", 40 of them post-move
URLs, and Google keeping old addresses as canonical (`/pl/lokalizacje/…` over
`/pl/oferty/lokalizacje/…`). Nothing was broken: every old URL answers 308 in
one hop, the main sitemap lists only new URLs, and all 69 pages have three or
more inbound internal links. Google had simply not recrawled the old URLs.

`src/app/sitemap-old.xml/route.ts` lists every old address so Googlebot
revisits it, meets the redirect and moves its signals — Google's own advice
for a site move. It reads the same sources as the redirects: flat → nested
from `getAllPathsForLang`, and `STATIC_REDIRECTS`, which now lives in
`src/lib/redirects/staticRedirects.mjs` and is imported by `next.config.mjs`.

Rules:

- **Every URL in it must redirect.** Verified on 21 September: 177 URLs, all
  308. A URL that serves a page does not belong in this file. 179 since
  26 September (`/en` and one orphan blog URL, both redirecting).
- **A locale-prefixed redirect needs that language's own slug.** Two entries
  sent `/pl/blog/build-and-optimize-…` and its RU twin to
  `/<lang>/portfolio/<the English slug>`, which is a 404 page (200 + noindex),
  so an indexed URL led nowhere. Blog and portfolio slugs are translated; read
  the slug for that language out of Sanity instead of prefixing the EN one.
  Found in the Search Console export of 2026-09-24, fixed 2026-09-26.
- **`/en/...` must answer 308, and does so only because a config redirect says
  so.** next-intl answers the redundant default-locale prefix with a temporary
  307, which keeps the old URL in Google's index and consolidates nothing.
  `/en` → `/` and `/en/:path*` → `/:path*` are in `STATIC_REDIRECTS`; a
  redirect declared there runs before the proxy. Do not remove them expecting
  next-intl to cover it.
- After a change to the redirect list, re-check that **every literal source's
  destination answers 200 and is indexable** — a destination that serves the
  404 page returns 200 with `noindex`, so a status check alone misses it.
  Note `next dev` only reloads `staticRedirects.mjs` when `next.config.mjs`
  itself changes; `touch next.config.mjs` to make the running server re-read it.
- **Do not move pages again while it is live.** A second restructure restarts
  the process; the market-page merge proposed the same day was dropped for
  this reason.
- Remove it when the "Discovered — currently not indexed" count has fallen
  back and the old URLs no longer show in the index.
- The analyser `scripts/analyze-link-graph.cjs` reported three "unresolved"
  PL links that day (`/pl/oferty/lokacii`); the documents and the rendered
  pages carry the right hrefs. Check the rendered page before fixing what the
  analyser lists.

## 18. Free llms.txt generator (`/tools/llms-txt-generator`) and the sitemap trap

Added October 2026. A visitor enters a site address; the server reads that
site's sitemap only — it never crawls the pages — groups the URLs into sections
and returns a valid llms.txt to edit and download. Nothing is stored. Pieces:
`src/app/[lang]/tools/llms-txt-generator/page.tsx`, the client in
`src/app/components/tools/LlmsTxtGenerator/` (all copy in `copy.ts`),
`src/app/api/llms-txt/route.ts` and `src/lib/llmsTxt/generate.ts`. Guards on the
route: same-origin, 4 KB body, `isPrivateHost()`, 6 s timeout, 2 MB cap, 12 per
IP and 120 per instance per 10 min, 3 child sitemaps, 1000 URLs.

Unlike the AI checker (§11) it costs nothing to run and is indexable. One slug
for all three locales, and title and H1 carry `llms.txt generator` in each.

**A code-only route is not in the sitemap unless you put it there.**
`/api/sitemap` is built from Sanity documents, so a page that exists only as
code cannot appear by itself. The generator shipped indexable, with a correct
canonical, answering 200 — and was absent from the sitemap with exactly one
inbound internal link for about two weeks. Found 2026-10-13. Add such a route to
`CODE_PAGES` in `src/app/api/sitemap/route.ts`; entries there carry their own
`lastmod`, because the fallback is "the newest date on the site", which would
move a static tool page every time a post is published. Do **not** add
`/tools/ai-visibility-checker`: it is `noindex` while disabled.

A new page also needs internal links, which no amount of sitemap entries
replaces. The generator now has the footer "Resources" column in all three
languages (sitewide), the article in each locale, and the article links back.
`scripts/link-llms-generator.cjs` records the three in-body links that were
added; `scripts/build-nav.cjs` owns the footer.

### Header mega menu and footer (28.10.2026)

- `MegaNav` (server) renders the whole menu from `header.megaMenu`: items of kind `mega` (columns with icons, links with an optional tag link such as «SEO» / «strony»), `cases` (projects + promo card), `list` (small dropdown) and `link`. One DOM for desktop (full-width panels under the fixed header, opened by CSS `:hover` / `:focus-within`) and for phones (<1024px: slide-in panel with 0fr→1fr accordions). `NavController` (client, no children) handles clicks, the burger, Escape and focus.
- Footer (server) renders `footer.footerColumns` plus the brand block (`aboutText`, `phone`, `whatsappNumber`, `ctaLabel`); columns fold into accordions below 768px.
- Header links are plain server-rendered `<a>` (`NavLink.tsx`), never `next/link`: that is a client component, so the browser hydrated ~190 links one by one and prefetched menu pages in the background. The links are still copied into the page data (RSC payload), as all server markup is; `<a>` does not change that. `NavController` catches the click on `a[data-nav-link]` and calls `router.push` (Ctrl/Shift/middle click stay with the browser), and prefetches on hover or focus. Only the language switcher and the contact button are client components there.
- The seventh top item «Инструменты» / Narzędzia / Tools (26.12.2026) is a `list` built from `TOOLS` in `build-nav.cjs`; a tool appears there once it is in the sitemap. Russian sets the width limit: at 1024px about 45px are left between the logo and the menu, so an eighth item does not fit.
- `scripts/build-nav.cjs` fills both in EN/PL/RU: every page is named by one slug, translated through translation.metadata and checked against the sitemap (`--base https://www.bandziuk.com` for pages the local sitemap cache has not seen yet). Links are stored as full paths with the language prefix. Everything stays editable in /admin.
- A fold's direct child must carry no padding (it shows as a sliver while folded); put spacing on its last child instead.

**Two parity gaps surfaced while doing it, and both are worth checking for on
any multilingual addition:** the Polish and Russian twins of a translated
article carried no body links at all while the English one did, and the Russian
AI-readiness service page was missing a sentence its EN and PL versions both
had. A translated set does not stay in sync by itself.

### New landing pages: keyword research first (2026-10-22)

Every SEO landing page, for every niche, also covers visibility in AI search
(GEO, AEO, Google AI Overviews, ChatGPT/Perplexity answers): a dedicated H2
section with the niche name in it, plus a link to that language's AI service
page — `/services/ai-ready-seo-and-geo-optimization`,
`/pl/oferty/pozycjonowanie-w-ai-i-chatgpt`, `/ru/uslugi/ai-seo-i-geo-optimizaciya`.
Owner's rule, 2026-10-22. Wording comes from the AI-search semantic core
(`research/pseo/page-core/ai-search.md`).

Before writing any new pSEO page, collect its semantic core unless it already
exists: `node scripts/dataforseo/pseo-page-core.cjs --topic <slug>` (seeds are
set per topic inside the script; needs network, so run it on the developer
machine). The report `research/pseo/page-core/<slug>.md` is the source for
H2/H3, FAQ and meta. Phrases it marks as belonging to the development or SEO
page are not targeted. Languages are decided per topic from the same report,
by the owner's threshold: a language version is made when that language has at
least one on-topic query of 5+/mo that no existing page owns (in practice 10+,
the source's smallest non-zero figure). Phrases owned by another page (e.g.
"strona dla restauracji" -> the PL development page) do not count.

A page created in Sanity 404s on a running `npm run dev` until the dev server
is restarted with `.next` removed: `[...slug]` has `dynamicParams = false`, and
`revalidate = 86400` makes the `generateStaticParams` fetch land in the Next
data cache (`.next/cache`) for a day. Because `src/app/layout.tsx` renders no
`<html>`/`<body>`, that 404 shows up in dev as "Missing <html> and <body> tags
in the root layout". Production is unaffected: every deploy rebuilds the list.

### Landing page layout "variant A" (2026-10): offerListBlock, portfolioPickBlock, quoteFormBlock, guide text, stickyCta

New pSEO landing pages use this order after the hero: `offerListBlock` → `portfolioPickBlock` → `quoteFormBlock` → `textContent` with `layout: "guide"` → `faqBlock` → a short closing `textContent`. Do not put `benefitsBlock` (hardcoded stats) at the top of these pages.

- `offerListBlock` — "What you get": rows (icon from `iconOptions.ts`, title, one line) and up to 3 price cards. Content IS read from Sanity (unlike `benefitsBlock`). Rendered banded (in `WRAPPER_BANDED_TYPES`). Prices must be ones the site already states.
- `singlepage.heroLayout = "landing"` — `LandingHero` instead of the photo hero: left-aligned breadcrumbs, H1, excerpt, `heroChips` (≤3, first highlighted), the usual two buttons; desktop shows a phone sketch with `heroPhonePoints` (≤4 numbered labels). Needs no `previewImage`.
- `portfolioPickBlock` — a slider of hand-picked portfolio references (desktop 3 per view with arrows, phone 1 with dots; native scroll-snap underneath, arrows use `scrollTo`, never a smooth `scrollBy`, which Chrome drops on snap rows). Card tags come from the project: `portfolio.cardTags` (≤3, first highlighted, only facts from the case's Results), else its services. `portfolioBlock` is untouched and still shows the latest four (see above).
- `quoteFormBlock` — name, email, one context field (sent as `message`), consent; uses FormMinimalBlockComponent's field classes so it looks like every other form. Plain React state, no Formik. `/api/email` requires name + valid email, so the context field cannot replace email. Sends `formName: "Landing page quote form"`, which `/api/email` adds as a `Form:` line and to the subject.
- A/B test of that form (2026-10): `quoteFormBlock.formVariant` = `auto` (default) | `short` | `quiz`. `auto` splits 50/50 by page — a hash of the page `_id` in `QuoteFormBlock.armFor`, so a page always shows the same arm and stays one static page. `quiz` = `quizQuestions` (2–3 questions, 2–5 answers, tap-to-answer radio chips) first, then the short form; answers go into the message as "Question: answer" lines and `formName` becomes "Landing page quiz form". A quiz without usable questions falls back to `short`. GA4 events, all with `form_variant`: `form_view` (40% in view, once), `form_step_complete` (quiz step 1), `form_submission_success`. To see the other arm on localhost, set `formVariant` to `short` or `quiz` in the fixture temporarily.
- `textContent.layout = "guide"` — `GuideTextContent` splits the content at each H2: desktop shows `TableOfContents` beside the text, every section open; phones show the first section open, the rest collapsed. Closed bodies are `display:none` on phones only — the text is always in the HTML. H2 ids use `slugifyHeading`, same as blog TOC anchors.
- `singlepage.stickyCta` — phones get `StickyCtaBar` (Get a quote → the contact modal, WhatsApp) instead of `FloatingWhatsAppButton`, after scrolling 60% of a screen.
- Icons added to `Icon.tsx` + `iconOptions.ts`: smartphone, utensils, image, palette, pencil, languages, calendar-check, camera.

Local review of unpublished pages (since 2026-10-22; the old `/dev-preview/<fixture>` route is removed): a page written as a fixture in `src/dev-fixtures/<slug>.<lang>.ts` and listed in `src/dev-fixtures/registry.ts` opens on `npm run dev` at its real address, e.g. `http://localhost:3000/restaurant-seo`. `[...slug]/page.tsx` (`loadPage`) falls back to the fixture only when Sanity has no page for that slug, and `generateStaticParams` adds fixture slugs only outside production, so nothing leaks to Vercel. The fixture gets the `_id` the create script will use, so the A/B form arm on localhost matches the live one. Never use a test draft in Sanity instead: the client has no `perspective`, and with apiVersion 2023-10-16 drafts are read too, so a test draft would appear on the live site and in the sitemap. `node scripts/fixture-to-md.cjs <slug>.<lang> drafts/pseo/<slug>-<LANG>.md` renders the same fixture as a Markdown draft for review. To publish, `node scripts/create-landing.cjs --fixtures <slug>.en,<slug>.pl,<slug>.ru` (dry run; `--apply` writes, `--offline` checks without Sanity) creates every language version and the `translation.metadata` link in one transaction, resolving portfolio picks (EN slugs) to each language's case through translation.metadata and the quote form to that language's formStandardDocument. A redeploy is needed afterwards. Then link every new landing from the services hub (`/services`, `/pl/oferty`, `/ru/uslugi`): its `relatedServicesBlock` sections («Website development by industry», «SEO for industries» and their PL/RU twins) are the only menu-side path to the root-level industry pages, so a page left out of them has no internal links but its own siblings (example: `scripts/apply-restaurant-hub-links.cjs`). Links inside landing texts use the target's real path: the Warsaw pages live under `/pl/oferty/` and `/ru/uslugi/`, a root path only works through a redirect.

New `singlepage` documents are only reachable after a redeploy: `[...slug]` has `dynamicParams = false`, and its params come from the build. When no code changed, an empty commit does not build (Ignored Build Step in `vercel.json`): change the trigger file instead — `date > .redeploy && git add .redeploy && git commit -m "redeploy: new pages" && git push` — or use Redeploy in the Vercel dashboard.

Landing fixtures (since 2026-10-23) also take `parentPath` (e.g. `["services"]`, `["oferty"]`, `["uslugi"]`) with `pageType: "service"` — the page is nested under that hub like the other service pages, and `create-landing.cjs` resolves the parent per language — and `heroVisual: "photo"` with `heroPhoto` (image + alt) to show a photo instead of the phone sketch on the right of the landing hero (desktop only; schema fields «Hero right side» / «Hero photo»). The AI SEO consultant pages use the owner's transparent-background portrait from the About page.

## 19. SEO ROI calculator (`/tools/seo-roi-calculator`)

Added 2026-12-25. Two steps of questions about the visitor's business, then the
month SEO pays off, with a slider of new customers a month. Runs entirely in the
browser, costs nothing.

Owner's rules for it (25.12.2026), do not undo them:

- **It always names a payback month.** No "does not pay off", no one-year limit.
  The slider starts at the number of customers that returns the money by month
  18 and covers the full fee with a margin, so every position has an answer.
- **12 months of work, then support** (26.12.2026): €800 / 3500 zł a month for
  the first 12 months, then €150 / 600 zł. Clients pay nothing or €100-200 after
  the main work. The number of customers stays level after year one; growth from
  continued work is not counted, and the page says so. The visitor is never asked
  how long to work. The same model as in the article `/blog/seo-roi`: change the
  numbers in both places. The main line still divides by the full first-year fee.
- **The payback month is never the main line** (26.12.2026): a month in large
  type reads as "wait half a year" and people leave. The main line is how few
  customers pay for SEO; the month is a point on the timeline under it.
- **One service:** monthly SEO and GEO. No audit, one-off work, landing page or
  setup package among the results.
- **No question about the budget:** everyone picks the lowest sum.
- **No paid data.** The owner will not pay per calculation, so no DataForSEO or
  other paid API calls from this page.
- Error texts are `position: absolute` in the place of the hint under the
  question, so the form does not jump. One line at 320px.
- The lists are our own (`SelectField.tsx`), not `<select>`: the same look in
  every browser. Checked with mouse and keyboard in Chromium, Firefox 162 and
  WebKitGTK 2.52, and so is the slider.

How it is built:

- Model: `src/lib/seoRoi/calc.ts`. The pace of new customers depends on who ranks
  highest in Google (local firms, the whole country, big brands): first customers
  in month 3-4, the full number from month 6, 8 or 11. Repeat orders are counted
  for 12 months after the first one. The pace rests on the site's own figures and
  published studies, but it is an assumption; the page says so. Sources: project
  doc `claude/seo-calculator-research-2026-12-25.md`.
- Answers are lists of ranges (`options.ts`); three questions also take an exact
  number. There is no "none" answer. Do not ask for total revenue and total costs
  in ranges: the profit is then a difference of two rough sums.
- Widget copy: `src/app/components/tools/SeoRoiCalculator/copy.ts`; page texts
  (meta, H1, FAQ): `pageCopy.ts`, kept out of the browser bundle. Prices are in
  `copy.ts` (`prices`) **and** written out in its texts: change both.
- The answers go with the enquiry apart from the message field:
  `openModal(message, attached, note)` → `ModalContext` → `FormFull` adds
  `attached` to the message on submit and shows `note` under the field. The
  dialog remounts the form by `key` when opened with other content. Analytics
  gets only the event names, never the figures.
- Texts that follow the slider have a fixed height from 1024px up, in lines of
  each text. Without it both columns jumped while the slider moved.
- `<main data-page-type="tool">` removes the top margin of the contacts block
  (`Contacts.module.scss`), so the gap before it equals the gaps between sections.
- Lenis takes the mouse wheel on the whole site: anything that scrolls inside
  itself (the open list) needs `data-lenis-prevent`.
- Animations here use `animation-fill-mode: backwards` only. One that keeps
  filling forwards makes its element a stacking context, and the open list of a
  field is then painted under the fields below it.
- The question next to a field is not a control: only the field opens the list.
