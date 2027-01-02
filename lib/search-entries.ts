import { getPostId, posts } from "@/components/sections/blog/posts";
import { experience } from "@/components/sections/experience/experience-details";
import { projects } from "@/components/sections/projects";
import {
  getMiniProjectId,
  miniProjects,
} from "@/components/sections/projects/mini-projects";
import {
  getProjectHref,
  getProjectId,
} from "@/components/sections/projects/project-card";
import { skillGroups } from "@/components/sections/skills";

import type { SearchEntry, SearchLine } from "./search";

function toLines(...texts: string[]): SearchLine[] {
  return texts.map((text) => ({ text }));
}

/** Everything the search box can find, read from the same data the page shows. */
export const searchEntries: SearchEntry[] = [
  {
    id: "experience",
    section: "Work",
    title: experience.company,
    href: "/#work",
    lines: toLines(
      experience.role,
      ...experience.bullets,
      experience.technologies.map(({ name }) => name).join(" · "),
    ),
  },
  ...projects.map((project) => ({
    id: getProjectId(project),
    section: "Projects",
    title: project.name,
    href: getProjectHref(project),
    lines: [
      // The description is on the card, not on the project's own page
      {
        text: project.description,
        href: `/projects#${getProjectId(project)}`,
      },
      ...toLines(
        ...project.points.map((point) => point.replaceAll("**", "")),
        project.technologies.map(({ name }) => name).join(" · "),
      ),
    ],
  })),
  ...miniProjects.map((project) => ({
    id: getMiniProjectId(project),
    section: "Projects",
    title: project.name,
    href: `/projects#${getMiniProjectId(project)}`,
    lines: toLines(project.description),
  })),
  ...posts.map((post) => ({
    id: getPostId(post),
    section: "Blog",
    title: post.title,
    href: post.href ?? `/blog#${getPostId(post)}`,
    lines: toLines(post.description, post.tags.join(" · ")),
  })),
  ...skillGroups.map((group) => ({
    id: `skills-${group.number}`,
    section: "Skills",
    title: group.title,
    href: "/#skills",
    lines: toLines(...group.skills.map(({ name }) => name)),
  })),
];
