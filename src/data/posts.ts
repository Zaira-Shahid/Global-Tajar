import { local, shop } from "@/lib/images";

// TODO(client-content): these three starter articles are written from facts on the current site and the brief, plus general
// trade knowledge. They need the client's review and sign-off before launch (especially the "to be confirmed" figures).
export type PostBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  category: "Leather" | "Rice" | "Salt" | "Export guides" | "News";
  title: string;
  excerpt: string;
  cover: string;
  date: string; // ISO
  readMinutes: number;
  related: { label: string; href: string }[];
  body: PostBlock[];
};

export const blogCategories = ["Leather", "Rice", "Salt", "Export guides", "News"] as const;

export const posts: Post[] = [
  {
    slug: "sourcing-leather-goods-from-pakistan",
    category: "Export guides",
    title: "Sourcing Leather Goods from Pakistan: A Buyer's Guide",
    excerpt: "What you can source, how minimum orders and customisation work, and the six steps from first inquiry to delivery.",
    cover: shop("BELTS_GROUP-min_1.jpg", 1200),
    date: "2026-12-13",
    readMinutes: 4,
    related: [
      { label: "Browse the leather catalogue", href: "/leather" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Private label & OEM", href: "/private-label" },
    ],
    body: [
      { type: "p", text: "Pakistan has a long tradition of leather manufacturing, and its factories in Sialkot and Lahore supply bags, wallets, belts, gloves and jackets to buyers in Europe, North America and the Gulf. This guide explains how sourcing from Pakistan works in practice — and what to prepare before you send your first inquiry." },
      { type: "h2", text: "What you can source" },
      { type: "p", text: "Global Tajar works with partner factories across eight leather categories:" },
      { type: "ul", items: ["Travel bags — duffles, toiletry kits and passport holders", "Backpacks and rucksacks", "Business and office — briefcases, messenger bags, satchels, padfolios", "Women's bags — totes, handbags, mini totes, makeup bags", "Small leather goods — wallets, card holders, belt bags, desk accessories", "Belts and gloves", "Men's and women's leather jackets", "Corporate and gift sets"] },
      { type: "h2", text: "Minimum orders and lead time" },
      { type: "p", text: "Leather goods start at 100 pieces per style (confirmed per product on your quotation). Lead time depends on the style, the quantity and any customisation, and is confirmed on your quotation. If you want to test the market first, ask about a smaller trial order — we can sometimes accommodate one." },
      { type: "h2", text: "Customisation and private label" },
      { type: "p", text: "Most styles can be produced under your own brand. Typical options include logo embossing or debossing, custom colours, linings, hardware, labels and barcodes, and custom packaging. Send your logo and any colour references with your inquiry so samples can be prepared with your branding." },
      { type: "h2", text: "How an order works" },
      { type: "ul", items: ["Inquiry — tell us the styles, quantities and destination", "Quotation and samples — specifications, MOQ, lead time and payment terms confirmed", "Order and production — typically after a 30% advance payment", "Quality inspection — pre-shipment checks, with third-party inspection available", "Shipping and documents — FCL, LCL or air freight with the full document set", "Delivery and after-sales support"] },
      { type: "h2", text: "Shipping terms and documents" },
      { type: "p", text: "We quote EXW, FOB (Karachi or Lahore) and CIF, and can arrange door-to-door logistics on request. Every shipment comes with a commercial invoice, packing list, bill of lading or airway bill and certificate of origin, plus any additional certificates your market requires." },
      { type: "h2", text: "A checklist for your first inquiry" },
      { type: "ul", items: ["The styles you are interested in (a product link is enough)", "Quantity per style and colour", "Whether you need private label, and your artwork", "Destination port and preferred shipping term", "Your target delivery window"] },
    ],
  },
  {
    slug: "basmati-rice-grades-explained",
    category: "Rice",
    title: "Basmati Rice Grades Explained: 1121, 1509 and Super Kernel",
    excerpt: "Grain length, steam versus sella, and how to specify the right Basmati and long-grain rice in an inquiry.",
    cover: local("rice-basmati-grains"),
    date: "2026-12-13",
    readMinutes: 4,
    related: [
      { label: "Explore our rice range", href: "/rice" },
      { label: "Super Kernel Basmati", href: "/rice/super-kernel-basmati" },
      { label: "1121 Basmati", href: "/rice/1121-basmati" },
    ],
    body: [
      { type: "p", text: "Buyers often ask which Basmati to choose. The short answer depends on your market, your customers' cooking habits and your budget. This guide explains the main varieties Global Tajar exports and the terms you will see on a specification." },
      { type: "h2", text: "Super Kernel Basmati" },
      { type: "p", text: "Super Kernel is an extra-long-grain, aged Basmati with a grain length of 8.3 mm and above and a distinctive aroma. Our Super Kernel is SGS certified and available as white (steam), sella (parboiled, golden and creamy) and brown." },
      { type: "h2", text: "1121 Basmati" },
      { type: "p", text: "1121 is known for very long grains that elongate dramatically when cooked — up to about 22 mm for 1121 Sella. It is a favourite in Gulf and EU markets and is available as steam, white sella and golden sella." },
      { type: "h2", text: "1509 Basmati" },
      { type: "p", text: "1509 is an early-maturing Basmati variety, available in steam and sella finishes. Ask us for current specifications and availability." },
      { type: "h2", text: "Steam versus sella" },
      { type: "ul", items: ["Steam (white) — non-parboiled rice, creamy-white in colour", "Sella — parboiled before milling, giving a golden or creamy colour, firmer grains and less breakage when cooked"] },
      { type: "h2", text: "Long-grain and broken rice" },
      { type: "p", text: "PK-386 and IRRI-6 / IRRI-9 are long-grain, non-Basmati rice used for volume and food-service. IRRI-6 is available with 5% or 25% brokens. Broken rice is also supplied as 100%, 25% and 5% broken grades for industrial and processing buyers." },
      { type: "h2", text: "What to include in your inquiry" },
      { type: "ul", items: ["Variety and finish (for example 1121 Golden Sella)", "Quantity — minimum 5 MT for Basmati and 10 MT for IRRI-6", "Packing: retail packs of 1, 2, 5 or 10 kg, or 25 / 50 kg PP or jute bags, with or without your branding", "Destination port and shipping term", "Any inspection or certificate you require"] },
      { type: "p", text: "Specifications such as moisture, broken percentage, purity and crop year are confirmed on quotation." },
    ],
  },
  {
    slug: "pink-himalayan-salt-grades-and-mesh-sizes",
    category: "Salt",
    title: "Pink Himalayan Salt: Grades, Mesh Sizes and Uses",
    excerpt: "From fine table salt to chunks and lamps — how Himalayan salt is graded and what each grade is used for.",
    cover: local("salt-pink-jar"),
    date: "2026-12-13",
    readMinutes: 3,
    related: [
      { label: "Explore our salt range", href: "/salt" },
      { label: "Edible pink salt", href: "/salt/edible-pink-salt" },
      { label: "Salt lamps & décor", href: "/salt/lamps-decor" },
    ],
    body: [
      { type: "p", text: "Pink Himalayan salt is mined at Khewra in Pakistan's Punjab. Global Tajar began exporting it to Europe in 2013, and it remains one of our core products. Here is how it is graded and what each grade is typically used for." },
      { type: "h2", text: "Edible salt grades" },
      { type: "ul", items: ["Fine — 0.3 to 0.5 mm: table salt, retail jars and shakers", "Medium: culinary use and packing", "Coarse — 2 to 5 mm: grinder bottles and brining", "Granules and chunks: cooking, décor and bath use"] },
      { type: "p", text: "Sizes for medium grades, granules and chunks are confirmed on quotation — tell us the grain size you need." },
      { type: "h2", text: "Beyond edible salt" },
      { type: "ul", items: ["Black salt (kala namak) and white Himalayan salt", "Salt lamps and décor — natural, carved and USB lamps, candle holders", "Cooking blocks — plates, slabs, bowls and shot glasses", "Bath and spa — bath salt, massage stones, tiles and bricks", "Animal lick blocks and industrial salt for de-icing and water softening"] },
      { type: "h2", text: "Minimum orders and packaging" },
      { type: "p", text: "Bulk salt starts at 1 metric ton, salt lamps at 500 pieces and retail jar packs at 2,000 units. Bulk salt is supplied in 25 kg bags or by the ton. For retail, we can fill glass or PET jars and grinder bottles with your private label." },
      { type: "h2", text: "How to specify your order" },
      { type: "ul", items: ["Product and grade (for example fine edible, 0.3–0.5 mm)", "Quantity and packing format", "Private-label artwork, if any", "Destination and shipping term"] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
/** Home-page teaser (latest 3). */
export const latestPosts = posts.slice(0, 3).map((p) => ({ slug: p.slug, category: p.category, title: p.title, cover: p.cover }));
