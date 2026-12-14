// GROQ queries. Images resolve to the uploaded asset URL, or the pasted link when nothing was uploaded.
const slug = `"slug": slug.current`;

export const queries = {
  leather: `*[_type == "product" && division == "leather"] | order(order asc, name asc) {
    name, ${slug}, "category": category->slug.current, subcategory, corporateGift, gender, uses, material, capacity,
    short, description, sizes, options, featured, publishedAt, seoTitle, seoDescription,
    moq, leadTime, sample, customisation, packaging,
    "colours": colours[]{ name, oldHandles, "images": select(count(images) > 0 => images[].asset->url, externalImages) }
  }`,
  categories: `*[_type == "category"] | order(order asc) { name, ${slug}, short, coverStyle, subcategories[]{ name, slug } }`,
  rice: `*[_type == "product" && division == "rice"] | order(order asc) {
    name, ${slug}, "tagline": short, description, types, showOnHome, riceSpec, moq, leadTime, sample, customisation, packaging,
    "image": coalesce(image.asset->url, externalImage)
  }`,
  salt: `*[_type == "product" && division == "salt"] | order(order asc) {
    name, ${slug}, "blurb": short, description, types, moq, customisation, packaging, "image": coalesce(image.asset->url, externalImage)
  }`,
  team: `*[_type == "teamMember"] | order(order asc) {
    name, ${slug}, title, isCeo, "photo": coalesce(photo.asset->url, externalPhoto), bio, fullBio, years, expertise, languages,
    linkedin, email, whatsapp, order, showOnHome, message, stats
  }`,
  faq: `*[_type == "faq"] | order(order asc) { question, answer, group, showOnHome }`,
  certificates: `*[_type == "certificate"] | order(order asc) { name, iconKey, note, "scan": scan.asset->url }`,
  posts: `*[_type == "post"] | order(date desc, order asc) {
    title, ${slug}, category, excerpt, "cover": coalesce(cover.asset->url, externalCover), date, readMinutes, body, related[]{ label, href }
  }`,
  timeline: `*[_type == "timelineItem"] | order(order asc) { year, title, text }`,
  testimonials: `*[_type == "testimonial"] | order(order asc) { quote, name, company, country }`,
  home: `*[_type == "homeSettings"][0] { "featured": featured[]{ "slug": product->slug.current, displayName, image, hover } }`,
  settings: `*[_type == "siteSettings"][0] { address, social, stats }`,
};
