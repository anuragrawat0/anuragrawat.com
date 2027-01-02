/**
 * Handles the links the router gets wrong, and returns true when it did:
 * - the address is already the current one: the router does nothing
 * - only the #section goes away, "/" from "/#work": the router stays at #work
 */
export function scrollIfCurrentUrl(href: string) {
  const { pathname, search, hash } = new URL(href, window.location.href);
  const isCurrentPage =
    pathname === window.location.pathname && search === window.location.search;
  if (!isCurrentPage) return false;

  if (!hash) {
    if (window.location.hash) window.history.pushState(null, "", href);
    window.scrollTo({ top: 0 });
    return true;
  }

  if (hash !== window.location.hash) return false;
  document.getElementById(hash.slice(1))?.scrollIntoView();
  return true;
}
