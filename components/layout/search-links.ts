import {
  Activity,
  BriefcaseBusiness,
  FileText,
  FolderCode,
  House,
  Layers,
  Mail,
  Newspaper,
  Send,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa";
import { SiDiscord, SiGithub, SiX } from "react-icons/si";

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
      { title: "Resume", href: "/resume", icon: FileText },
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
      { title: "X (Twitter)", href: "https://x.com/nocturdev", icon: SiX },
      {
        title: "LinkedIn",
        href: "https://www.linkedin.com/in/anurag-rawat-93964a37b/",
        icon: FaLinkedin,
      },
      {
        title: "Discord",
        href: "https://discord.com/users/1011660964044742707",
        icon: SiDiscord,
      },
      { title: "Email", href: "mailto:anuragrawat0608@gmail.com", icon: Mail },
    ],
  },
];
