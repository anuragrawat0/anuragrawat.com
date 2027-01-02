import { useEffect, useEffectEvent, type RefObject } from "react";

import { splitMatches } from "./search";

/** The words a search result points to: the matches of `query` inside `line`. */
export type SearchTarget = { line: string; query: string };

/** Also the name used for ::highlight() in globals.css. */
const HIGHLIGHT_NAME = "search-result";
/** How long the words stay lit. */
export const HIGHLIGHT_TIME = 5000;
const REVEAL_EVENT = "search-reveal";
/** Longest wait for the page to open. */
const PAGE_TIMEOUT = 10_000;
/** A little longer than the slowest opening animation. */
const REVEAL_TIME = 400;

type TextBlock = { text: string; nodes: Text[] };

let pageTimer: number | undefined;
let settleTimer: number | undefined;
let clearTimer: number | undefined;

/** Waits until `href` is open, then scrolls to the searched words and lights them up. */
export function showOnPage(href: string, target: SearchTarget) {
  window.clearTimeout(pageTimer);
  window.clearTimeout(settleTimer);
  window.clearTimeout(clearTimer);
  CSS.highlights?.delete(HIGHLIGHT_NAME);

  const { pathname, search, hash } = new URL(href, window.location.href);
  const deadline = Date.now() + PAGE_TIMEOUT;

  function tryToShow() {
    const isOpen =
      pathname === window.location.pathname &&
      search === window.location.search;
    // A link to a part of the page only looks inside that part
    const area = hash
      ? document.getElementById(hash.slice(1))
      : document.querySelector("main");

    const ranges = isOpen && area ? findWords(area, target) : [];
    if (ranges.length > 0) {
      show(ranges);
    } else if (Date.now() < deadline) {
      pageTimer = window.setTimeout(tryToShow, 50);
    }
  }
  tryToShow();
}

function show(ranges: Range[]) {
  // Anything closed around the words opens itself, see useSearchReveal
  ranges[0].startContainer.parentElement?.dispatchEvent(
    new Event(REVEAL_EVENT, { bubbles: true }),
  );

  scrollToRange(ranges[0]);
  settleTimer = window.setTimeout(() => scrollToRange(ranges[0]), REVEAL_TIME);

  // Older browsers still scroll there, just without the colour
  if (!CSS.highlights) return;
  CSS.highlights.set(HIGHLIGHT_NAME, new Highlight(...ranges));
  clearTimer = window.setTimeout(
    () => CSS.highlights.delete(HIGHLIGHT_NAME),
    HIGHLIGHT_TIME,
  );
}

/** Puts the words in the middle of the screen, unless they are easy to see already. */
function scrollToRange(range: Range) {
  const { top, bottom, height } = range.getBoundingClientRect();
  const isInView = top >= 80 && bottom <= window.innerHeight * 0.7;
  if (isInView) return;
  window.scrollBy({ top: top + height / 2 - window.innerHeight / 2 });
}

function findWords(area: Element, { line, query }: SearchTarget): Range[] {
  const blocks = getTextBlocks(area);

  // Tags and technologies are one line in the search box, but separate on the page
  for (const part of [line, ...line.split(" · ")]) {
    const pieces = splitMatches(part, query);
    if (pieces.length === 1) continue;

    const block =
      blocks.find(({ text }) => text.trim() === part) ??
      blocks.find(({ text }) => text.includes(part));
    if (!block) continue;

    let offset = block.text.indexOf(part);
    return pieces.flatMap((piece, i) => {
      const start = offset;
      offset += piece.length;
      return i % 2 === 1 ? [createRange(block, start, offset)] : [];
    });
  }
  return [];
}

/** The text of every paragraph, heading, tag and so on, bold parts included. */
function getTextBlocks(area: Element) {
  const blocks = new Map<Element, TextBlock>();
  const walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    let element = node.parentElement;
    while (element && getComputedStyle(element).display === "inline") {
      element = element.parentElement;
    }
    if (!element) continue;

    const block = blocks.get(element) ?? { text: "", nodes: [] };
    block.text += node.data;
    block.nodes.push(node);
    blocks.set(element, block);
  }
  return [...blocks.values()];
}

/** Turns positions in the block's text into a range, which can cross bold parts. */
function createRange({ nodes }: TextBlock, start: number, end: number) {
  const range = document.createRange();
  let position = 0;
  for (const node of nodes) {
    const nodeEnd = position + node.length;
    if (start >= position && start < nodeEnd) {
      range.setStart(node, start - position);
    }
    if (end > position && end <= nodeEnd) {
      range.setEnd(node, end - position);
    }
    position = nodeEnd;
  }
  return range;
}

/** Runs when a search result points to text inside `ref`, so it can open itself. */
export function useSearchReveal(
  ref: RefObject<HTMLElement | null>,
  onReveal: () => void,
) {
  const handleReveal = useEffectEvent(onReveal);

  useEffect(() => {
    const element = ref.current;
    const listener = () => handleReveal();
    element?.addEventListener(REVEAL_EVENT, listener);
    return () => element?.removeEventListener(REVEAL_EVENT, listener);
  }, [ref]);
}
