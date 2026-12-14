import { defineArrayMember, defineField, defineType } from "sanity";

const strings = (name: string, title?: string) => defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })] });
const order = defineField({ name: "order", title: "Display order", type: "number" });

export const category = defineType({
  name: "category",
  title: "Leather category",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "short", title: "Short description", type: "text", rows: 2 }),
    defineField({ name: "coverStyle", title: "Cover product slug", type: "string" }),
    defineField({ name: "subcategories", type: "array", of: [defineArrayMember({ type: "object", name: "subcategory", fields: [defineField({ name: "name", type: "string" }), defineField({ name: "slug", type: "string" })] })] }),
    order,
  ],
});

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "title", title: "Job title (one confirmed title)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "isCeo", title: "This is the CEO", type: "boolean" }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "externalPhoto", title: "Photo link (used if nothing is uploaded)", type: "url" }),
    defineField({ name: "bio", title: "Short bio (card)", type: "text", rows: 3 }),
    defineField({ name: "fullBio", title: "Full bio", type: "text", rows: 8 }),
    defineField({ name: "years", title: "Years of experience", type: "number" }),
    strings("expertise", "Areas of expertise"),
    strings("languages", "Languages spoken"),
    defineField({ name: "linkedin", title: "LinkedIn URL (button hidden if empty)", type: "url" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp number (digits only)", type: "string" }),
    defineField({ name: "message", title: "CEO message", type: "text", rows: 6, hidden: ({ document }) => !document?.isCeo }),
    defineField({ name: "stats", type: "array", hidden: ({ document }) => !document?.isCeo, of: [defineArrayMember({ type: "object", name: "stat", fields: [defineField({ name: "value", type: "number" }), defineField({ name: "label", type: "string" })] })] }),
    order,
    defineField({ name: "showOnHome", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "name", subtitle: "title", media: "photo" } },
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "text", rows: 5, validation: (r) => r.required() }),
    defineField({ name: "group", type: "string", options: { list: ["General", "Leather", "Rice", "Salt", "Shipping & Payment"] }, validation: (r) => r.required() }),
    defineField({ name: "showOnHome", type: "boolean" }),
    order,
  ],
  preview: { select: { title: "question", subtitle: "group" } },
});

export const certificate = defineType({
  name: "certificate",
  title: "Certificate",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "iconKey", title: "Icon", type: "string", options: { list: ["iso", "sgs", "haccp", "tdap", "exim"] } }),
    defineField({ name: "note", type: "string" }),
    defineField({ name: "scan", title: "Certificate scan (only list certificates you can prove)", type: "image" }),
    order,
  ],
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: "category", type: "string", options: { list: ["Leather", "Rice", "Salt", "Export guides", "News"] }, validation: (r) => r.required() }),
    defineField({ name: "excerpt", type: "text", rows: 3 }),
    defineField({ name: "cover", type: "image", options: { hotspot: true } }),
    defineField({ name: "externalCover", title: "Cover link (used if nothing is uploaded)", type: "url" }),
    defineField({ name: "date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "readMinutes", type: "number", initialValue: 3 }),
    defineField({
      name: "body",
      type: "array",
      of: [defineArrayMember({ type: "block", styles: [{ title: "Normal", value: "normal" }, { title: "Heading", value: "h2" }], lists: [{ title: "Bullet", value: "bullet" }], marks: { decorators: [], annotations: [] } })],
    }),
    defineField({ name: "related", type: "array", of: [defineArrayMember({ type: "object", name: "relatedLink", fields: [defineField({ name: "label", type: "string" }), defineField({ name: "href", type: "string" })] })] }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "cover" } },
});

export const timelineItem = defineType({
  name: "timelineItem",
  title: "Timeline milestone",
  type: "document",
  fields: [defineField({ name: "year", type: "string" }), defineField({ name: "title", type: "string" }), defineField({ name: "text", type: "text", rows: 3 }), order],
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial (real B2B buyers only)",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "company", type: "string" }),
    defineField({ name: "country", type: "string" }),
    order,
  ],
});

export const homeSettings = defineType({
  name: "homeSettings",
  title: "Home page",
  type: "document",
  fields: [
    defineField({
      name: "featured",
      title: "Featured leather products",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "featuredItem",
          fields: [
            defineField({ name: "product", type: "reference", to: [{ type: "product" }] }),
            defineField({ name: "displayName", type: "string" }),
            defineField({ name: "image", title: "Main photo link (optional)", type: "string" }),
            defineField({ name: "hover", title: "Hover photo link (optional)", type: "string" }),
          ],
          preview: { select: { title: "product.name" } },
        }),
      ],
    }),
  ],
});

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "address", title: "Office address (hidden while empty)", type: "string" }),
    defineField({ name: "social", type: "object", fields: ["linkedin", "facebook", "instagram", "youtube"].map((n) => defineField({ name: n, type: "url" })) }),
    defineField({ name: "stats", type: "object", fields: ["countries", "years", "buyers", "divisions"].map((n) => defineField({ name: n, type: "number" })) }),
  ],
});

export const inquiry = defineType({
  name: "inquiry",
  title: "Inquiry",
  type: "document",
  fields: [
    defineField({ name: "status", type: "string", options: { list: ["New", "Contacted", "Quoted", "Won", "Lost"], layout: "radio" }, initialValue: "New" }),
    defineField({ name: "assignee", title: "Assigned to", type: "string" }),
    defineField({ name: "notes", type: "text", rows: 4 }),
    ...["ref", "kind", "receivedAt", "name", "company", "email", "phone", "country", "buyerType", "divisions", "quantity", "privateLabel", "shippingTerm", "port", "attachmentName"].map((n) => defineField({ name: n, type: "string", readOnly: true })),
    defineField({ name: "products", type: "text", rows: 5, readOnly: true }),
    defineField({ name: "message", type: "text", rows: 5, readOnly: true }),
  ],
  orderings: [{ title: "Newest", name: "newest", by: [{ field: "receivedAt", direction: "desc" }] }],
  preview: { select: { title: "company", name: "name", status: "status", ref: "ref" }, prepare: ({ title, name, status, ref }) => ({ title: title || name, subtitle: `${status ?? "New"} · ${ref ?? ""}` }) },
});
