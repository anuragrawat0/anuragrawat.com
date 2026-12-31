import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { slugify } from "@/lib/utils";

export type Post = {
  title: string;
  description: string;
  image: string;
  /** YYYY-MM-DD */
  date: string;
  tags: readonly string[];
  /** Add when the post has a page: the whole row becomes a link. */
  href?: string;
};

/** Lets the search box link straight to a post. */
export function getPostId(post: Post) {
  return `post-${slugify(post.title)}`;
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function PostItem({ post }: { post: Post }) {
  return (
    <article id={getPostId(post)} className="group/post relative flex gap-4 px-4 py-5 transition-colors duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] hover:bg-muted/50 sm:gap-12">
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold leading-snug tracking-tight text-balance sm:text-xl sm:leading-snug">
            {post.href ? (
              <Link
                href={post.href}
                className="outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring/50"
              >
                {post.title}
              </Link>
            ) : (
              post.title
            )}
          </h3>
          <p className="mt-1.5 text-sm text-pretty text-muted-foreground sm:text-base">
            {post.description}
          </p>
          {/* Pulled left by its padding, so the words line up with the text above */}
          <ul aria-label="Tags" className="-ml-2 mt-2 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-sm bg-muted px-2 py-0.5">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <time dateTime={post.date} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays className="-ml-px size-3.5" strokeWidth={1.75} aria-hidden="true" />
          {dateFormat.format(new Date(post.date))}
        </time>
      </div>

      <div className="flex w-24 shrink-0 flex-col justify-between gap-3 sm:w-44">
        <div className="relative isolate">
          <Image
            src={post.image}
            alt=""
            width={960}
            height={640}
            // One full-size file: resized copies turn blurry when the page is zoomed in
            unoptimized
            className="aspect-3/2 w-full object-cover"
          />
          {/* Black and white until hover. Fading a layer above the image, not
              filtering the image itself, keeps it sharp and the fade smooth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#808080] mix-blend-saturation transition-opacity duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-focus-within/post:opacity-0 group-hover/post:opacity-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 inset-ring-1 inset-ring-foreground/15"
          />
        </div>

        <span
          aria-hidden="true"
          className="flex items-center gap-1.5 self-end whitespace-nowrap text-xs leading-4 text-muted-foreground transition-colors duration-300 group-hover/post:text-foreground sm:text-sm sm:leading-4"
        >
          Read more
          <ArrowRight
            className="size-3.5 transition-transform duration-300 motion-safe:group-hover/post:translate-x-0.5 sm:size-4"
            strokeWidth={1.75}
          />
        </span>
      </div>
    </article>
  );
}
