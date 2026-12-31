"use client";

import {
  SiGithub,
  SiX,
  SiDiscord,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/anuragrawat0",
    icon: SiGithub,
  },
  {
    name: "Twitter",
    href: "https://x.com/nocturdev",
    icon: SiX,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/anurag-rawat-93964a37b/",
    icon: FaLinkedin,
  },
  {
    name: "Discord",
    href: "https://discord.com/users/1011660964044742707",
    icon: SiDiscord,
  },
];

export function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-[7px]">
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 rounded-[6px] bg-muted px-2 py-1 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-muted-foreground/10 hover:text-foreground"
          >
            <Icon className="size-4" />
            <span>{social.name}</span>
          </a>
        );
      })}
    </div>
  );
}