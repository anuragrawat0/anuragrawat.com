import type { Metadata } from "next";
import { Suspense } from "react";

import {
  FilteredPostList,
  PostList,
} from "@/components/sections/blog/post-list";
import { FullWidthLine, SectionLine } from "@/components/sections/projects";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Posts on engineering and programming by Anurag Rawat.",
};

export default function BlogPage() {
  return (
    <section className="relative font-sans">
      <header>
        <div className="relative px-4">
          <h1 className="py-2 text-3xl font-medium tracking-tight">Blogs</h1>
          <FullWidthLine className="bottom-0" />
        </div>
        <div className="relative px-4 py-4">
          <p className="text-muted-foreground">
            Thoughts and lessons on engineering and programming.
          </p>
          <SectionLine className="bottom-0" />
        </div>
      </header>

      {/* The page is built ahead of time with every post, then filtered in the browser */}
      <Suspense fallback={<PostList />}>
        <FilteredPostList />
      </Suspense>
      <FullWidthLine className="bottom-0" />
    </section>
  );
}
