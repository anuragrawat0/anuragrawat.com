import type { IconType } from "react-icons";
import {
  SiDocker,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiStripe,
  SiTypescript,
} from "react-icons/si";

type Technology = {
  name: string;
  icon: IconType;
  /** The official site */
  href: string;
};

type ExperienceDetails = {
  company: string;
  logo: string;
  role: string;
  location: string;
  dates: string;
  technologies: readonly Technology[];
  bullets: readonly string[];
};

export const experience: ExperienceDetails = {
  company: "Nexvia Technologies",
  logo: "/images/nexvia.webp",
  role: "Full-Stack Developer Intern",
  location: "India - Remote",
  dates: "Oct, 2026 - Dec, 2026",
  technologies: [
    { name: "Next.js", icon: SiNextdotjs, href: "https://nextjs.org/" },
    {
      name: "TypeScript",
      icon: SiTypescript,
      href: "https://www.typescriptlang.org/",
    },
    { name: "NestJS", icon: SiNestjs, href: "https://nestjs.com/" },
    {
      name: "PostgreSQL",
      icon: SiPostgresql,
      href: "https://www.postgresql.org/",
    },
    { name: "Docker", icon: SiDocker, href: "https://www.docker.com/" },
    { name: "Stripe", icon: SiStripe, href: "https://stripe.com/" },
  ],
  bullets: [
    "Designed and built ClinikOS, a multi-tenant clinic management platform.",
    "Designed and built FreightLink, a marketplace for shippers and carriers.",
    "Developed appointment booking, medical records and video consultations.",
    "Integrated online payments, live shipment tracking and role-based access.",
    "Prevented double bookings and duplicate payments, backed by automated tests.",
  ],
};
