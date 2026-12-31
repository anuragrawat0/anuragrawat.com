import {
  Activity,
  BriefcaseBusiness,
  FolderCode,
  House,
  Layers,
  Mail,
  Newspaper,
  Send,
  type LucideIcon,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { IconType } from "react-icons";

export type SearchLink = {
  title: string;
  href: string;
  icon: LucideIcon | IconType;
};

/** Shown while the search box is empty, and searchable by title. */
export const searchLinkGroups: { heading: string; links: SearchLink[] }[] = [
  {
    heading: "Menu",
    links: [
      { title: "Home", href: "/", icon: House },
      { title: "Projects", href: "/#projects", icon: FolderCode },
      { title: "Work", href: "/#work", icon: BriefcaseBusiness },
      { title: "Blog", href: "/#blog", icon: Newspaper },
    ],
  },
  {
    heading: "Portfolio",
    links: [
      { title: "GitHub activity", href: "/#github", icon: Activity },
      { title: "Skills", href: "/#skills", icon: Layers },
      { title: "Newsletter", href: "/#newsletter", icon: Send },
    ],
  },
  {
    heading: "Connect",
    links: [
      {
        title: "GitHub",
        href: "https://github.com/anuragrawat0",
        icon: SiGithub,
      },
      { title: "Email", href: "mailto:anuragrawat0608@gmail.com", icon: Mail },
    ],
  },
];
