import { defineType, defineField, defineArrayMember } from "sanity";

// Blocks of the pricing page (2026-11-30). Mockup: Claude outputs/pricing-mockup.
// Each draws its own section and ground; built for Hero layout = Pricing.

export const priceListBlock = defineType({
  name: "priceListBlock",
  title: "Price list (titled tables)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 2 }),
    defineField({
      name: "sections",
      title: "Tables",
      description: "Each table has its own H3 and a short explanation beside it; the explanation stays in view while the table scrolls on wide screens.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "priceListSection",
          fields: [
            defineField({ name: "title", title: "Title (H3)", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "text", title: "Explanation", type: "text", rows: 3 }),
            defineField({ name: "noteTitle", title: "Extra note: title (H3)", description: "Optional, e.g. the Polish audit note.", type: "string" }),
            defineField({ name: "noteText", title: "Extra note: text", type: "text", rows: 4 }),
            defineField({
              name: "columns",
              title: "Column headings",
              description: "The first column names the row; the second is shown as the price.",
              type: "array",
              of: [{ type: "string" }],
              validation: (Rule) => Rule.min(2).max(5),
            }),
            defineField({
              name: "rows",
              title: "Rows",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "priceListRow",
                  fields: [defineField({ name: "cells", title: "Cells", type: "array", of: [{ type: "string" }] })],
                  preview: { select: { cells: "cells" }, prepare: ({ cells }) => ({ title: (cells || []).slice(0, 2).join(" · ") }) },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Price list" }) },
});

export const priceAnswersBlock = defineType({
  name: "priceAnswersBlock",
  title: "Short price answers (cards with a figure)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "items",
      title: "Answers",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "priceAnswer",
          fields: [
            defineField({ name: "question", title: "Question (H3)", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "figure", title: "Figure badge", description: "e.g. “from €2,000”. Only a figure the page states; empty for no badge.", type: "string" }),
            defineField({ name: "text", title: "Answer", type: "text", rows: 3 }),
            defineField({ name: "linkLabel", title: "Link label", type: "string" }),
            defineField({ name: "href", title: "Link", type: "url", validation: (Rule) => Rule.uri({ allowRelative: true }) }),
          ],
          preview: { select: { title: "question", subtitle: "figure" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Short price answers" }) },
});

const linkText = defineField({
  name: "links",
  title: "Line with links",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [{ title: "Normal", value: "normal" }],
      lists: [],
      marks: {
        decorators: [],
        annotations: [
          {
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "url",
                validation: (Rule) => Rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
              }),
            ],
          },
        ],
      },
    }),
  ],
});

export const priceTermsBlock = defineType({
  name: "priceTermsBlock",
  title: "Payment terms and costs paid separately",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "payTitle", title: "Payment: title (H3)", type: "string" }),
    defineField({ name: "payText", title: "Payment: text", type: "text", rows: 6 }),
    linkText,
    defineField({ name: "othersTitle", title: "Paid separately: title (H3)", type: "string" }),
    defineField({ name: "othersIntro", title: "Paid separately: intro", type: "string" }),
    defineField({
      name: "others",
      title: "Paid separately: items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "priceTermsItem",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Advertising", value: "ads" },
                  { title: "Hosting", value: "server" },
                  { title: "Photos and licences", value: "image" },
                  { title: "Languages", value: "globe" },
                ],
              },
            }),
            defineField({ name: "text", title: "Text", type: "string" }),
          ],
          preview: { select: { title: "text", subtitle: "icon" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Payment terms" }) },
});

export const priceFitBlock = defineType({
  name: "priceFitBlock",
  title: "Who it fits and who it does not (two cards)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "string" }),
    defineField({ name: "yesTitle", title: "Fits: title", type: "string" }),
    defineField({ name: "yes", title: "Fits: points", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "noTitle", title: "Does not fit: title", type: "string" }),
    defineField({ name: "no", title: "Does not fit: points", type: "array", of: [{ type: "string" }] }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Who it fits" }) },
});
