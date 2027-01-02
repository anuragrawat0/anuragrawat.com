"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";

import {
  playToggleSound,
  wakeToggleSound,
} from "@/components/sections/experience/toggle-sound";
import { useSearchReveal } from "@/lib/show-on-page";

import { getMiniProjectId, type MiniProject } from "./mini-projects";

export function MiniProjectRow({ project }: { project: MiniProject }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const detailsRef = useRef<HTMLDivElement>(null);
  useSearchReveal(detailsRef, () => setOpen(true));

  return (
    <div id={getMiniProjectId(project)}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onPointerEnter={wakeToggleSound}
          onPointerDown={wakeToggleSound}
          onFocus={wakeToggleSound}
          onClick={() => {
            playToggleSound(open ? "close" : "open");
            setOpen(!open);
          }}
          className="flex w-full cursor-pointer items-center gap-4 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset"
        >
          <span className="min-w-0 flex-1 truncate font-medium">
            {project.name}
          </span>
          <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
            {project.year}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>

      <div
        ref={detailsRef}
        id={detailsId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col items-start gap-3 px-4 pt-1 pb-4">
            <p className="text-sm text-pretty text-muted-foreground">
              {project.description}
            </p>
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source code`}
              className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:underline"
            >
              Source code
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
