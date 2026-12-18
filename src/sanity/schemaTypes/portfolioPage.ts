import { defineField, defineType } from "sanity";

/**
 * The portfolio list page (/portfolio) and the labels shared by every case page.
 * One document per language. Headings must name the subject and make sense out of
 * context; labels in caseLabels are short UI strings, not headings.
 */
const portfolioPage = defineType({
  name: "portfolioPage",
  title: "Portfolio Page",
  type: "document",
  groups: [
    { name: "seo", title: "SEO", default: true },
    { name: "list", title: "List page" },
    { name: "case", title: "Case page labels" },
  ],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", group: "seo" }),
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      group: "seo",
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "string",
      group: "seo",
      validation: (Rule) => Rule.max(160),
    }),
    defineField({ name: "slug", title: "Slug", type: "localizedSlug", group: "seo" }),

    defineField({ name: "eyebrow", title: "Eyebrow", type: "string", group: "list" }),
    defineField({ name: "h1", title: "H1", type: "string", group: "list" }),
    defineField({ name: "lead", title: "Lead", type: "text", rows: 3, group: "list" }),
    defineField({
      name: "facts",
      title: "Facts under the lead",
      type: "array",
      group: "list",
      of: [
        {
          type: "object",
          fields: [
            { name: "value", title: "Value", type: "string" },
            { name: "label", title: "Label", type: "string" },
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: "gridTitle",
      title: "Heading above the cases (H2)",
      type: "string",
      group: "list",
    }),
    defineField({
      name: "filterLabels",
      title: "Filter labels",
      type: "object",
      group: "list",
      fields: [
        { name: "all", title: "All", type: "string" },
        { name: "web", title: "Websites", type: "string" },
        { name: "landing", title: "Landing pages", type: "string" },
        { name: "seo", title: "SEO", type: "string" },
        { name: "ai", title: "AI search (GEO)", type: "string" },
        { name: "tools", title: "Tools and integrations", type: "string" },
      ],
    }),
    defineField({
      name: "seriesLabel",
      title: "Series badge on cards",
      description: "{total} is replaced with the number of projects, e.g. «Same client · {total} projects».",
      type: "string",
      group: "list",
    }),
    defineField({ name: "openCaseLabel", title: "Card link label", type: "string", group: "list" }),
    defineField({
      name: "measureTitle",
      title: "Measurement block heading (H2)",
      type: "string",
      group: "list",
    }),
    defineField({ name: "measureLead", title: "Measurement block lead", type: "text", rows: 2, group: "list" }),
    defineField({
      name: "measureItems",
      title: "Measurement sources",
      type: "array",
      group: "list",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "icon",
              title: "Icon",
              type: "string",
              options: { list: ["search", "chart", "spark", "gauge"] },
            },
            { name: "title", title: "Title (H3)", type: "string" },
            { name: "text", title: "Text", type: "text", rows: 2 },
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        },
      ],
    }),
    defineField({ name: "faqTitle", title: "FAQ heading (H2)", type: "string", group: "list" }),
    defineField({
      name: "faq",
      title: "FAQ",
      type: "array",
      group: "list",
      of: [
        {
          type: "object",
          fields: [
            { name: "question", title: "Question (H3)", type: "string" },
            { name: "answer", title: "Answer", type: "text", rows: 4 },
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        },
      ],
    }),

    defineField({
      name: "caseLabels",
      title: "Case page labels",
      type: "object",
      group: "case",
      fields: [
        { name: "crumbHome", title: "Breadcrumb: home", type: "string" },
        { name: "crumbPortfolio", title: "Breadcrumb: portfolio", type: "string" },
        { name: "client", title: "Client", type: "string" },
        { name: "industry", title: "Industry", type: "string" },
        { name: "services", title: "Services", type: "string" },
        { name: "website", title: "Website", type: "string" },
        { name: "cta", title: "Button", type: "string" },
        { name: "brief", title: "«The project in brief» label", type: "string" },
        {
          name: "stage",
          title: "Stage label",
          description: "{n} and {total} are replaced, e.g. «Stage {n} of {total}».",
          type: "string",
        },
        { name: "nextStage", title: "Next project for the same client", type: "string" },
        { name: "prevStage", title: "Previous project for the same client", type: "string" },
        { name: "relatedServices", title: "Related services label", type: "string" },
        { name: "similarTitle", title: "Similar cases heading (H2)", type: "string" },
        { name: "asideTitle", title: "Side card title", type: "string" },
        { name: "asideText", title: "Side card text", type: "text", rows: 2 },
        {
          name: "fallbackTitles",
          title: "Generic section headings (used when a case has none)",
          type: "object",
          fields: [
            { name: "problem", title: "Problem", type: "string" },
            { name: "goal", title: "Goal", type: "string" },
            { name: "results", title: "Results", type: "string" },
            { name: "work", title: "Work done", type: "string" },
            { name: "screens", title: "Screenshots", type: "string" },
            { name: "tech", title: "Technologies", type: "string" },
          ],
        },
      ],
    }),

    defineField({
      name: "content",
      title: "Content Editor (unused)",
      type: "contentBlock",
      hidden: true,
    }),
    defineField({
      name: "language",
      type: "string",
      initialValue: "id",
      readOnly: true,
    }),
  ],
});

export default portfolioPage;
