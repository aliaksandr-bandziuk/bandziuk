import { defineType, defineField, defineArrayMember } from "sanity";

const faqBlock = defineType({
  name: "faqBlock",
  title: "FAQ Block",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "pretitle",
      title: "Eyebrow",
      type: "string",
    }),
    defineField({
      name: "compact",
      title: "Compact heading",
      type: "boolean",
      description: "Document-scale heading, left-aligned. Only the heading — the accordion is unchanged.",
    }),
    defineField({
      name: "layout",
      title: "Layout",
      description: "Accordion: questions open one at a time. Open cards: every answer visible in a grid of cards (pricing page). Title on the side: the title stays on the left with a WhatsApp button, every answer open on the right (contacts page).",
      type: "string",
      options: { list: [{ title: "Accordion (default)", value: "accordion" }, { title: "Open cards", value: "open" }, { title: "Title on the side", value: "side" }], layout: "radio" },
      initialValue: "accordion",
    }),
    defineField({
      name: "sideButtonLabel",
      title: "WhatsApp button under the title",
      description: "Title on the side only, e.g. “Ask your question on WhatsApp”. Empty: no button.",
      type: "string",
      hidden: ({ parent }) => (parent as any)?.layout !== "side",
    }),
    defineField({
      name: "faq",
      title: "FAQ",
      type: "accordionBlock",
    }),
    defineField({
      name: "marginTop",
      title: "Margin Top",
      type: "string",
      options: {
        list: [
          { title: "Small", value: "small" },
          { title: "Medium", value: "medium" },
          { title: "Large", value: "large" },
        ],
      },
    }),
    defineField({
      name: "marginBottom",
      title: "Margin Bottom",
      type: "string",
      options: {
        list: [
          { title: "Small", value: "small" },
          { title: "Medium", value: "medium" },
          { title: "Large", value: "large" },
        ],
      },
    }),
  ],
});

export default faqBlock;
