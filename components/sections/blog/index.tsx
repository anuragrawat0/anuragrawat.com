import { ArrowUpRight } from "lucide-react";

import { FullWidthLine } from "@/components/sections/projects";

import { PostItem, type Post } from "./post-item";

export const posts: Post[] = [
  {
    title: "Live updates should ring the doorbell, not deliver the parcel",
    description:
      "How to keep orders, bookings and dashboards right when messages go missing.",
    image: "/images/blog/doorbell.webp",
    date: "2026-12-31",
    tags: ["Real-time", "Backend"],
  },
  // Placeholder post: replace the text, date and image
  {
    title: "Your database is reading the whole library to find one book",
    description: "What an index does, and how to tell when you need one.",
    image: "/images/blog/library.webp",
    date: "2026-12-18",
    tags: ["Database", "Performance"],
  },
  // Placeholder post: replace the text, date and image
  {
    title: "The loading spinner is not telling your users anything",
    description: "Small changes that make the same wait feel much shorter.",
    image: "/images/blog/hourglass.webp",
    date: "2026-12-04",
    tags: ["Frontend", "UX"],
  },
];

export function Blog() {
  return (
    <section id="blog" className="relative w-full font-sans">
      <header className="relative px-4">
        <h2 className="py-2 text-3xl font-medium tracking-tight">Blog</h2>
        <FullWidthLine className="bottom-0" />
      </header>

      <ul>
        {posts.map((post) => (
          <li key={post.title} className="relative">
            <PostItem post={post} />
            <FullWidthLine className="bottom-0" />
          </li>
        ))}
      </ul>

      <div className="relative flex justify-center py-4">
        <ViewAll />
        <FullWidthLine className="bottom-0" />
      </div>
    </section>
  );
}

// Make this a link once the blog page exists
function ViewAll() {
  return (
    <span className="group/view-all rounded-[10px] border border-[#d1d1d1] select-none dark:border-[#313131]">
      {/* The gap is a border, not padding, so it stays even at every zoom level */}
      <span className="block border-2 border-transparent">
        <span className="flex items-center gap-1 rounded-[8px] border border-[#d1d1d1] bg-[#52525c] px-2.5 py-1 text-background transition-colors duration-300 group-hover/view-all:bg-[#27272a] dark:border-[#313131] dark:bg-[#c7c7c7] dark:group-hover/view-all:bg-[#f5f5f5]">
          <span className="text-[0.95rem] font-medium">View All</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-[17.5px] transition-transform duration-300 motion-safe:group-hover/view-all:scale-125"
          />
        </span>
      </span>
    </span>
  );
}
