import { posts } from "@/components/sections/blog";
import { getPostId } from "@/components/sections/blog/post-item";
import { experience } from "@/components/sections/experience/experience-details";
import { projects } from "@/components/sections/projects";
import { getProjectId } from "@/components/sections/projects/project-card";
import { skillGroups } from "@/components/sections/skills";

import type { SearchEntry } from "./search";

/** Everything the search box can find, read from the same data the page shows. */
export const searchEntries: SearchEntry[] = [
  {
    id: "experience",
    section: "Work",
    title: experience.company,
    href: "/#work",
    lines: [
      experience.role,
      ...experience.bullets,
      experience.technologies.join(" · "),
    ],
  },
  ...projects.map((project) => ({
    id: getProjectId(project),
    section: "Projects",
    title: project.name,
    href: `/#${getProjectId(project)}`,
    lines: [
      project.description,
      project.technologies.map(({ name }) => name).join(" · "),
    ],
  })),
  ...posts.map((post) => ({
    id: getPostId(post),
    section: "Blog",
    title: post.title,
    href: post.href ?? `/#${getPostId(post)}`,
    lines: [post.description, post.tags.join(" · ")],
  })),
  ...skillGroups.map((group) => ({
    id: `skills-${group.number}`,
    section: "Skills",
    title: group.title,
    href: "/#skills",
    lines: group.skills.map(({ name }) => name),
  })),
];
