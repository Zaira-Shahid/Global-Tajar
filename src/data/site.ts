/** Single source of truth for company contact data. Never add placeholder values here. */
export const site = {
  name: "Global Tajar",
  tagline:
    "Leather goods, premium rice and Pink Himalayan salt — exported from Pakistan to 40+ countries.",
  founded: 2013,
  location: "Lahore, Pakistan",
  phone: "+92 313 2920292",
  phoneHref: "tel:+923132920292",
  whatsapp: "923132920292",
  email: "info@globaltajar.com",
  salesEmail: "sales@globaltajar.com",
  hours: "Mon–Sat 9:00–18:00 PKT",
  /** Hidden in the UI until the client provides the real address. */
  address: null as string | null,
  /** Render a social icon only when its URL is a non-empty string. */
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    youtube: "",
  } as Record<string, string>,
  /** Flip to true only when real B2B testimonials exist (never reuse retail reviews). */
  flags: { testimonials: false },
  stats: { countries: 40, years: 12, buyers: 500, divisions: 3 },
} as const;
