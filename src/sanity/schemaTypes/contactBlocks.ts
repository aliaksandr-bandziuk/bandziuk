import { defineType, defineField, defineArrayMember } from "sanity";

// Blocks of the contacts page (2026-12-01). Mockup: Claude outputs/contacts-mockup.
// Each draws its own section and ground; built for Hero layout = Contacts.

const DAYS = [
  { title: "Monday", value: 1 },
  { title: "Tuesday", value: 2 },
  { title: "Wednesday", value: 3 },
  { title: "Thursday", value: 4 },
  { title: "Friday", value: 5 },
  { title: "Saturday", value: 6 },
  { title: "Sunday", value: 0 },
];

export const workHoursBlock = defineType({
  name: "workHoursBlock",
  title: "Working hours (24-hour dial)",
  type: "object",
  description:
    "A 24-hour dial with the working hours as an arc, the local time of the city and the visitor's own time, and a line saying whether a reply comes today. The contacts hero also reads its schedule for the live time beside the name.",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "text", title: "Text", type: "text", rows: 4 }),
    defineField({
      name: "timezone",
      title: "Time zone",
      description: "IANA name, e.g. Europe/Warsaw.",
      type: "string",
      initialValue: "Europe/Warsaw",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "days",
      title: "Working days",
      type: "array",
      of: [{ type: "number" }],
      options: { list: DAYS },
      initialValue: [1, 2, 3, 4, 5, 6],
    }),
    defineField({ name: "from", title: "Start hour", description: "0–23, e.g. 9", type: "number", initialValue: 9, validation: (Rule) => Rule.min(0).max(23).integer() }),
    defineField({ name: "to", title: "End hour", description: "1–24, e.g. 17", type: "number", initialValue: 17, validation: (Rule) => Rule.min(1).max(24).integer() }),
    defineField({ name: "daysLabel", title: "Schedule line", description: "Mon–Sat, 09:00–17:00", type: "string" }),
    defineField({ name: "cityLabel", title: "City", description: "Warsaw / Warszawa / Варшава — over the time on the dial and beside the name in the hero.", type: "string" }),
    defineField({ name: "yourLabel", title: "Visitor's time label", description: "Your time / Twój czas / У вас", type: "string" }),
    defineField({ name: "fasterLabel", title: "WhatsApp line", description: "WhatsApp is faster", type: "string" }),
    defineField({ name: "openText", title: "Status in working hours", type: "string" }),
    defineField({ name: "closedText", title: "Status outside working hours", type: "string" }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title: title || "Working hours", subtitle: "Working hours dial" }) },
});

export const contactStepsBlock = defineType({
  name: "contactStepsBlock",
  title: "Steps (staircase of cards)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "steps",
      title: "Steps",
      description: "Up to four. The last one is on the accent colour.",
      type: "array",
      validation: (Rule) => Rule.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "contactStep",
          fields: [
            defineField({ name: "tag", title: "Tag", description: "Short, e.g. Same day / 15–30 min", type: "string" }),
            defineField({ name: "title", title: "Title (H3)", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "title", subtitle: "tag" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Steps" }) },
});

export const contactBriefBlock = defineType({
  name: "contactBriefBlock",
  title: "What to send (message draft)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 2 }),
    defineField({ name: "items", title: "List", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "copyLabel", title: "Copy button", description: "Copy the list for your message", type: "string" }),
    defineField({ name: "copiedLabel", title: "Copy button after the click", description: "Copied", type: "string" }),
    defineField({
      name: "links",
      title: "Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "contactBriefLink",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "href", title: "Link", description: "Site path, e.g. /pricing", type: "string", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "What to send" }) },
});

export const contactTermsBlock = defineType({
  name: "contactTermsBlock",
  title: "Meetings, languages, documents (cards)",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title (H2)", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "cards",
      title: "Cards",
      type: "array",
      validation: (Rule) => Rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "contactTermsCard",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: { list: [{ title: "Pin", value: "pin" }, { title: "Speech", value: "talk" }, { title: "Document", value: "doc" }, { title: "Globe", value: "globe" }] },
            }),
            defineField({ name: "title", title: "Title (H3)", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
            defineField({ name: "chips", title: "Chips", description: "Short labels at the bottom: cities, languages, currencies.", type: "array", of: [{ type: "string" }] }),
          ],
          preview: { select: { title: "title", subtitle: "icon" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Cards" }) },
});
