import type { Metadata } from "next";
import { Download } from "lucide-react";

import { FullWidthLine } from "@/components/sections/projects";
import { SolidButtonFace, solidButton } from "@/components/ui/solid-button";

import { ResumeViewer } from "./resume-viewer";

export const metadata: Metadata = {
  title: "Resume",
  description: "View and download Anurag Rawat's resume.",
};

export default function ResumePage() {
  return (
    <section className="relative w-full font-sans">
      <header>
        <div className="relative px-4">
          <h1 className="py-2 text-3xl font-medium tracking-tight">Resume</h1>
          <FullWidthLine className="bottom-0" />
        </div>

        {/* Lines up with the edges of the resume sheet, not its dark box */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-[25px] pt-4 sm:px-[33px]">
          <p className="text-muted-foreground">
            View and download my professional resume.
          </p>
          <a
            href="/resume.pdf"
            download="Anurag-Rawat-Resume.pdf"
            className={solidButton}
          >
            <SolidButtonFace>
              <Download aria-hidden="true" className="size-4" />
              Download
            </SolidButtonFace>
          </a>
        </div>
      </header>

      <div className="relative p-4">
        <ResumeViewer />
        <FullWidthLine className="bottom-0" />
      </div>
    </section>
  );
}
