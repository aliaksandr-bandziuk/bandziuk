import { defineType, defineField, defineArrayMember } from "sanity";

// Blocks of the About page (2026-11-30). Mockup: Claude outputs/about-mockup.
// Each block draws its own section and ground; they are meant for a page with
// Hero layout = About, but nothing stops them on another page.

// Short text with links, for timeline milestones and the work block's note.
const shortText = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [
      defineArrayMember({
        type: "block",
        styles: [{ title: "Normal", value: "normal" }],
        lists: [],
        marks: {
          decorators: [{ title: "Strong", value: "strong" }],
          annotations: [
            {
              name: "link",
              title: "Link",
              type: "object",
              fields: [
                defineField({
                  name: "href",
                  title: "URL",
                  description: "A page on this site as a path (/pricing, /pl/cennik) or a full address.",
                  type: "url",
                  validation: (Rule) => Rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }),
                }),
              ],
            },
          ],
        },
      }),
    ],
  });

export const timelineBlock = defineType({
  name: "timelineBlock",
  title: "Timeline (career milestones)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "nowLabel",
      title: "Word for “now”",
      description: "Shown after the year of an ongoing milestone: today / dziś / сегодня.",
      type: "string",
    }),
    defineField({
      name: "items",
      title: "Milestones",
      description:
        "In order, oldest first. On wide screens the big year on the left rolls to each milestone as it scrolls past; on phones each milestone rolls its own year once.",
      type: "array",
      validation: (Rule) => Rule.min(2).max(10),
      of: [
        defineArrayMember({
          type: "object",
          name: "timelineItem",
          fields: [
            defineField({
              name: "year",
              title: "Year",
              type: "string",
              validation: (Rule) => Rule.required().regex(/^\d{4}$/, { name: "four digits" }),
            }),
            defineField({
              name: "ongoing",
              title: "Still going",
              description: "Adds “– today” after the year (the last milestone).",
              type: "boolean",
              initialValue: false,
            }),
            defineField({
              name: "title",
              title: "Title (H3, after the year)",
              description: "Lower case after the year, e.g. “website copywriting”. Shown with a capital letter.",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            shortText("text", "Text"),
          ],
          preview: {
            select: { year: "year", title: "title", ongoing: "ongoing" },
            prepare: ({ year, title, ongoing }) => ({ title: `${year}${ongoing ? "+" : ""} · ${title ?? ""}` }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", items: "items" },
    prepare: ({ title, items }) => ({ title: title || "Timeline", subtitle: `${items?.length ?? 0} milestones` }),
  },
});

export const aboutWorkBlock = defineType({
  name: "aboutWorkBlock",
  title: "Work today (cards with links + photo)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "items",
      title: "Cards",
      type: "array",
      validation: (Rule) => Rule.min(1).max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "aboutWorkItem",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Search (SEO)", value: "search" },
                  { title: "Spark (AI search)", value: "spark" },
                  { title: "Code (development)", value: "code" },
                ],
              },
              initialValue: "search",
            }),
            defineField({ name: "title", title: "Title (H3)", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
            defineField({
              name: "links",
              title: "Links",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "aboutLink",
                  fields: [
                    defineField({ name: "label", title: "Label", type: "string", validation: (Rule) => Rule.required() }),
                    defineField({
                      name: "href",
                      title: "URL",
                      description: "A path on this site, e.g. /services/technical-seo-services.",
                      type: "url",
                      validation: (Rule) => Rule.required().uri({ allowRelative: true, scheme: ["http", "https"] }),
                    }),
                  ],
                  preview: { select: { title: "label", subtitle: "href" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title", subtitle: "icon" } },
        }),
      ],
    }),
    shortText("note", "Line under the cards", "E.g. where the prices are, with a link."),
    defineField({
      name: "photo",
      title: "Photo",
      description: "Beside the cards on wide screens, under them on phones. A real photo of the work.",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Work today" }) },
});

export const PROFILE_PLATFORMS = [
  { title: "LinkedIn", value: "linkedin" },
  { title: "X", value: "x" },
  { title: "Dev.to", value: "devto" },
  { title: "Medium", value: "medium" },
  { title: "Google Business Profile", value: "google" },
  { title: "Other (link icon)", value: "other" },
];

export const aboutFactsBlock = defineType({
  name: "aboutFactsBlock",
  title: "Facts you can check (study, profiles, portfolio, languages)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "study",
      title: "Big number card",
      type: "object",
      fields: [
        defineField({ name: "number", title: "Number", description: "Only a number the site already states.", type: "string" }),
        defineField({ name: "text", title: "Text after the number", type: "text", rows: 2 }),
        defineField({ name: "linkLabel", title: "Link label", type: "string" }),
        defineField({ name: "href", title: "Link", type: "url", validation: (Rule) => Rule.uri({ allowRelative: true }) }),
      ],
    }),
    defineField({ name: "profilesTitle", title: "Profiles card title", type: "string" }),
    defineField({
      name: "profiles",
      title: "Profiles",
      description: "Real icons for LinkedIn, X, Dev.to, Medium and Google; any other platform gets a link icon and its name.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "aboutProfile",
          fields: [
            defineField({ name: "platform", title: "Platform", type: "string", options: { list: PROFILE_PLATFORMS }, initialValue: "other" }),
            defineField({ name: "name", title: "Name", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "note", title: "Note", description: "Profile, Articles, Listing…", type: "string" }),
            defineField({ name: "href", title: "URL", type: "url", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "name", subtitle: "note" } },
        }),
      ],
    }),
    defineField({
      name: "portfolio",
      title: "Portfolio card",
      type: "object",
      fields: [
        defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
        defineField({ name: "linkLabel", title: "Link label", type: "string" }),
        defineField({ name: "href", title: "Link", type: "url", validation: (Rule) => Rule.uri({ allowRelative: true }) }),
      ],
    }),
    defineField({
      name: "languages",
      title: "Languages card",
      type: "object",
      fields: [
        defineField({ name: "big", title: "Big line", description: "EN · PL · RU", type: "string" }),
        defineField({ name: "text", title: "Text", type: "string" }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Facts you can check" }) },
});
