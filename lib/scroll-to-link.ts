/**
 * The router does nothing when a link's address is already the current one.
 * This scrolls back to the link's target in that case, and returns true.
 */
export function scrollIfCurrentUrl(href: string) {
  const { pathname, hash } = new URL(href, window.location.href);
  const isCurrentUrl =
    pathname === window.location.pathname && hash === window.location.hash;
  if (!isCurrentUrl) return false;

  if (hash) {
    document.getElementById(hash.slice(1))?.scrollIntoView();
  } else {
    window.scrollTo({ top: 0 });
  }
  return true;
}
