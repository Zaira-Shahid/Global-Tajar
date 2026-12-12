import { gt } from "@/lib/images";

// Fields follow brief §9.3. Titles are the ONE confirmed title per person (§9.4). Empty strings = hide the UI element.
export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  photo: string;
  /** 2-line card bio */
  bio: string;
  /** Modal bio — same as `bio` until the client supplies full bios. TODO(client-bio) */
  fullBio: string;
  years?: number;
  expertise: string[];
  languages: string[];
  linkedin: string; // TODO(client-linkedin): button is hidden while empty
  email: string;
  whatsapp: string;
  order: number;
  showOnHome: boolean;
};

export const ceo = {
  name: "Col Dr Talat Mehmood (Retd)",
  title: "Founder & CEO",
  photo: gt("ceo1.png"),
  // Education line intentionally hidden until the client provides it (brief §9.4).
  education: "",
  fullBio:
    "With over 15 years of experience in Pakistan's export sector, he founded Global Tajar with a clear mission: to build a world-class export operation that international buyers could rely on for quality, transparency and consistency. He has personally overseen the export of hundreds of containers to clients across Europe, the Middle East and North America. Under his leadership Global Tajar has grown from a single-product salt exporter into a multi-category B2B export company trusted by 500+ buyers in 40+ countries.",
  // TODO(client-message): placeholder adapted from the bio above; the client will supply the real letter (+ signature).
  message:
    "I founded Global Tajar with a clear mission: to build a world-class export operation that international buyers can rely on for quality, transparency and consistency. Under our leadership the company has grown from a single-product salt exporter into a multi-category B2B export house trusted by 500+ buyers in 40+ countries.",
  stats: [
    { value: 15, label: "Years experience" },
    { value: 500, label: "Buyers served" },
    { value: 40, label: "Countries" },
  ],
  linkedin: "",
};

export const team: TeamMember[] = [
  {
    slug: "azam-hussain-turk",
    name: "Azam Hussain Turk",
    title: "Co-Founder",
    photo: gt("azam2.jpg"),
    bio: "20+ years leading international export operations, global sourcing and premium trade partnerships across multiple markets.",
    fullBio: "20+ years leading international export operations, global sourcing and premium trade partnerships across multiple markets.",
    years: 20,
    expertise: ["Export operations", "Global sourcing", "Trade partnerships"],
    languages: [],
    linkedin: "",
    email: "",
    whatsapp: "",
    order: 1,
    showOnHome: true,
  },
  {
    slug: "ch-irfan-mansoor",
    name: "Ch. Irfan Mansoor",
    title: "Director",
    photo: gt("arfan.webp"),
    bio: "Manages international client relations, export operations and strategic business development across global B2B markets.",
    fullBio: "Manages international client relations, export operations and strategic business development across global B2B markets.",
    expertise: ["Client relations", "Export operations", "Business development"],
    languages: [],
    linkedin: "",
    email: "",
    whatsapp: "",
    order: 2,
    showOnHome: true,
  },
  {
    slug: "dr-arslan-muneer-turk",
    name: "Dr. Arslan Muneer Turk",
    title: "Marketing & Sales Director",
    photo: gt("arslan1.png"),
    bio: "Expert in international sales management, export compliance and building strong worldwide business relationships.",
    fullBio: "Expert in international sales management, export compliance and building strong worldwide business relationships.",
    expertise: ["International sales", "Export compliance", "Business relationships"],
    languages: [],
    linkedin: "",
    email: "",
    whatsapp: "",
    order: 3,
    showOnHome: true,
  },
  {
    slug: "ch-umair",
    name: "Ch. Umair",
    title: "Marketing & Media Manager",
    photo: gt("umair.png"),
    bio: "Specialises in digital branding, international marketing strategy and modern growth for global export businesses.",
    fullBio: "Specialises in digital branding, international marketing strategy and modern growth for global export businesses.",
    expertise: ["Digital branding", "International marketing", "Online growth"],
    languages: [],
    linkedin: "",
    email: "",
    whatsapp: "",
    order: 4,
    showOnHome: true,
  },
];

// "What makes our team different" (current Leadership page). TODO(client-confirm): 60+ years combined.
export const teamStrengths = [
  { title: "Global Trade Expertise", text: "60+ years of combined international trade experience across three continents." },
  { title: "Multilingual Support", text: "We communicate in English, Arabic and Urdu — no language barrier in your trade relationship." },
  { title: "Responsive & Fast", text: "24-hour inquiry response. WhatsApp available for all active accounts." },
];
