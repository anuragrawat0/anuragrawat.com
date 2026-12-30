"use client";

import { ChevronsUpDown } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { TechnologyHover } from "./technology-hover";
import type { TechnologyName } from "./technology-icons";
import { playToggleSound, wakeToggleSound } from "./toggle-sound";

type ExperienceDetails = {
  company: string;
  logo: string;
  role: string;
  location: string;
  dates: string;
  technologies: readonly TechnologyName[];
  bullets: readonly string[];
};

const experience: ExperienceDetails = {
  company: "Nexvia Technologies",
  logo: "/images/nexvia.webp",
  role: "Full-Stack Developer Intern",
  location: "Remote",
  dates: "Oct, 2026 - Dec, 2026",
  technologies: [
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Docker",
    "Stripe",
  ],
  bullets: [
    "Designed and built ClinikOS, a multi-tenant clinic management platform.",
    "Designed and built FreightLink, a marketplace for shippers and carriers.",
    "Developed appointment booking, medical records and video consultations.",
    "Integrated online payments, live shipment tracking and role-based access.",
  ],
};

function TimelineBox({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative z-10 size-11 shrink-0 rounded-[10px] border border-[#d1d1d1] bg-background sm:size-12 dark:border-[#313131] ${className}`}
    >
      {/* The gap is a border, not padding: browsers round borders to whole
          pixels, so it stays equal on all four sides at every zoom level */}
      <div className="size-full border-2 border-transparent">
        <div className="flex size-full items-center justify-center rounded-[8px] border border-[#d1d1d1] dark:border-[#313131]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ExperienceEntry() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative px-3 py-5">
      {/* Continuous timeline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[34px] left-[41.5px] top-[34px] w-px bg-border sm:left-[43.5px]"
      />

      {/* Experience trigger */}
      <button
        type="button"
        onPointerEnter={wakeToggleSound}
        onPointerDown={wakeToggleSound}
        onFocus={wakeToggleSound}
         onClick={(event) => {
           const bounds = event.currentTarget.getBoundingClientRect();
           const isKeyboardActivation = event.detail === 0;
           const isInsideHoverBlock =
             event.clientX >= bounds.left + 56;

           if (!isKeyboardActivation && !isInsideHoverBlock) {
             return;
           }

           playToggleSound(open ? "close" : "open");
           setOpen(!open);
         }}
        aria-expanded={open}
        className="
          group relative block w-full rounded-lg text-left
           outline-none
           before:absolute
           before:-inset-y-0.5
           before:left-[3.5rem]
           sm:before:left-[3.75rem]
           before:bottom-[0rem]
           before:right-0
           before:-z-1
           before:rounded-lg
           before:transition-colors
           before:duration-300
           before:ease-out
            hover:before:bg-rose-50/55
            dark:hover:before:bg-rose-950/10
           focus-visible:before:ring-2
          focus-visible:before:ring-ring/50
        "
      >
        <div className="flex flex-col gap-1 px-2 py-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          {/* Left side */}
          <div className="flex min-w-0 items-start gap-4 pr-6 sm:flex-1 sm:gap-3 sm:pr-0">
            {/* Company icon */}
            <TimelineBox>
              {/* Black in light mode, white in dark mode */}
              <Image
                src={experience.logo}
                alt=""
                width={48}
                height={48}
                unoptimized
                draggable={false}
                className="size-full object-contain p-1 brightness-0 dark:invert"
              />
            </TimelineBox>

             {/* Title */}
             <div className="flex min-w-0 flex-col gap-1 pt-0.5">
               <h3 className="text-[1.2rem] font-medium leading-tight sm:truncate">
                 {experience.company}
               </h3>

               <p className="text-base text-muted-foreground">
                 {experience.role}
               </p>

            </div>
          </div>

          {/* Location and dates: below the title on mobile, right side from sm */}
           <div className="flex items-center pl-[60px] sm:shrink-0 sm:gap-3 sm:pl-0">
             <div className="flex flex-wrap gap-x-3 text-sm sm:flex-col sm:flex-nowrap sm:items-end sm:gap-1 sm:text-right sm:text-base">
              <p className="font-medium">
                {experience.location}
              </p>

              <p className="text-muted-foreground">
                {experience.dates}
              </p>

             </div>

             {/* Expand icon: pinned level with the company name on mobile */}
             <motion.span
               className="absolute right-2 top-3.5 flex size-4 shrink-0 items-center sm:static justify-center text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
               animate={{
                 rotate: open ? 180 : 0,
               }}
               transition={{
                 duration: 0.3,
                 ease: [0.4, 0, 0.2, 1],
               }}
               aria-hidden="true"
             >
               <ChevronsUpDown className="size-4" />
             </motion.span>
           </div>
       </div>
      </button>

      {/* Technology icons sit below the hoverable experience header. */}
      <div className="mt-1 ml-[68px] flex -space-x-1">
        {experience.technologies.map((technology) => (
          <TechnologyHover
            key={technology}
            name={technology}
          />
        ))}
      </div>

      {/* Expandable bullets */}
      <motion.div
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
        <ul className="ml-[74px] mt-4 list-disc space-y-4 pl-3 text-[1.05rem] font-medium leading-7 text-muted-foreground">
          {experience.bullets.map((bullet) => (
            <li key={bullet} className="ps-2">
              {bullet}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Looking for next opportunity */}
      <div className="relative mt-5 ml-2 flex items-center gap-4 sm:gap-3">
        <TimelineBox className="opportunity-glow">
          <span className="text-xl font-semibold text-foreground">?</span>
        </TimelineBox>

          <div className="flex items-center">
            <p className="text-[1.2rem] font-medium leading-tight">
              Looking for my next opportunity
            </p>
          </div>
      </div>
    </div>
  );
}
