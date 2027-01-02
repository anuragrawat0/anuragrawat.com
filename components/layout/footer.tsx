import {
  PiDiscordLogoDuotone,
  PiEnvelopeSimpleDuotone,
  PiGithubLogoDuotone,
  PiLinkedinLogoDuotone,
  PiXLogoDuotone,
} from "react-icons/pi";

import { FullWidthLine } from "@/components/sections/projects";

import { NavigationLink } from "./navigation-link";

// Same addresses as the navbar, in header/navigation.tsx
const navigation = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/#work" },
  { name: "Blog", href: "/blog" },
  { name: "Projects", href: "/projects" },
];

// The same links are in introduction/social-links.tsx and layout/search-links.ts
const connect = [
  { name: "X", href: "https://x.com/nocturdev", icon: PiXLogoDuotone },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/anurag-rawat-93964a37b/",
    icon: PiLinkedinLogoDuotone,
  },
  {
    name: "GitHub",
    href: "https://github.com/anuragrawat0",
    icon: PiGithubLogoDuotone,
  },
  {
    name: "Discord",
    href: "https://discord.com/users/1011660964044742707",
    icon: PiDiscordLogoDuotone,
  },
  {
    name: "Email",
    href: "mailto:anuragrawat0608@gmail.com",
    icon: PiEnvelopeSimpleDuotone,
  },
];

const labelClass =
  "text-xs font-medium tracking-wider text-muted-foreground uppercase";

export function Footer() {
  return (
    // The line above comes from the last section of the page.
    // Each mt-4 leaves the gap between a pair of double lines
    <footer className="relative w-full font-sans">
      <div className="relative flex flex-col gap-8 px-4 py-8 sm:flex-row sm:justify-between">
        <nav aria-label="Footer navigation" className="flex flex-col gap-4">
          <p className={labelClass}>Navigate</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {navigation.map((item) => (
              <NavigationLink
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.name}
              </NavigationLink>
            ))}
          </div>
        </nav>

        <div className="flex flex-col gap-4">
          <p className={labelClass}>Connect</p>
          <div className="flex flex-wrap gap-2">
            {connect.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="flex size-9 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Icon aria-hidden="true" className="size-5" />
              </a>
            ))}
          </div>
        </div>
        <FullWidthLine className="bottom-0" />
      </div>

      <div className="relative mt-4 px-4 py-6">
        <FullWidthLine className="top-0" />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Anurag Rawat. All rights reserved.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Last updated {process.env.LAST_UPDATED}
        </p>
        <FullWidthLine className="bottom-0" />
      </div>

      {/* Empty space at the end of the page */}
      <div aria-hidden="true" className="relative mt-4 h-28">
        <FullWidthLine className="top-0" />
      </div>
    </footer>
  );
}
