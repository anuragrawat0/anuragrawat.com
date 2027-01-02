import type { Metadata } from "next";

import {
  FullWidthLine,
  ProjectGrid,
  projects,
  SectionLine,
} from "@/components/sections/projects";
import { MiniProjectRow } from "@/components/sections/projects/mini-project-row";
import { miniProjects } from "@/components/sections/projects/mini-projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects built by Anurag Rawat.",
};

/** Boxes on the page. The ones without a project yet stay empty. */
const BOXES = 6;

export default function ProjectsPage() {
  return (
    <div className="font-sans">
      <section className="relative">
        <header>
          <div className="relative px-4">
            <h1 className="py-2 text-3xl font-medium tracking-tight">
              Projects
            </h1>
            <FullWidthLine className="bottom-0" />
          </div>
          <div className="relative px-4 py-4">
            <p className="text-muted-foreground">
              Things I have built, newest first.
            </p>
            <SectionLine className="bottom-0" />
          </div>
        </header>

        <ProjectGrid projects={projects} boxes={BOXES} />
      </section>

      <section id="mini-projects">
        <header className="relative px-4">
          <FullWidthLine className="top-0" />
          <h2 className="py-2 text-3xl font-medium tracking-tight">
            Mini Projects
          </h2>
          <FullWidthLine className="bottom-0" />
        </header>
        <ul>
          {miniProjects.map((project, i) => (
            <li key={project.name} className="relative">
              <MiniProjectRow project={project} />
              {/* The last line closes the section, so it is full width */}
              {i < miniProjects.length - 1 ? (
                <SectionLine className="bottom-0" />
              ) : (
                <FullWidthLine className="bottom-0" />
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
