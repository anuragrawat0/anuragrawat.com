import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IconType } from "react-icons";

import { TechnologyBadge } from "@/components/sections/experience/technology-hover";
import { slugify } from "@/lib/utils";

export type ProjectTechnology = {
  name: string;
  icon: IconType;
  /** Brand colour shown on hover. Omit for black/white logos. */
  color?: string;
};

export type Project = {
  name: string;
  year: string;
  description: string;
  image: string;
  technologies: ProjectTechnology[];
  /** What was built. Text between ** ** is bold. */
  points: string[];
  /** The code on GitHub. Leave out when it is not public. */
  source?: string;
  /** The running site. Leave out when it is not live. */
  website?: string;
};

export function getProjectSlug(project: Project) {
  return slugify(project.name);
}

export function getProjectHref(project: Project) {
  return `/projects/${getProjectSlug(project)}`;
}

/** Lets a link point straight to a card. */
export function getProjectId(project: Project) {
  return `project-${getProjectSlug(project)}`;
}

/** A box kept free for a project that is not added yet. Same height as a card. */
export function EmptyProjectCard() {
  return (
    <div aria-hidden="true" className="p-2">
      <div className="aspect-1200/630 w-full bg-muted/40 inset-ring-1 inset-ring-foreground/10" />
      <div className="h-30" />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className="relative overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.name} home page`}
          width={1200}
          height={630}
          // One full-size file: resized copies turn blurry when the page is zoomed in
          unoptimized
          className="aspect-1200/630 w-full object-cover object-top grayscale touch:grayscale-0 will-change-[filter,scale] transition-[filter,scale] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-focus-within/project:grayscale-0 group-hover/project:grayscale-0 motion-safe:group-hover/project:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 inset-ring-1 inset-ring-foreground/15"
        />
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-medium">
            {project.name}
          </h3>

          <ProjectMeta project={project} />
        </div>

        <p className="mt-1.5 text-sm text-muted-foreground">{project.description}</p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <ProjectTechnologies project={project} />

          <ArrowRight
            aria-hidden="true"
            className="size-4 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-[opacity,translate] duration-300 group-focus-within/project:translate-x-0 group-focus-within/project:opacity-100 group-hover/project:translate-x-0 group-hover/project:opacity-100"
          />
        </div>
      </div>
    </>
  );

  return (
    <article id={getProjectId(project)} className="group/project relative h-full transition-colors duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] hover:bg-muted/50">
      <Link
        href={getProjectHref(project)}
        aria-label={project.name}
        className="flex h-full flex-col p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        {content}
      </Link>
    </article>
  );
}

/** The live dot and the year. A project is live when it has a website. */
export function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
      {project.website && (
        <span className="flex items-center gap-1.5 font-medium text-foreground">
          <span aria-hidden="true" className="live-glow size-1.5 rounded-full bg-green-500" />
          Live
        </span>
      )}
      <span className="tabular-nums">{project.year}</span>
    </div>
  );
}

/** Icons that take their brand colour when the group/project around them is hovered. */
export function ProjectTechnologies({ project }: { project: Project }) {
  return (
    <ul aria-label="Technologies" className="flex items-center -space-x-1">
      {project.technologies.map(({ name, icon: Icon, color }) => (
        <li
          key={name}
          className="flex"
          style={{ "--brand": color ?? "var(--foreground)" } as CSSProperties}
        >
          <TechnologyBadge
            name={name}
            icon={
              <Icon
                aria-hidden="true"
                className="size-4 text-muted-foreground touch:text-(--brand) transition-colors duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-focus-within/project:text-(--brand) group-hover/project:text-(--brand)"
              />
            }
          />
        </li>
      ))}
    </ul>
  );
}
