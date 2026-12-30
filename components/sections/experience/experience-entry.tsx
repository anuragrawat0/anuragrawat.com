"use client";

import { BriefcaseBusiness, ChevronsUpDown } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { TechnologyHover } from "./technology-hover";
import type { TechnologyName } from "./technology-icons";

type ExperienceDetails = {
  company: string;
  role: string;
  location: string;
  dates: string;
  technologies: readonly TechnologyName[];
  bullets: readonly string[];
};

const experience: ExperienceDetails = {
  company: "Nexvia Technologies",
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

export function ExperienceEntry() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative px-3 py-5">
      {/* Continuous timeline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[34px] left-[43px] top-[34px] w-px bg-border"
      />

      {/* Experience trigger */}
      <button
        type="button"
         onClick={(event) => {
           const bounds = event.currentTarget.getBoundingClientRect();
           const isKeyboardActivation = event.detail === 0;
           const isInsideHoverBlock =
             event.clientX >= bounds.left + 56;

           if (!isKeyboardActivation && !isInsideHoverBlock) {
             return;
           }

           setOpen((value) => !value);
         }}
        aria-expanded={open}
        className="
          group relative block w-full rounded-lg text-left
           outline-none
           before:absolute
           before:-inset-y-0.5
           before:left-[3.5rem]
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
          <div className="flex min-w-0 items-start gap-4 pr-6 sm:flex-1 sm:pr-0">
            {/* Company icon */}
            <div className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-[10px] border-2 border-border bg-background p-[2px]">
              <div className="flex size-full items-center justify-center rounded-[8px] border border-border text-muted-foreground">
                <BriefcaseBusiness
                  className="size-5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>
            </div>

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
      <div className="relative mt-5 ml-2 flex items-center gap-4">
        {/* Question mark box */}
        <div
          className="
            opportunity-glow
            relative
            z-10
            flex
            size-11
            shrink-0
            items-center
            justify-center
            rounded-[10px]
            border
            border-border
            bg-background
            p-[2px]
          "
        >
          <div className="flex size-full items-center justify-center rounded-[8px] border border-border bg-background text-xl font-semibold text-foreground">
            ?
          </div>
        </div>

          <div className="flex items-center">
            <p className="text-[1.2rem] font-medium leading-tight">
              Looking for my next opportunity
            </p>
          </div>
      </div>
    </div>
  );
}
