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

import { ViewAll } from "@/components/ui/view-all";

import { EmptyProjectCard, ProjectCard, type Project } from "./project-card";

const nextjs = { name: "Next.js", icon: SiNextdotjs };
const typescript = { name: "TypeScript", icon: SiTypescript, color: "#3178c6" };
const postgresql = { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" };

export const projects: Project[] = [
  {
    name: "ClinikOS",
    year: "2026",
    description: "Multi-tenant clinic management system.",
    image: "/images/projects/clinikos.webp",
    source: "https://github.com/anuragrawat0/clinik-os",
    points: [
      "Built a **multi-tenant clinic platform** covering appointments, medical records, video consultations, billing and a patient portal, with **140+ REST endpoints** and **7 user roles** in a modular monolith.",
      "Reduced **patient chart payload size by ~90%** (567 KB to 53 KB) and **median response time by ~35%** (147 ms to 95 ms) through cursor pagination and moving latest-vitals selection into SQL.",
      "Secured clinic data with **PostgreSQL Row-Level Security**, role-based access and audit logs. **Prevented double bookings** with database exclusion constraints and **duplicate payment processing** with idempotent checkout and Stripe webhooks.",
      "Wrote **1,600+ automated tests** and set up **GitHub Actions CI** with 6 Playwright end-to-end workflows, migration rollback checks and log scans for leaked patient data.",
    ],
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
    source: "https://github.com/anuragrawat0/FrieghtLink",
    points: [
      "Built a **role-based freight marketplace** connecting shippers and verified carriers, covering load posting, bid negotiation, **live shipment tracking** with ETA, proof of delivery, and invoicing with **Stripe Checkout** (test mode).",
      "**Eliminated N+1 reads** by consolidating the shipper dashboard into a **single API request** with a constant query count at any data size; added composite indexes, client-side screen caching with prefetch, and 100 ms batching of socket-triggered refetches.",
      "**Prevented double-booking and duplicate payments** under concurrent requests using **serializable PostgreSQL transactions**, idempotency keys, and signature-verified Stripe webhooks.",
      "Designed a **modular-monolith REST API** with JWT authentication, ownership checks, and real-time **Socket.IO** updates, backed by **150+ automated tests**, including race-condition and replay cases.",
    ],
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
    website: "https://lulu-tv.netlify.app",
    points: [
      "Architected a **full-stack IPTV streaming platform** using FastAPI, React 19, TypeScript, and Vite, enabling **deep-linked channel browsing** across languages, countries, and regions with seamless playback and a responsive sticky-player UI.",
      "Improved backend performance with **in-memory caching**, async validation pipelines, and concurrency-controlled background tasks, reducing redundant API calls and achieving an **estimated 35–50% faster response time** for common user flows.",
      "Designed a **secure streaming layer** with tokenized proxy URLs, rate limiting, CORS protection, and HLS compatibility checks, enhancing stream reliability and backend robustness.",
      "Optimized frontend performance through debounced search, lazy loading, paginated fetching, and lightweight production builds, cutting **unnecessary requests by ~30–45%** and improving **perceived load speed by ~25–35%**.",
    ],
    technologies: [
      { name: "React", icon: SiReact, color: "#149eca" },
      typescript,
      { name: "Vite", icon: SiVite, color: "#9135ff" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
    ],
  },
];

/** The home page shows the first four, /projects shows them all. */
const HOME_PROJECTS = 4;

export function Projects() {
  return (
    <section id="projects" className="relative w-full font-sans">
      <header className="relative px-4">
        <FullWidthLine className="top-0" />
        <h2 className="py-2 text-3xl font-medium tracking-tight">Projects</h2>
        <FullWidthLine className="bottom-0" />
      </header>

      <ProjectGrid projects={projects.slice(0, HOME_PROJECTS)} />

      <div className="relative flex justify-center py-4">
        <SectionLine className="top-0" />
        <ViewAll label="Show All" href="/projects" />
        <FullWidthLine className="bottom-0" />
      </div>
    </section>
  );
}

/** Two columns of projects. `boxes` adds empty boxes up to that number. */
export function ProjectGrid({
  projects,
  boxes = projects.length,
}: {
  projects: Project[];
  boxes?: number;
}) {
  const cells = Array.from(
    { length: Math.max(boxes, projects.length) },
    (_, i): Project | undefined => projects[i],
  );
  const rows = Array.from({ length: Math.ceil(cells.length / 2) }, (_, i) =>
    cells.slice(i * 2, i * 2 + 2),
  );

  return (
    <div className="relative flex flex-col gap-4 py-4">
      {/* Gutter lines between the two columns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-4.5 -translate-x-1/2 border-x border-line max-sm:hidden"
      />

      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="relative grid gap-4 sm:grid-cols-2">
          <SectionLine className="top-0 max-sm:hidden" />
          {/* An odd last project leaves its right cell empty on purpose */}
          {row.map((project, i) => (
            <div
              key={project?.name ?? `empty-${i}`}
              className="max-sm:border-y max-sm:border-line"
            >
              {project ? <ProjectCard project={project} /> : <EmptyProjectCard />}
            </div>
          ))}
          <SectionLine className="bottom-0 max-sm:hidden" />
        </div>
      ))}
    </div>
  );
}

/** A line between the rows of a section. Stays inside the column. */
export function SectionLine({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 border-t border-line ${className}`}
    />
  );
}

/** The line above or below a section heading, across the whole window. */
export function FullWidthLine({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 w-screen -translate-x-1/2 border-t border-line ${className}`}
    />
  );
}
