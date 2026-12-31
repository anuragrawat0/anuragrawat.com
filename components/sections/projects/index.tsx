import {
  SiDrizzle,
  SiFastapi,
  SiFastify,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSocketdotio,
  SiStripe,
  SiTypescript,
  SiVite,
} from "react-icons/si";

import { ProjectCard, type Project } from "./project-card";

const nextjs = { name: "Next.js", icon: SiNextdotjs };
const typescript = { name: "TypeScript", icon: SiTypescript, color: "#3178c6" };
const postgresql = { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" };

export const projects: Project[] = [
  {
    name: "ClinikOS",
    year: "2026",
    description: "Multi-tenant clinic management system.",
    image: "/images/projects/clinikos.webp",
    technologies: [
      nextjs,
      typescript,
      { name: "NestJS", icon: SiNestjs, color: "#e0234e" },
      postgresql,
      { name: "Drizzle", icon: SiDrizzle, color: "#84b80b" },
      { name: "Stripe", icon: SiStripe, color: "#635bff" },
    ],
  },
  {
    name: "FreightLink",
    year: "2026",
    description: "Freight marketplace with bidding and live tracking.",
    image: "/images/projects/freightlink.webp",
    technologies: [
      nextjs,
      typescript,
      { name: "Fastify", icon: SiFastify },
      postgresql,
      { name: "Prisma", icon: SiPrisma, color: "#5a67d8" },
      { name: "Socket.IO", icon: SiSocketdotio },
    ],
  },
  {
    name: "Lulu-TV",
    year: "2025",
    description: "IPTV streaming by language, country and region.",
    image: "/images/projects/lulu-tv.webp",
    live: true,
    technologies: [
      { name: "React", icon: SiReact, color: "#149eca" },
      typescript,
      { name: "Vite", icon: SiVite, color: "#9135ff" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
    ],
  },
];

const rows = Array.from({ length: Math.ceil(projects.length / 2) }, (_, i) =>
  projects.slice(i * 2, i * 2 + 2),
);

export function Projects() {
  return (
    <section id="projects" className="relative w-full font-sans">
      <header className="relative px-4">
        <FullWidthLine className="top-0" />
        <h2 className="py-2 text-3xl font-medium tracking-tight">Projects</h2>
        <FullWidthLine className="bottom-0" />
      </header>

      <div className="relative flex flex-col gap-4 py-4">
        {/* Gutter lines between the two columns */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-4.5 -translate-x-1/2 border-x border-line max-sm:hidden"
        />

        {rows.map((row) => (
          <div key={row[0].name} className="relative grid gap-4 sm:grid-cols-2">
            <FullWidthLine className="top-0 max-sm:hidden" />
            {/* An odd last project leaves its right cell empty on purpose */}
            {row.map((project) => (
              <div key={project.name} className="max-sm:border-y max-sm:border-line">
                <ProjectCard project={project} />
              </div>
            ))}
            <FullWidthLine className="bottom-0 max-sm:hidden" />
          </div>
        ))}
      </div>

      <div className="relative">
        <FullWidthLine className="top-0" />
      </div>
    </section>
  );
}

export function FullWidthLine({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 w-screen -translate-x-1/2 border-t border-line ${className}`}
    />
  );
}
