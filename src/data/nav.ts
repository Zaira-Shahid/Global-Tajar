
import { local, shop } from "@/lib/images";

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  // "Products" is rendered as the mega menu (see productMenu)
  { label: "Private Label", href: "/private-label" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Quality", href: "/quality" },
  { label: "Leadership", href: "/leadership" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export type Division = {
  key: "leather" | "rice" | "salt" | "honey";
  label: string;
  href: string;
  image: string;
  blurb: string;
  links: NavLink[];
};

export const divisions: Division[] = [
  {
    key: "leather",
    label: "Leather Goods",
    href: "/leather",
    image: shop("MAR07429_1_1_-min_1_1.jpg", 400),
    blurb: "Handcrafted full-grain leather, made in Pakistan.",
    links: [
      { label: "Travel Bags", href: "/leather/travel-bags" },
      { label: "Backpacks", href: "/leather/backpacks" },
      { label: "Business & Office", href: "/leather/business-office" },
      { label: "Women's Bags", href: "/leather/womens-bags" },
      { label: "Small Leather Goods", href: "/leather/small-leather-goods" },
      { label: "Belts & Gloves", href: "/leather/belts-gloves" },
      { label: "Leather Jackets", href: "/leather/leather-jackets" },
      { label: "Corporate & Gift Sets", href: "/leather/corporate-gift-sets" },
    ],
  },
  {
    key: "rice",
    label: "Premium Rice",
    href: "/rice",
    image: local("rice-white-on-mat"),
    blurb: "Super Kernel, 1121, 1509 and IRRI export grades.",
    links: [
      { label: "Super Kernel Basmati", href: "/rice/super-kernel-basmati" },
      { label: "1121 Basmati", href: "/rice/1121-basmati" },
      { label: "1509 Basmati", href: "/rice/1509-basmati" },
      { label: "PK-386", href: "/rice/pk-386" },
      { label: "IRRI-6 / IRRI-9", href: "/rice/irri-6-irri-9" },
      { label: "Broken Rice", href: "/rice/broken-rice" },
    ],
  },
  {
    key: "salt",
    label: "Pink Himalayan Salt",
    href: "/salt",
    image: local("salt-pink-jar"),
    blurb: "Edible, décor, spa and industrial Khewra salt.",
    links: [
      { label: "Edible Pink Salt", href: "/salt/edible-pink-salt" },
      { label: "Black & White Himalayan", href: "/salt/black-white-himalayan" },
      { label: "Lamps & Décor", href: "/salt/lamps-decor" },
      { label: "Cooking Blocks", href: "/salt/cooking-blocks" },
      { label: "Bath & Spa", href: "/salt/bath-spa" },
      { label: "Animal Lick", href: "/salt/animal-lick" },
      { label: "Industrial Salt", href: "/salt/industrial-salt" },
    ],
  },
  {
    key: "honey",
    label: "Natural Honey",
    href: "/honey",
    image: local("sidr-honey"),
    blurb: "A selection of floral honey varieties for wholesale and export.",
    links: [
      { label: "Sidr (Beri) Honey", href: "/honey/sidr-honey" },
      { label: "Acacia (Palosa) Honey", href: "/honey/acacia-honey" },
      { label: "Wildflower Honey", href: "/honey/wildflower-honey" },
      { label: "Wild Forest Honey", href: "/honey/wild-forest-honey" },
      { label: "Orange Blossom Honey", href: "/honey/orange-blossom-honey" },
      { label: "Mountain Honey", href: "/honey/mountain-honey" },
    ],
  },
];

export const quickLinks: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Quality & Certifications", href: "/quality" },
  { label: "Private Label / OEM", href: "/private-label" },
  { label: "Packaging", href: "/private-label#packaging" },
  { label: "Global Reach", href: "/global-reach" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

// TODO(verify): show only certifications the client confirms.
export const certBadges = ["ISO 9001:2015", "SGS", "HACCP", "TDAP", "EXIM Bank"];

/** Request the catalogue via the quote system until a real PDF is supplied. */
export const catalogueHref = "/contact?request=catalogue";
