import { defineField } from "sanity";

export const projectCategories = [
  { title: "Website Development", value: "full-website" },
  { title: "Landing Pages", value: "landing" },
  { title: "CMS & Integrations", value: "cms" },
  { title: "SEO & Traffic Growth", value: "seo" },
  { title: "Performance & Optimization", value: "performance" },
  { title: "Business Tools & Automation", value: "automation" },
];

/** Filter categories on the portfolio list. Labels per language live in portfolioPage.filterLabels. */
export const portfolioCategories = [
  { title: "Websites", value: "web" },
  { title: "Landing pages", value: "landing" },
  { title: "SEO", value: "seo" },
  { title: "AI search (GEO)", value: "ai" },
  { title: "Tools and integrations", value: "tools" },
];

const portfolio = {
  name: "portfolio",
  title: "Portfolio",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Portfolio Title",
      type: "string",
      validation: (Rule) =>
        Rule.required()
          .max(200)
          .error("Name should be less than 200 characters"),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "localizedSlug",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        defineField({
          name: "metaTitle",
          title: "Meta Title",
          type: "string",
          description: "Max 60 characters",
          validation: (Rule) =>
            Rule.required()
              .max(60)
              .error("Title should be less than 60 characters"),
        }),
        defineField({
          name: "metaDescription",
          title: "Meta Description",
          type: "string",
          description: "Max 160 characters",
          validation: (Rule) =>
            Rule.required()
              .max(160)
              .error("Description should be less than 160 characters"),
        }),
      ],
    }),
    defineField({
      name: "fullTitle",
      title: "Full Portfolio Title",
      type: "string",
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      validation: (Rule) =>
        Rule.required()
          .max(400)
          .error("Excerpt should be less than 400 characters"),
    }),
    defineField({
      name: "brief",
      title: "The project in brief",
      description:
        "One paragraph under the first screen: what the project was, what was done and the main result. Shown in the «The project in brief» box.",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "sectionTitles",
      title: "Section headings",
      description:
        "Headings of the case sections. Each must name the subject and make sense out of context (e.g. «Results of the DJ website: …»). Empty: the generic label from the Portfolio Page document is used.",
      type: "object",
      options: { collapsible: true, collapsed: false },
      fields: [
        { name: "problem", title: "Problem", type: "string" },
        { name: "goal", title: "Goal", type: "string" },
        { name: "results", title: "Results", type: "string" },
        { name: "work", title: "Work done", type: "string" },
        { name: "screens", title: "Screenshots", type: "string" },
        { name: "tech", title: "Technologies", type: "string" },
      ],
    }),
    defineField({
      name: "categories",
      title: "Categories",
      description: "Filters on the portfolio list and the «similar cases» block.",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "grid",
        list: portfolioCategories,
      },
    }),
    defineField({
      name: "featured",
      title: "Featured on the portfolio list",
      description: "Shown as a large card at the top of the list.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "series",
      title: "Series (same client)",
      description:
        "The same key on every case for one client, in every language (e.g. «felgilab»). The case page shows the stage number and links to the next project, ordered by Published At.",
      type: "string",
    }),
    defineField({
      name: "relatedPages",
      title: "Related service pages",
      description: "Up to 4 service pages of this site linked under the case (same language).",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "singlepage" }],
          options: {
            filter: ({ document }: { document: any }) => ({
              filter: "language == $language",
              params: { language: document.language },
            }),
          },
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: "keyFeatures",
      title: "Key Features",
      type: "object",
      fields: [
        { name: "clientName", title: "Client Name", type: "string" },
        { name: "industry", title: "Industry", type: "string" },
        defineField({
          name: "services",
          title: "Services",
          type: "array",
          of: [
            {
              type: "reference",
              to: [{ type: "service" }],
              options: {
                filter: ({ document }) => ({
                  filter: "language == $language",
                  params: { language: document.language },
                }),
              },
            },
          ],
          options: {
            // необязательно, но удобно в Студии
            layout: "tags",
          },
          validation: (Rule) =>
            Rule.required().min(1).max(6).error("Select at least one service"),
        }),
        {
          name: "website",
          title: "Website",
          type: "object",
          fields: [
            {
              name: "type",
              title: "Type",
              type: "string",
              options: {
                list: [
                  { title: "Link", value: "link" },
                  { title: "Text", value: "text" },
                ],
              },
            },
            {
              name: "linkLabel",
              title: "Link Label",
              type: "string",
              hidden: ({ parent }) => parent?.type !== "link",
            },
            {
              name: "linkDestination",
              title: "Link Destination",
              type: "url",
              hidden: ({ parent }) => parent?.type !== "link",
            },
            {
              name: "text",
              title: "Text",
              type: "string",
              hidden: ({ parent }) => parent?.type !== "text",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "cardTags",
      title: "Card tags",
      description:
        "Up to 3 short tags shown on this project's card on landing pages (portfolioPickBlock). The first one is highlighted: use it for a number, e.g. “96/98/100/100”. Only facts the case itself states. Empty: the card shows the project's services instead.",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "previewImage",
      title: "Preview image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
        },
      ],
    }),
    defineField({
      name: "challenges",
      title: "Challenges",
      type: "object",
      fields: [
        {
          name: "problem",
          title: "Problem",
          type: "contentBlock",
        },
        {
          name: "task",
          title: "Goal",
          type: "contentBlock",
        },
        {
          name: "results",
          title: "Results",
          type: "contentBlock",
        },
        {
          name: "workDone",
          title: "Work Done",
          type: "contentBlock",
        },
      ],
    }),
    defineField({
      name: "screenshots",
      title: "Screenshots",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
            },
            {
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
              fields: [{ name: "alt", title: "Alt Text", type: "string" }],
            },
            {
              name: "caption",
              title: "Caption",
              type: "contentBlock",
              description: "Optional caption",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "mainContent",
      title: "Main Content",
      type: "array",
      of: [{ type: "textContent" }],
    }),
    defineField({
      name: "technologiesUsed",
      title: "Technologies Used",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "technology" }],
          options: {
            filter: ({ document }: { document: any }) => ({
              filter: "language == $language",
              params: { language: document.language },
            }),
          },
        },
      ],
    }),

    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      options: {
        dateFormat: "YYYY-MM-DD",
        timeFormat: "HH:mm",
      },
    }),
    defineField({
      name: "language",
      type: "string",
      initialValue: "id",
      readOnly: true,
    }),
  ],
};

export default portfolio;
