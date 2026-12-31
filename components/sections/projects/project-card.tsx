import type { CSSProperties } from "react";
import Image from "next/image";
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
  live?: boolean;
  href?: string;
};

/** Lets the search box link straight to a project. */
export function getProjectId(project: Project) {
  return `project-${slugify(project.name)}`;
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
          className="aspect-1200/630 w-full object-cover object-top grayscale will-change-[filter,scale] transition-[filter,scale] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-focus-within/project:grayscale-0 group-hover/project:grayscale-0 motion-safe:group-hover/project:scale-[1.02]"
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

          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            {project.live && (
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <span aria-hidden="true" className="live-glow size-1.5 rounded-full bg-green-500" />
                Live
              </span>
            )}
            <span className="tabular-nums">{project.year}</span>
          </div>
        </div>

        <p className="mt-1.5 text-sm text-muted-foreground">{project.description}</p>

        <div className="mt-auto flex items-center justify-between pt-4">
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
                      className="size-4 text-muted-foreground transition-colors duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-focus-within/project:text-(--brand) group-hover/project:text-(--brand)"
                    />
                  }
                />
              </li>
            ))}
          </ul>

          {project.href && (
            <ArrowRight
              aria-hidden="true"
              className="size-4 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-[opacity,translate] duration-300 group-focus-within/project:translate-x-0 group-focus-within/project:opacity-100 group-hover/project:translate-x-0 group-hover/project:opacity-100"
            />
          )}
        </div>
      </div>
    </>
  );

  return (
    <article id={getProjectId(project)} className="group/project relative h-full transition-colors duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] hover:bg-muted/50">
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={project.name}
          className="flex h-full flex-col p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {content}
        </a>
      ) : (
        <div className="flex h-full flex-col p-2">{content}</div>
      )}
    </article>
  );
}
