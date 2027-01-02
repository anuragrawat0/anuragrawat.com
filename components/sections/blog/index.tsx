import { FullWidthLine, SectionLine } from "@/components/sections/projects";
import { ViewAll } from "@/components/ui/view-all";

import { PostItem } from "./post-item";
import { posts } from "./posts";

/** The home page shows the newest three, /blog shows them all. */
const HOME_POSTS = 3;

export function Blog() {
  return (
    <section id="blog" className="relative w-full font-sans">
      <header className="relative px-4">
        <h2 className="py-2 text-3xl font-medium tracking-tight">Blogs</h2>
        <FullWidthLine className="bottom-0" />
      </header>

      <ul>
        {posts.slice(0, HOME_POSTS).map((post) => (
          <li key={post.title} className="relative">
            <PostItem post={post} />
            <SectionLine className="bottom-0" />
          </li>
        ))}
      </ul>

      <div className="relative flex justify-center py-4">
        <ViewAll label="View All" href="/blog" />
        <FullWidthLine className="bottom-0" />
      </div>
    </section>
  );
}
