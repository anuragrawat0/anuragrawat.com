import type { ReactNode } from "react";

/** Same look as the newsletter's Subscribe button. Goes on the link itself */
export const solidButton =
  "group/solid block w-fit rounded-[10px] border border-[#d1d1d1] outline-none select-none focus-visible:border-foreground dark:border-[#313131] dark:focus-visible:border-foreground";

export function SolidButtonFace({ children }: { children: ReactNode }) {
  return (
    <span className="block border-2 border-transparent">
      <span className="flex items-center gap-1.5 rounded-[8px] border border-[#d1d1d1] bg-[#52525c] px-2.5 py-1 text-sm font-medium text-background transition-colors duration-300 group-hover/solid:bg-[#27272a] dark:border-[#313131] dark:bg-[#c7c7c7] dark:group-hover/solid:bg-[#f5f5f5]">
        {children}
      </span>
    </span>
  );
}
