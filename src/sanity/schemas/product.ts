import { defineArrayMember, defineField, defineType, type ConditionalPropertyCallbackContext } from "sanity";

const only = (division: string) => ({ hidden: ({ document }: ConditionalPropertyCallbackContext) => document?.division !== division });

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "media", title: "Photos" },
    { name: "specs", title: "Specs" },
    { name: "b2b", title: "Wholesale" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "division", type: "string", group: "main", options: { list: [{ title: "Leather", value: "leather" }, { title: "Rice", value: "rice" }, { title: "Salt", value: "salt" }], layout: "radio" }, validation: (r) => r.required() }),
    defineField({ name: "name", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", group: "main", options: { source: "name", maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: "category", type: "reference", group: "main", to: [{ type: "category" }], ...only("leather") }),
    defineField({ name: "subcategory", title: "Sub-category slug", type: "string", group: "main", description: "e.g. duffle-bags, briefcases, mini-totes", ...only("leather") }),
    defineField({ name: "corporateGift", title: "Also list under Corporate & Gift Sets", type: "boolean", group: "main", ...only("leather") }),
    defineField({ name: "gender", type: "array", group: "main", of: [defineArrayMember({ type: "string" })], options: { list: ["Men", "Women"] }, ...only("leather") }),
    defineField({ name: "uses", title: "Use", type: "array", group: "main", of: [defineArrayMember({ type: "string" })], options: { list: ["Travel", "Office", "Casual", "Gift"] }, ...only("leather") }),
    defineField({ name: "short", title: "Short description / tagline", type: "text", rows: 3, group: "main" }),
    defineField({ name: "description", type: "text", rows: 10, group: "main" }),

    defineField({
      name: "colours",
      title: "Colours and photos",
      type: "array",
      group: "media",
      ...only("leather"),
      of: [
        defineArrayMember({
          type: "object",
          name: "colourVariant",
          fields: [
            defineField({ name: "name", type: "string", description: "Saddle Brown, Black… use Standard if there is only one", validation: (r) => r.required() }),
            defineField({ name: "images", title: "Uploaded photos", type: "array", of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string" })] })] }),
            defineField({ name: "externalImages", title: "Photo links (used only when nothing is uploaded)", type: "array", of: [defineArrayMember({ type: "url" })] }),
            defineField({ name: "oldHandles", title: "Old site handles (for redirects)", type: "array", of: [defineArrayMember({ type: "string" })] }),
          ],
          preview: { select: { title: "name", media: "images.0" } },
        }),
      ],
    }),
    defineField({ name: "image", title: "Photo", type: "image", group: "media", options: { hotspot: true }, hidden: ({ document }) => document?.division === "leather" }),
    defineField({ name: "externalImage", title: "Photo link (used if nothing is uploaded)", type: "url", group: "media", hidden: ({ document }) => document?.division === "leather" }),

    defineField({ name: "material", type: "string", group: "specs", ...only("leather") }),
    defineField({ name: "capacity", type: "string", group: "specs", ...only("leather") }),
    defineField({ name: "sizes", type: "array", group: "specs", of: [defineArrayMember({ type: "string" })], ...only("leather") }),
    defineField({ name: "options", title: "Extra options", type: "array", group: "specs", of: [defineArrayMember({ type: "object", name: "option", fields: [defineField({ name: "name", type: "string" }), defineField({ name: "values", type: "array", of: [defineArrayMember({ type: "string" })] })] })], ...only("leather") }),
    defineField({ name: "types", title: "Types / products available", type: "array", group: "specs", of: [defineArrayMember({ type: "string" })], hidden: ({ document }) => document?.division === "leather" }),
    defineField({
      name: "riceSpec",
      title: "Rice specification (leave blank to show “On request”)",
      type: "object",
      group: "specs",
      ...only("rice"),
      fields: ["grainLength", "moisture", "broken", "purity", "polish", "cropYear", "packing", "container20", "container40"].map((n) => defineField({ name: n, type: "string" })),
    }),
    defineField({ name: "showOnHome", title: "Show as a tab on the home page", type: "boolean", group: "specs", ...only("rice") }),

    defineField({ name: "moq", title: "Minimum order (MOQ)", type: "string", group: "b2b" }),
    defineField({ name: "leadTime", type: "string", group: "b2b" }),
    defineField({ name: "sample", title: "Samples available", type: "boolean", group: "b2b", initialValue: true }),
    defineField({ name: "customisation", type: "array", group: "b2b", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "packaging", type: "array", group: "b2b", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "featured", title: "Featured (sorted first)", type: "boolean", group: "main" }),
    defineField({ name: "publishedAt", type: "datetime", group: "main", initialValue: () => new Date().toISOString() }),
    defineField({ name: "order", title: "Display order", type: "number", group: "main" }),

    defineField({ name: "seoTitle", type: "string", group: "seo", validation: (r) => r.max(65) }),
    defineField({ name: "seoDescription", type: "text", rows: 3, group: "seo", validation: (r) => r.max(160) }),
  ],
  preview: { select: { title: "name", subtitle: "division", media: "colours.0.images.0" } },
});
