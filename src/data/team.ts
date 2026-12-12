import { gt } from "@/lib/images";

export type TeamMember = { name: string; title: string; photo: string; bio: string; linkedin?: string };

export const ceo = {
  name: "Col Dr Talat Mehmood (Retd)",
  title: "Founder & CEO",
  photo: gt("ceo1.png"),
  // Education line intentionally hidden until the client provides it.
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
    name: "Azam Hussain Turk",
    title: "Co-Founder",
    photo: gt("azam2.jpg"),
    bio: "20+ years leading international export operations, global sourcing and premium trade partnerships across multiple markets.",
  },
  {
    name: "Ch. Irfan Mansoor",
    title: "Director",
    photo: gt("arfan.webp"),
    bio: "Manages international client relations, export operations and strategic business development across global B2B markets.",
  },
  {
    name: "Dr. Arslan Muneer Turk",
    title: "Marketing & Sales Director",
    photo: gt("arslan1.png"),
    bio: "Expert in international sales management, export compliance and building strong worldwide business relationships.",
  },
  {
    name: "Ch. Umair",
    title: "Marketing & Media Manager",
    photo: gt("umair.png"),
    bio: "Specialises in digital branding, international marketing strategy and modern growth for global export businesses.",
  },
];
