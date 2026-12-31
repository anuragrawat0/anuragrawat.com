export { cn } from "cn"

/** "Lulu-TV" becomes "lulu-tv", for use in links and ids. */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
