"use client";

import { useRef, useState, type ReactNode } from "react";

import { HIGHLIGHT_TIME, useSearchReveal } from "@/lib/show-on-page";

type TechnologyBadgeProps = {
  name: string;
  icon: ReactNode;
};

/** Round icon badge that expands to show its name on hover, or when searched for. */
export function TechnologyBadge({ name, icon }: TechnologyBadgeProps) {
  const [hovered, setHovered] = useState(false);
  const badgeRef = useRef<HTMLDivElement>(null);
  useSearchReveal(badgeRef, () => {
    setHovered(true);
    window.setTimeout(() => setHovered(false), HIGHLIGHT_TIME);
  });

  return (
    <div
      ref={badgeRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
       className="relative inline-flex items-center rounded-full  border-border bg-neutral-50 dark:bg-neutral-800 border-1 p-1 text-xs text-foreground shadow-sm transition-shadow duration-300 hover:shadow-md"
      style={{
        zIndex: hovered ? 20 : 1,
      }}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
        {icon}
      </span>

      <div
        className="grid transition-all duration-300 ease-out"
        style={{
          gridTemplateColumns: hovered ? "1fr" : "0fr",
          opacity: hovered ? 1 : 0,
        }}
      >
        <span
          className="overflow-hidden whitespace-nowrap transition-[padding] duration-300"
          style={{
            paddingLeft: hovered ? "4px" : "0px",
            paddingRight: hovered ? "7px" : "0px",
          }}
        >
          {name}
        </span>
      </div>
    </div>
  );
}
