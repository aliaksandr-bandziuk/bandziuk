import { defineField } from "sanity";

// Single document, fixed _id ("site-defaults") — a home for shared fallback
// assets that used to live as hardcoded paths in component code (e.g.
// LandingCtaBlock's photo). Add fields here instead of hardcoding a new
// asset path in a component.
const siteDefaults = {
  name: "siteDefaults",
  title: "Site Defaults",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "Site Defaults",
      readOnly: true,
    }),
    defineField({
      name: "landingCtaImage",
      title: "Landing CTA — default image",
      description:
        "Shown on the CTA band (landingCtaBlock) whenever a page doesn't set its own image.",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
        },
      ],
    }),
    defineField({
      name: "googleRating",
      title: "Google reviews",
      description:
        "The rating and number of reviews on the Google Business Profile, shown in the footer and over the reviews slider. Update by hand when a review is added.",
      type: "object",
      fields: [
        defineField({ name: "rating", title: "Rating (out of 5)", type: "number", validation: (Rule) => Rule.min(1).max(5) }),
        defineField({ name: "count", title: "Number of reviews", type: "number", validation: (Rule) => Rule.min(0).integer() }),
        defineField({ name: "url", title: "Link to the reviews", type: "url" }),
      ],
    }),
  ],
};

export default siteDefaults;
