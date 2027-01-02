"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";

import { useSearchReveal } from "@/lib/show-on-page";

import { experience } from "./experience-details";
import { playToggleSound, wakeToggleSound } from "./toggle-sound";

export function ExperienceEntry() {
  const [open, setOpen] = useState(true);
  const bulletsRef = useRef<HTMLDivElement>(null);
  useSearchReveal(bulletsRef, () => setOpen(true));

  return (
    // Closed, the whole entry lights up and opens on click. Open, only the header
    <div
      className={`relative pb-5 transition-colors duration-300 ${open ? "" : "hover:bg-muted/50 has-[button:focus-visible]:bg-muted/50"}`}
    >
      {/* Joins the logo to the last row of tags. The logo covers its start */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-9 bottom-[30px] left-[38px] w-[30px] rounded-bl-[6px] border-b border-l sm:left-10 sm:w-7"
      />

      <button
        type="button"
        onPointerEnter={wakeToggleSound}
        onPointerDown={wakeToggleSound}
        onFocus={wakeToggleSound}
        onClick={() => {
          playToggleSound(open ? "close" : "open");
          setOpen(!open);
        }}
        aria-expanded={open}
        className={`group flex w-full cursor-pointer flex-col gap-1 px-4 py-3 text-left outline-none transition-colors duration-300 select-none sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${open ? "hover:bg-muted/50 focus-visible:bg-muted/50" : "after:absolute after:inset-0"}`}
      >
        <div className="flex min-w-0 items-center gap-4 pr-6 sm:flex-1 sm:gap-3 sm:pr-0">
          <div className="relative size-11 shrink-0 rounded-[10px] border-2 border-[#b0b0b0] bg-background sm:size-12 dark:border-[#4a4a4a]">
            {/* The gap is a border, not padding: browsers round borders to whole
                pixels, so it stays equal on all four sides at every zoom level */}
            <div className="size-full border-2 border-transparent">
              <div className="flex size-full items-center justify-center rounded-[8px] border-2 border-[#b0b0b0] dark:border-[#4a4a4a]">
                {/* Black in light mode, white in dark mode */}
                <Image
                  src={experience.logo}
                  alt=""
                  width={48}
                  height={48}
                  unoptimized
                  draggable={false}
                  className="size-full object-contain p-[3px] brightness-0 dark:invert"
                />
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <h3 className="text-[1.2rem] leading-tight font-medium sm:truncate">
              {experience.company}
            </h3>
            <p className="text-sm text-muted-foreground">{experience.role}</p>
          </div>
        </div>

        {/* Below the title on phones, on the right from sm */}
        <div className="flex items-start gap-3 pl-[60px] sm:shrink-0 sm:pl-0">
          <div className="flex flex-wrap gap-x-3 text-xs sm:flex-col sm:items-end sm:gap-1 sm:text-sm">
            <p className="font-medium">{experience.dates}</p>
            <p className="text-muted-foreground">{experience.location}</p>
          </div>

          {/* Level with the company name on phones */}
          <ChevronDown
            aria-hidden="true"
            className={`absolute top-5 right-4 size-[18px] text-muted-foreground transition-[rotate,color] duration-300 group-hover:text-foreground motion-reduce:transition-none sm:static ${open ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      {/* Expandable bullets */}
      <motion.div
        ref={bulletsRef}
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{
          height: {
            duration: 0.35,
            ease: [0.4, 0, 0.2, 1],
          },
          opacity: {
            duration: 0.2,
          },
        }}
        className="overflow-hidden"
      >
        <ul className="mt-4 mr-4 mb-4 ml-[82px] list-disc space-y-4 pl-3 text-[1.05rem] font-medium leading-7 text-muted-foreground">
          {experience.bullets.map((bullet) => (
            <li key={bullet} className="ps-2">
              {bullet}
            </li>
          ))}
        </ul>
      </motion.div>

      <ul
        aria-label="Technologies"
        className="flex flex-wrap gap-1.5 pt-1 pr-4 pl-[76px]"
      >
        {experience.technologies.map(({ name, icon: Icon, href }) => (
          <li key={name} className="flex">
            {/* relative keeps the link above the closed entry's click area. The page
                background keeps it clear of the grey hover, like the blog tags */}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-1.5 rounded-[6px] border bg-background px-1.5 py-0.5 font-mono text-xs text-muted-foreground outline-none transition-colors hover:border-foreground/25 hover:text-foreground focus-visible:border-foreground focus-visible:text-foreground"
            >
              <Icon aria-hidden="true" className="size-3.5" />
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
