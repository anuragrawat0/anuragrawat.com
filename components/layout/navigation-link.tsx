"use client";

import Link from "next/link";

import { scrollIfCurrentUrl } from "@/lib/scroll-to-link";

type NavigationLinkProps = {
  href: string;
  className: string;
  children: React.ReactNode;
};

/** A link in the navbar or footer. Clicked on its own page, it scrolls back up. */
export function NavigationLink({
  href,
  className,
  children,
}: NavigationLinkProps) {
  return (
    <Link
      href={href}
      onNavigate={(event) => {
        if (scrollIfCurrentUrl(href)) event.preventDefault();
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
