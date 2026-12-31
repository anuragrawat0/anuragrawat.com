"use client";

import {
  Minus,
  Plus,
  SquareArrowOutUpRight,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";

const RESUME = "/resume.pdf";

// Update everything below, and the picture, whenever resume.pdf changes
const PAGES = 1;
const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;

// Where the links are on the page, in PDF points: [left, top, right, bottom]
const links = [
  {
    name: "Email",
    href: "mailto:anuragrawat0608@gmail.com",
    area: [238, 44, 366, 58],
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/anurag-rawat-93964a37b/",
    area: [373, 44, 414, 58],
  },
  {
    name: "GitHub",
    href: "https://github.com/anuragrawat0",
    area: [421, 44, 454, 58],
  },
  {
    name: "Lulu-TV, live site",
    href: "https://lulu-tv.netlify.app",
    area: [303, 411, 326, 427],
  },
  {
    name: "DocFlow on GitHub",
    href: "https://github.com/anuragrawat0/dockerflow",
    area: [384, 492, 422, 507],
  },
];

const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];
/** The page fills the width of the box */
const FIT_WIDTH = 1;
/** Makes the text readable on a phone */
const READABLE = 2;

const controlClass =
  "flex size-10 items-center justify-center rounded-full outline-none transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white disabled:pointer-events-none disabled:opacity-40";

// Works like the Google Drive viewer on https://ramx.in/resume. A picture of
// the page instead of a real PDF, because phones cannot show a PDF in a page.
export function ResumeViewer() {
  const [zoom, setZoom] = useState(FIT_WIDTH);
  const boxRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  const zoomedOut = ZOOM_STEPS.findLast((step) => step < zoom);
  const zoomedIn = ZOOM_STEPS.find((step) => step > zoom);

  function changeZoom(nextZoom: number) {
    const box = boxRef.current;
    if (!box) return;

    // Keep the middle of what is on screen in the middle
    const x = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    const wasAtTop = box.scrollTop === 0;
    flushSync(() => setZoom(nextZoom));
    box.scrollLeft = x * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = wasAtTop ? 0 : y * box.scrollHeight - box.clientHeight / 2;
  }

  function toggleFit() {
    const box = boxRef.current;
    const page = pageRef.current;
    if (!box || !page) return;

    if (zoom !== FIT_WIDTH) {
      changeZoom(FIT_WIDTH);
      return;
    }
    // Shows the whole page. On a phone it already fits, so zoom in instead
    const wholePage = box.clientHeight / page.offsetHeight;
    changeZoom(wholePage < FIT_WIDTH ? wholePage : READABLE);
  }

  return (
    <div className="@container relative h-[70vh] min-h-[500px] overflow-hidden rounded-[10px] border bg-[#1f1f1f]">
      <div
        ref={boxRef}
        role="region"
        aria-label="Resume"
        tabIndex={0}
        className="grid size-full justify-center-safe overflow-auto outline-none [scrollbar-gutter:stable_both-edges] [scrollbar-color:rgb(255_255_255/0.35)_transparent] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        {/* The space at the end lets the last lines clear the controls */}
        <div className="pb-19">
          <div
            ref={pageRef}
            style={{ "--zoom": zoom } as CSSProperties}
            className="relative w-[calc((100cqw-1rem)*var(--zoom))] bg-white sm:w-[calc((100cqw-2rem)*var(--zoom))]"
          >
            <Image
              src="/images/resume.webp"
              alt="Resume of Anurag Rawat. Download the PDF for a text version."
              width={2550}
              height={3300}
              priority
              // One full-size file, so the text stays sharp when zoomed in
              unoptimized
              draggable={false}
              className="block h-auto w-full max-w-none select-none"
            />
            {links.map(({ name, href, area: [left, top, right, bottom] }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="absolute rounded-[2px] outline-none hover:bg-blue-500/15 focus-visible:ring-2 focus-visible:ring-blue-500"
                style={{
                  left: `${(left / PAGE_WIDTH) * 100}%`,
                  top: `${(top / PAGE_HEIGHT) * 100}%`,
                  width: `${((right - left) / PAGE_WIDTH) * 100}%`,
                  height: `${((bottom - top) / PAGE_HEIGHT) * 100}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <a
        href={RESUME}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the resume in a new tab"
        title="Open in new tab"
        className="absolute top-3 right-4 flex size-10 items-center justify-center rounded-[8px] bg-black/70 text-white outline-none transition-colors hover:bg-black/85 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <SquareArrowOutUpRight aria-hidden="true" className="size-5" />
      </a>

      <div className="absolute bottom-4 left-1/2 flex h-11 -translate-x-1/2 items-center rounded-full bg-black/90 px-1 text-sm whitespace-nowrap text-white select-none">
        <p className="px-4 tabular-nums">Page 1 / {PAGES}</p>
        <div aria-hidden="true" className="mr-1 h-11 w-px bg-white/20" />
        <button
          type="button"
          aria-label="Zoom out"
          title="Zoom out"
          disabled={zoomedOut === undefined}
          onClick={() => zoomedOut !== undefined && changeZoom(zoomedOut)}
          className={controlClass}
        >
          <Minus aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          aria-label={zoom === FIT_WIDTH ? "Toggle zoom" : "Fit to width"}
          title={zoom === FIT_WIDTH ? "Toggle zoom" : "Fit to width"}
          onClick={toggleFit}
          className={controlClass}
        >
          {zoom === FIT_WIDTH ? (
            <>
              <ZoomOut aria-hidden="true" className="size-5 max-sm:hidden" />
              <ZoomIn aria-hidden="true" className="size-5 sm:hidden" />
            </>
          ) : (
            <ZoomIn aria-hidden="true" className="size-5" />
          )}
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          title="Zoom in"
          disabled={zoomedIn === undefined}
          onClick={() => zoomedIn !== undefined && changeZoom(zoomedIn)}
          className={controlClass}
        >
          <Plus aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
