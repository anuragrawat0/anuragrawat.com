"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { cn, slugify } from "@/lib/utils";

import { PostItem } from "./post-item";
import { getTagHref, posts, postTags } from "./posts";

/** Tags shown before "Show more", like on https://ramx.in/blog. */
const VISIBLE_TAGS = 5;

/** The posts, filtered by the tag in the address: /blog?tag=backend. */
export function FilteredPostList() {
  return <PostList tag={useSearchParams().get("tag")} />;
}

export function PostList({ tag = null }: { tag?: string | null }) {
  const [showAll, setShowAll] = useState(false);

  // An unknown tag shows every post
  const activeIndex = postTags.findIndex(({ name }) => slugify(name) === tag);
  const active = postTags[activeIndex]?.name;
  const visiblePosts = active
    ? posts.filter((post) => post.tags.includes(active))
    : posts;

  // The chosen tag is never left out of the row
  const visibleTags = postTags.filter(
    (_, i) => showAll || i < VISIBLE_TAGS || i === activeIndex,
  );
  const hasMore = postTags.length > VISIBLE_TAGS;

  return (
    <>
      <nav
        aria-label="Filter posts by tag"
        className="flex flex-wrap gap-2 border-b border-line p-4"
      >
        <TagFilter
          name="All"
          count={posts.length}
          href="/blog"
          active={!active}
        />
        {visibleTags.map(({ name, count }) => (
          <TagFilter
            key={name}
            name={name}
            count={count}
            href={getTagHref(name)}
            active={name === active}
          />
        ))}
        {hasMore && (
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll(!showAll)}
            className={cn(filterClass, inactiveClass, "cursor-pointer")}
          >
            {showAll ? "Show less" : "Show more"}
          </button>
        )}
      </nav>

      <ul>
        {visiblePosts.map((post) => (
          <li
            key={post.title}
            className="border-b border-line last:border-b-0"
          >
            <PostItem
              post={post}
              onTagNavigate={() => window.scrollTo({ top: 0 })}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

const filterClass =
  "flex h-8 items-center rounded-full border px-2.5 text-sm whitespace-nowrap outline-none transition-colors select-none focus-visible:ring-2 focus-visible:ring-ring/50";
const inactiveClass =
  "border-border text-muted-foreground hover:border-foreground/25 hover:text-foreground";

function TagFilter({
  name,
  count,
  href,
  active,
}: {
  name: string;
  count: number;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        filterClass,
        active
          ? "border-primary bg-primary text-primary-foreground"
          : inactiveClass,
      )}
    >
      {name}
      <span
        className={cn(
          "ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] leading-none font-medium tabular-nums",
          active && "bg-primary-foreground/20",
        )}
      >
        {count}
      </span>
    </Link>
  );
}
