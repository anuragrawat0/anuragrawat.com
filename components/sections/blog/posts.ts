import { slugify } from "@/lib/utils";

export type Post = {
  title: string;
  description: string;
  image: string;
  /** YYYY-MM-DD */
  date: string;
  /** Up to four */
  tags: readonly string[];
  /** Made-up number for now. Replace with a real counter once the site is deployed. */
  views: number;
  /** Add when the post has a page: the whole row becomes a link. */
  href?: string;
};

/** Newest first. The home page shows the first three, /blog shows them all. */
export const posts: Post[] = [
  {
    title: "Live updates should ring the doorbell, not deliver the parcel",
    description:
      "How to keep orders, bookings and dashboards right when messages go missing.",
    image: "/images/blog/doorbell.webp",
    date: "2026-12-31",
    views: 858,
    tags: ["Real-time", "Backend", "Frontend"],
  },
  // Placeholder posts from here down: replace the text, dates and images
  {
    title: "Your database is reading the whole library to find one book",
    description: "What an index does, and how to tell when you need one.",
    image: "/images/blog/library.webp",
    date: "2026-12-18",
    views: 314,
    tags: ["Database", "Performance", "Backend"],
  },
  {
    title: "The loading spinner is not telling your users anything",
    description: "Small changes that make the same wait feel much shorter.",
    image: "/images/blog/hourglass.webp",
    date: "2026-12-04",
    views: 316,
    tags: ["Frontend", "UX", "Performance"],
  },
  {
    title: "Your cache is a carton of milk, so check the date",
    description: "How long to keep saved data, and when to throw it away.",
    image: "/images/blog/milk.webp",
    date: "2026-11-20",
    views: 778,
    tags: ["Performance", "Backend", "Database", "Frontend"],
  },
  {
    title: "A test that never fails is a traffic light stuck on green",
    description: "How to tell whether your tests would catch a real mistake.",
    image: "/images/blog/traffic-light.webp",
    date: "2026-11-06",
    views: 921,
    tags: ["Testing", "Frontend", "Backend"],
  },
  {
    title: "Hiding the button does not lock the door",
    description: "Why every permission has to be checked on the server too.",
    image: "/images/blog/padlock.webp",
    date: "2026-10-22",
    views: 720,
    tags: ["Security", "Backend", "Frontend"],
  },
  {
    title: "Two people, one last seat, and a database in the middle",
    description: "What stops the same seat from being sold twice.",
    image: "/images/blog/seats.webp",
    date: "2026-10-08",
    views: 51,
    tags: ["Database", "Backend", "Real-time"],
  },
  {
    title: "An error message should be a road sign, not a wall",
    description: "How to tell people what went wrong and where to go next.",
    image: "/images/blog/road-sign.webp",
    date: "2026-09-24",
    views: 499,
    tags: ["UX", "Frontend"],
  },
  {
    title: "Working offline is packing before the trip",
    description: "What to save on the device while there is still a signal.",
    image: "/images/blog/suitcase.webp",
    date: "2026-09-10",
    views: 307,
    tags: ["Frontend", "Performance", "UX"],
  },
  {
    title: "A backup is an umbrella, so open it before it rains",
    description: "Why a backup only counts once you have restored it.",
    image: "/images/blog/umbrella.webp",
    date: "2026-08-27",
    views: 777,
    tags: ["Database", "Testing", "Security", "Backend"],
  },
];

/** Lets the search box link straight to a post. */
export function getPostId(post: Post) {
  return `post-${slugify(post.title)}`;
}

/** The blog page, showing only the posts with this tag. */
export function getTagHref(tag: string) {
  return `/blog?tag=${slugify(tag)}`;
}

/** Every tag with its number of posts, most used first. */
export const postTags = [...new Set(posts.flatMap((post) => post.tags))]
  .map((name) => ({
    name,
    count: posts.filter((post) => post.tags.includes(name)).length,
  }))
  .sort((a, b) => b.count - a.count);
