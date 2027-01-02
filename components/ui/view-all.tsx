import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const boxClass =
  "group/view-all rounded-[10px] border border-[#d1d1d1] outline-none select-none focus-visible:border-foreground dark:border-[#313131] dark:focus-visible:border-foreground";

/** The button under a section. Without an address it only shows the look. */
export function ViewAll({ label, href }: { label: string; href?: string }) {
  const content = (
    // The gap is a border, not padding, so it stays even at every zoom level
    <span className="block border-2 border-transparent">
      <span className="flex items-center gap-1 rounded-[8px] border border-[#d1d1d1] bg-[#52525c] px-2.5 py-1 text-background transition-colors duration-300 group-hover/view-all:bg-[#27272a] dark:border-[#313131] dark:bg-[#c7c7c7] dark:group-hover/view-all:bg-[#f5f5f5]">
        <span className="text-[0.95rem] font-medium">{label}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-[17.5px] transition-transform duration-300 motion-safe:group-hover/view-all:scale-125"
        />
      </span>
    </span>
  );

  return href ? (
    <Link href={href} className={boxClass}>
      {content}
    </Link>
  ) : (
    <span className={boxClass}>{content}</span>
  );
}
