import type { Metadata } from "next";
import { ArrowUpRight, ChevronLeft, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiGithub } from "react-icons/si";

import {
  FullWidthLine,
  projects,
  SectionLine,
} from "@/components/sections/projects";
import {
  getProjectHref,
  getProjectSlug,
  type Project,
  ProjectMeta,
  ProjectTechnologies,
} from "@/components/sections/projects/project-card";

// Only the projects in the list have a page
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: getProjectSlug(project) }));
}

async function getProject(params: PageProps<"/projects/[slug]">["params"]) {
  const { slug } = await params;
  return projects.find((project) => getProjectSlug(project) === slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject(params);
  return { title: project?.name, description: project?.description };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = await getProject(params);
  if (!project) notFound();

  // No loop: the first project has no previous one, the last has no next one
  const index = projects.indexOf(project);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next: Project | undefined = projects[index + 1];

  return (
    <article className="font-sans">
      <div className="relative px-4 py-3">
        <Link
          href="/projects"
          aria-label="Back to all projects"
          className="group/back inline-flex items-center gap-1.5 font-medium outline-none focus-visible:underline"
        >
          <ChevronLeft
            aria-hidden="true"
            className="-ml-1 size-[18px] text-muted-foreground transition-colors group-hover/back:text-foreground"
          />
          Projects/{project.name}
        </Link>
        <FullWidthLine className="bottom-0" />
      </div>

      <div className="relative p-4">
        <div className="rounded-[10px] border border-[#d1d1d1] dark:border-[#313131]">
          {/* The gap is a border, not padding, so it stays even at every zoom level */}
          <div className="border-2 border-transparent">
            <Image
              src={project.image}
              alt={`${project.name} home page`}
              width={1200}
              height={630}
              priority
              unoptimized
              className="aspect-1200/630 w-full rounded-[8px] border border-[#d1d1d1] object-cover object-top dark:border-[#313131]"
            />
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-2 divide-x divide-line">
        <SectionLine className="top-0" />
        <ProjectLink
          href={project.source}
          icon={<SiGithub aria-hidden="true" className="size-[15px]" />}
        >
          GitHub
        </ProjectLink>
        <ProjectLink
          href={project.website}
          icon={<Globe aria-hidden="true" className="size-4" />}
        >
          Website
        </ProjectLink>
        <SectionLine className="bottom-0" />
      </div>

      <div className="relative px-4 pt-4 pb-6">
        <div className="group/project">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-[1.4rem] leading-tight font-medium">
              {project.name}
            </h1>
            <ProjectMeta project={project} />
          </div>
          <div className="mt-3 flex">
            <ProjectTechnologies project={project} />
          </div>
        </div>

        <ul className="mt-5 flex flex-col gap-3 text-pretty text-muted-foreground">
          {project.points.map((point) => (
            <li
              key={point}
              className="relative pl-4 before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:rounded-full before:bg-muted-foreground/60"
            >
              {/* Every odd piece was between ** ** */}
              {point.split("**").map((text, i) =>
                i % 2 === 1 ? (
                  <strong key={i} className="font-medium text-foreground">
                    {text}
                  </strong>
                ) : (
                  text
                ),
              )}
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label="More projects" className="relative grid grid-cols-2 gap-3 p-4">
        <FullWidthLine className="top-0" />
        {previous && <MoreProjectLink project={previous} label="← Previous" />}
        {next && (
          // Stays on the right when there is no previous project
          <MoreProjectLink
            project={next}
            label="Next →"
            className="col-start-2 text-right"
          />
        )}
        <FullWidthLine className="bottom-0" />
      </nav>
    </article>
  );
}

// Same boxes as at the end of a project on https://ramx.in, with the bolder
// border of the Nexvia logo
function MoreProjectLink({
  project,
  label,
  className = "",
}: {
  project: Project;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={getProjectHref(project)}
      className={`rounded-[10px] border-2 border-[#b0b0b0] px-4 py-3.5 outline-none transition-colors hover:border-foreground focus-visible:border-foreground dark:border-[#4a4a4a] dark:hover:border-foreground dark:focus-visible:border-foreground ${className}`}
    >
      <span className="block font-mono text-[11px] text-muted-foreground">
        {label}
      </span>
      <span className="block font-semibold">{project.name}</span>
    </Link>
  );
}

/** Faded and not clickable when there is no address. */
function ProjectLink({
  href,
  icon,
  children,
}: {
  href?: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const className = "flex items-center justify-center gap-1.5 py-[11px]";

  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        className={`${className} cursor-not-allowed opacity-40 select-none`}
      >
        {icon}
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} group/link relative outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset`}
    >
      {icon}
      {/* A plain underline: a sliding line looks thick and blurry while it moves */}
      <span className="relative underline-offset-4 group-hover/link:underline">
        {children}
        <ArrowUpRight
          aria-hidden="true"
          className="absolute top-1/2 left-full ml-1 size-4 -translate-y-1/2 opacity-0 group-hover/link:opacity-100"
        />
      </span>
    </a>
  );
}
