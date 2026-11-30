import { defineArrayMember, defineType, defineField } from "sanity";

const isLanding = (parent: any) => parent?.kind === "profileCard" || parent?.kind === "bookingForm";

export default defineType({
  name: "contentBlock",
  title: "Content Block",
  type: "array",
  of: [
    defineArrayMember({
      title: "Block",
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H1", value: "h1" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "H4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [{ title: "Bullet", value: "bullet" }],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [
          {
            title: "URL",
            name: "link",
            type: "object",
            fields: [
              {
                title: "URL",
                name: "href",
                type: "url",
              },
            ],
          },
        ],
      },
    }),
    // A code block, kept as text rather than an image. The site's own rule is
    // that anything a machine might quote — formulas, tables, and now code —
    // stays text; before this there was no way to show code in an article at all.
    defineArrayMember({
      type: "object",
      name: "codeBlock",
      title: "Code",
      fields: [
        defineField({
          name: "language",
          title: "Language",
          type: "string",
          options: {
            list: [
              { title: "TypeScript", value: "ts" },
              { title: "JavaScript", value: "js" },
              { title: "Markdown", value: "markdown" },
              { title: "HTML", value: "html" },
              { title: "JSON", value: "json" },
              { title: "Bash", value: "bash" },
              { title: "Plain text", value: "text" },
            ],
          },
          initialValue: "text",
        }),
        defineField({ name: "code", title: "Code", type: "text", rows: 12 }),
      ],
      preview: {
        select: { code: "code", language: "language" },
        prepare: ({ code, language }: { code?: string; language?: string }) => ({
          title: String(code ?? "").slice(0, 60).trim() || "Code",
          subtitle: language ?? "text",
        }),
      },
    }),
    // A fragment of the work itself shown inside a chapter of a long service
    // text (2026-11): the visitor's path, an audit row, a code change, a phone
    // with contact buttons, a checkout, a form before and after, GA4 events.
    // The words live in the component, per language, so an editor only picks
    // which fragment goes where.
    defineArrayMember({
      type: "object",
      name: "pageSnippet",
      title: "Snippet (fragment of the work)",
      fields: [
        defineField({
          name: "kind",
          title: "Which fragment",
          type: "string",
          options: {
            list: [
              { title: "Visitor's path: entry → offer → form → request", value: "funnel" },
              { title: "Audit report: problem, cost, effort", value: "auditReport" },
              { title: "Code change of a contact form", value: "codeDiff" },
              { title: "Phone: Call / WhatsApp / Route + ready WhatsApp message", value: "localPhone" },
              { title: "Shop checkout: Paczkomat, BLIK, invoice", value: "checkout" },
              { title: "Contact form before and after", value: "formBeforeAfter" },
              { title: "Key events in Google Analytics 4", value: "ga4Events" },
              { title: "Short request form (a band between two chapters)", value: "shortForm" },
              { title: "SEO: keyword map (query group → page)", value: "queryMap" },
              { title: "SEO: Google result before and after", value: "serpPreview" },
              { title: "SEO: Search Console — why pages aren't indexed", value: "gscIndexing" },
              { title: "SEO: clicks with the day the drop started", value: "trafficDrop" },
              { title: "SEO: map block with three businesses", value: "mapsCard" },
              { title: "GEO: sources cited per answer (study figures)", value: "sourcesBars" },
              { title: "GEO: assistant answer quoting the site", value: "aiAnswer" },
              { title: "GEO: robots.txt with OpenAI crawlers", value: "robotsFile" },
              { title: "GEO: same questions in each model", value: "modelMatrix" },
              { title: "GEO: same facts everywhere (entity)", value: "entityFacts" },
              { title: "DEV: PageSpeed scores from the portfolio", value: "lighthouseScores" },
              { title: "DEV: loading waterfall before/after server rendering", value: "jsWaterfall" },
              { title: "DEV: language switcher + hreflang", value: "langSwitch" },
              { title: "DEV: Sanity editor fragment", value: "cmsEditor" },
              { title: "DEV: redirect map old → new URL", value: "redirectMap" },
              { title: "LANDING: the business's card on Google Maps (words below)", value: "profileCard" },
              { title: "LANDING: booking form on a phone + the request it sends (words below)", value: "bookingForm" },
            ],
          },
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "title",
          title: "Form band: title",
          type: "string",
          description: "Short form only. Leave empty for the general one in this language.",
          hidden: ({ parent }) => (parent as any)?.kind !== "shortForm",
        }),
        defineField({
          name: "text",
          title: "Form band: line under the title",
          type: "string",
          hidden: ({ parent }) => (parent as any)?.kind !== "shortForm",
        }),
        defineField({
          name: "facts",
          title: "Form band: facts (chips)",
          type: "array",
          of: [{ type: "string" }],
          validation: (Rule) => Rule.max(3),
          description: "Up to 3, only figures the page already states. The first is highlighted.",
          hidden: ({ parent }) => (parent as any)?.kind !== "shortForm",
        }),
        // ── Landing fragments: the words live here, one example business per page ──
        defineField({
          name: "frameTitle",
          title: "Landing: title above the fragment",
          type: "string",
          description: "Names the subject and what is shown, e.g. “A cafe’s Google Business Profile with category, menu items and attributes”.",
          hidden: ({ parent }) => !isLanding(parent),
        }),
        defineField({
          name: "tone",
          title: "Landing: colours of the example business",
          type: "string",
          description: "Same as the hero of this page.",
          options: { list: ["warm", "rose", "navy", "teal", "steel", "green", "sand"] },
          initialValue: "warm",
          hidden: ({ parent }) => !isLanding(parent),
        }),
        defineField({
          name: "brand",
          title: "Landing: business name",
          type: "string",
          description: "The fictional business from this page's hero.",
          hidden: ({ parent }) => !isLanding(parent),
        }),
        defineField({
          name: "photoLabels",
          title: "Card: captions on the photos",
          type: "array",
          of: [{ type: "string" }],
          validation: (Rule) => Rule.max(3),
          description: "Up to 3, optional (e.g. “Room”, “Terrace”).",
          hidden: ({ parent }) => (parent as any)?.kind !== "profileCard",
        }),
        defineField({
          name: "categories",
          title: "Card: categories",
          type: "array",
          of: [{ type: "string" }],
          validation: (Rule) => Rule.max(3),
          description: "The first one is the primary category.",
          hidden: ({ parent }) => (parent as any)?.kind !== "profileCard",
        }),
        defineField({
          name: "status",
          title: "Card: status line",
          type: "string",
          description: "Parts separated by “ · ”, e.g. “Open · Closes 7 p.m.”. “Open” is shown in green.",
          hidden: ({ parent }) => (parent as any)?.kind !== "profileCard",
        }),
        defineField({
          name: "actions",
          title: "Card: buttons",
          type: "array",
          of: [{ type: "string" }],
          validation: (Rule) => Rule.max(3),
          hidden: ({ parent }) => (parent as any)?.kind !== "profileCard",
        }),
        defineField({
          name: "sections",
          title: "Card: sections on the right",
          type: "array",
          validation: (Rule) => Rule.max(3),
          description: "Up to 3, taken from the chapter's own points. No prices or numbers that the page does not state.",
          hidden: ({ parent }) => (parent as any)?.kind !== "profileCard",
          of: [
            defineArrayMember({
              type: "object",
              name: "profileSection",
              fields: [
                defineField({ name: "label", title: "Label", type: "string" }),
                defineField({
                  name: "type",
                  title: "Type",
                  type: "string",
                  options: { list: [
                    { title: "List (menu, services)", value: "list" },
                    { title: "Ticks (attributes)", value: "chips" },
                    { title: "Post from the owner", value: "post" },
                    { title: "Review + owner's reply", value: "review" },
                  ] },
                  initialValue: "list",
                }),
                defineField({ name: "items", title: "Items (list, ticks)", type: "array", of: [{ type: "string" }] }),
                defineField({ name: "text", title: "Text (post title, review)", type: "string" }),
                defineField({ name: "note", title: "Note under the post", type: "string" }),
                defineField({ name: "author", title: "Review: who wrote it", type: "string" }),
                defineField({ name: "reply", title: "Review: owner's reply", type: "string" }),
              ],
              preview: { select: { title: "label", subtitle: "type" } },
            }),
          ],
        }),
        defineField({
          name: "domain",
          title: "Form: site domain (.example)",
          type: "string",
          hidden: ({ parent }) => (parent as any)?.kind !== "bookingForm",
        }),
        defineField({
          name: "formTitle",
          title: "Form: heading on the phone",
          type: "string",
          hidden: ({ parent }) => (parent as any)?.kind !== "bookingForm",
        }),
        defineField({
          name: "fields",
          title: "Form: fields",
          type: "array",
          validation: (Rule) => Rule.max(6),
          description: "Only the fields the chapter describes, in its order.",
          hidden: ({ parent }) => (parent as any)?.kind !== "bookingForm",
          of: [
            defineArrayMember({
              type: "object",
              name: "formField",
              fields: [
                defineField({ name: "label", title: "Label", type: "string" }),
                defineField({
                  name: "type",
                  title: "Type",
                  type: "string",
                  options: { list: [
                    { title: "Drop-down", value: "select" },
                    { title: "Options to tap (one chosen)", value: "choice" },
                    { title: "Photo upload", value: "photo" },
                    { title: "Text", value: "text" },
                  ] },
                  initialValue: "text",
                }),
                defineField({ name: "value", title: "Filled-in value (for options: the chosen one)", type: "string" }),
                defineField({ name: "options", title: "Options", type: "array", of: [{ type: "string" }] }),
                defineField({ name: "optional", title: "Optional field", type: "boolean", initialValue: false }),
              ],
              preview: { select: { title: "label", subtitle: "type" } },
            }),
          ],
        }),
        defineField({
          name: "button",
          title: "Form: button",
          type: "string",
          hidden: ({ parent }) => (parent as any)?.kind !== "bookingForm",
        }),
        defineField({
          name: "messageTitle",
          title: "Form: title of the request the owner receives",
          type: "string",
          hidden: ({ parent }) => (parent as any)?.kind !== "bookingForm",
        }),
      ],
      preview: {
        select: { kind: "kind", brand: "brand" },
        prepare: ({ kind, brand }: { kind?: string; brand?: string }) => ({ title: `Snippet: ${kind ?? "—"}`, subtitle: brand }),
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
        defineField({
          name: "caption",
          title: "Caption",
          type: "contentBlock",
          description: "Optional caption shown below the image",
        }),
      ],
    }),
  ],
});
