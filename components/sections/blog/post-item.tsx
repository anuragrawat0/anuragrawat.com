import { ArrowRight, CalendarDays, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { getPostId, getTagHref, type Post } from "./posts";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

type PostItemProps = {
  post: Post;
  /** Runs when a tag is clicked, before the filtered page opens. */
  onTagNavigate?: () => void;
};

export function PostItem({ post, onTagNavigate }: PostItemProps) {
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
          {/* The page background keeps them clear of the row's grey hover */}
          <ul aria-label="Tags" className="mt-2 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
            {post.tags.map((tag) => (
              // Above the link that covers the row
              <li key={tag} className="relative z-10 flex">
                <Link
                  href={getTagHref(tag)}
                  onNavigate={onTagNavigate}
                  className="rounded-sm border border-border bg-background px-2 py-0.5 outline-none transition-colors hover:border-foreground/25 hover:text-foreground focus-visible:border-foreground focus-visible:text-foreground"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span title="Views" className="flex items-center gap-1.5 tabular-nums">
            <Eye className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            {post.views}
            <span className="sr-only">views</span>
          </span>
          <time dateTime={post.date} className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            {dateFormat.format(new Date(post.date))}
          </time>
        </div>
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
          {/* Black and white until hover, always in colour on touch screens. Fading a layer above the image, not
              filtering the image itself, keeps it sharp and the fade smooth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#808080] mix-blend-saturation transition-opacity duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-focus-within/post:opacity-0 group-hover/post:opacity-0 touch:opacity-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 inset-ring-1 inset-ring-foreground/15"
          />
        </div>

        {/* Pulled right by the empty edge inside the arrow, so its tip meets the image edge */}
        <span
          aria-hidden="true"
          className="-mr-0.5 flex items-center gap-1.5 self-end whitespace-nowrap text-xs leading-4 text-muted-foreground transition-colors duration-300 group-hover/post:text-foreground sm:text-sm sm:leading-4"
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
