import type { TechnologyName } from "./technology-icons";

type ExperienceDetails = {
  company: string;
  logo: string;
  role: string;
  location: string;
  dates: string;
  technologies: readonly TechnologyName[];
  bullets: readonly string[];
};

export const experience: ExperienceDetails = {
  company: "Nexvia Technologies",
  logo: "/images/nexvia.webp",
  role: "Full-Stack Developer Intern",
  location: "Remote",
  dates: "Oct, 2026 - Dec, 2026",
  technologies: [
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Docker",
    "Stripe",
  ],
  bullets: [
    "Designed and built ClinikOS, a multi-tenant clinic management platform.",
    "Designed and built FreightLink, a marketplace for shippers and carriers.",
    "Developed appointment booking, medical records and video consultations.",
    "Integrated online payments, live shipment tracking and role-based access.",
  ],
};
