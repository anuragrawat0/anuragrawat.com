"use client";

import { ArrowUp } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

const SHOW_AFTER = 400;

// Based on the scroll-to-top button from https://github.com/ncdai/chanhdai.com (MIT)
export function ScrollToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [scrollingUp, setScrollingUp] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest >= SHOW_AFTER);
    setScrollingUp(latest < (scrollY.getPrevious() ?? 0));
  });

  // Faint while reading down the page, solid when scrolling back up
  const visibility = !visible
    ? "invisible opacity-0"
    : scrollingUp
      ? "opacity-100"
      : "opacity-30 hover:opacity-100 focus-visible:opacity-100";

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
      className={`group fixed right-4 bottom-[calc(var(--bottom)+env(safe-area-inset-bottom,0px))] z-40 flex size-8 cursor-pointer items-center justify-center rounded-[8px] border-2 border-foreground bg-background text-foreground transition-[background-color,opacity,visibility] duration-300 [--bottom:0.5rem] hover:bg-muted sm:[--bottom:1rem] lg:right-8 lg:[--bottom:2rem] dark:border-muted-foreground dark:hover:border-foreground ${visibility}`}
    >
      <ArrowUp aria-hidden="true" className="size-4 stroke-[1.75] group-hover:stroke-[2.75]" />
    </button>
  );
}
