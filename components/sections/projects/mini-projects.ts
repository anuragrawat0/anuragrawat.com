import { slugify } from "@/lib/utils";

export type MiniProject = {
  name: string;
  year: string;
  description: string;
  source: string;
};

/** Small projects from GitHub, newest first. */
export const miniProjects: MiniProject[] = [
  {
    name: "Retro Chat",
    year: "2025",
    description:
      "Retro-styled chat app. Join a room and talk in real time over WebSockets.",
    source: "https://github.com/anuragrawat0/Retro-chat",
  },
  {
    name: "Shopnest",
    year: "2025",
    description:
      "Online store with a cart, coupons, Stripe payments and an admin dashboard with sales analytics.",
    source: "https://github.com/anuragrawat0/Shopnest",
  },
  {
    name: "Sleek Card",
    year: "2025",
    description: "Animated React card with a logo marquee and a dark mode button.",
    source: "https://github.com/anuragrawat0/Sleek-card",
  },
  {
    name: "Coursify",
    year: "2025",
    description:
      "Course-selling app with user and admin accounts, built with Express and MongoDB.",
    source: "https://github.com/anuragrawat0/Coursify",
  },
  {
    name: "Calculator",
    year: "2025",
    description: "Simple calculator in plain HTML, CSS and JavaScript.",
    source: "https://github.com/anuragrawat0/Calculator",
  },
  {
    name: "Quote Generator",
    year: "2025",
    description: "Shows a random quote and shares it to X in one click.",
    source: "https://github.com/anuragrawat0/quote-generator",
  },
];

/** Lets the search box link straight to a row. */
export function getMiniProjectId(project: MiniProject) {
  return `mini-${slugify(project.name)}`;
}
