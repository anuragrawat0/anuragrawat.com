"use client";

import { useRef, useState, type RefObject } from "react";

import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  search,
  splitMatches,
  type SearchLine,
  type SearchResult,
  type SearchEntry,
} from "@/lib/search";
import type { SearchTarget } from "@/lib/show-on-page";

import { searchLinkGroups } from "./search-links";

const LAST_SEARCH_KEY = "last-search";

type LastSearch = {
  href: string;
  label: string;
  query: string;
  /** The text the search led to. Missing when it led to a whole page */
  line?: string;
};

const linkEntries: SearchEntry[] = searchLinkGroups.flatMap(
  ({ heading, links }) =>
    links.map(({ title, href }) => ({
      id: `link-${href}`,
      section: heading,
      title,
      href,
      lines: [],
    })),
);

type SearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: SearchEntry[];
  onNavigate: (href: string, target?: SearchTarget) => void;
};

// Looks like the command menu from https://github.com/ncdai/chanhdai.com (MIT)
// and searches like the one on https://ramx.in
export function SearchDialog({
  open,
  onOpenChange,
  entries,
  onNavigate,
}: SearchDialogProps) {
  // Kept here, so the last search is still there when the box opens again
  const [query, setQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    // New results start from the top, even if the old ones were scrolled
    listRef.current?.scrollTo({ top: 0 });
  }

  function handleSelect(href: string, target?: SearchTarget) {
    onOpenChange(false);
    onNavigate(href, target);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        showOverlay={false}
        className="block rounded-[14px] bg-neutral-50 p-0 font-sans shadow-lg max-sm:top-16 max-sm:translate-y-0 sm:max-w-lg dark:bg-popover dark:ring-foreground/20"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Search portfolio</DialogTitle>
          <DialogDescription>
            Search across projects, work, blog posts and skills.
          </DialogDescription>
        </DialogHeader>

        <Command shouldFilter={false} label="Search portfolio">
          <CommandInput
            value={query}
            onValueChange={handleQueryChange}
            placeholder="Search portfolio…"
          />

          <SearchList
            listRef={listRef}
            entries={entries}
            query={query}
            onSelect={handleSelect}
          />

          <div className="flex h-10 items-center justify-between pr-3 pl-4">
            <span className="text-xs text-muted-foreground">
              Search across my portfolio
            </span>
            <DialogClose
              aria-label="Close search"
              className="inline-flex h-6 items-center rounded-md bg-black/5 px-2 font-mono text-[0.65rem] text-muted-foreground shadow-[inset_0_0_1px] shadow-black/10 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 dark:bg-white/10 dark:shadow-white/20"
            >
              ESC
            </DialogClose>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

type SearchListProps = {
  listRef: RefObject<HTMLDivElement | null>;
  entries: SearchEntry[];
  query: string;
  onSelect: (href: string, target?: SearchTarget) => void;
};

// Mounts each time the box opens, so it always reads the newest last search
function SearchList({ listRef, entries, query, onSelect }: SearchListProps) {
  const allEntries = [...linkEntries, ...entries];
  const [lastSearch] = useState(readLastSearch);
  const isEmpty = query.trim() === "";
  const results = search(allEntries, query);

  function openResult({ href, query, line }: LastSearch) {
    onSelect(href, line === undefined ? undefined : { line, query });
  }

  // Leads to the words in the clicked line. The title row leads to the title,
  // or to the first match on its page when the title itself does not match
  function selectResult({ entry, matches }: SearchResult, line?: SearchLine) {
    const isMenuLink = entry.lines.length === 0;
    const isTitleMatch = splitMatches(entry.title, query).length > 1;
    const firstMatch = matches.find(({ href }) => !href) ?? matches.at(0);
    const target = line ?? (isTitleMatch ? { text: entry.title } : firstMatch);

    const lastSearch: LastSearch = {
      href: target?.href ?? entry.href,
      label: entry.title,
      query: query.trim(),
      line: isMenuLink ? undefined : target?.text,
    };
    saveLastSearch(lastSearch);
    openResult(lastSearch);
  }

  return (
    <div className="mx-1 overflow-hidden rounded-[10px] bg-background ring-1 ring-border">
      <CommandList
        ref={listRef}
        className="search-scroll h-[min(20rem,calc(100dvh-10rem))] max-h-none pb-1"
      >
        {isEmpty && (
          <>
            {/* Hidden if the page it points to is gone */}
            {lastSearch &&
              allEntries.some((entry) =>
                [entry, ...entry.lines].some(
                  ({ href }) => href === lastSearch.href,
                ),
              ) && (
                <CommandGroup heading="Last searched">
                  <CommandItem
                    value="last-search"
                    onSelect={() => openResult(lastSearch)}
                    className="flex-col items-stretch gap-0.5"
                  >
                    <span className="truncate font-medium">
                      {lastSearch.label}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {lastSearch.query}
                    </span>
                  </CommandItem>
                </CommandGroup>
              )}

            {searchLinkGroups.map(({ heading, links }) => (
              <CommandGroup key={heading} heading={heading}>
                {links.map(({ title, href, icon: Icon }) => (
                  <CommandItem
                    key={href}
                    value={href}
                    onSelect={() => onSelect(href)}
                  >
                    <Icon aria-hidden="true" />
                    <span className="truncate">{title}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </>
        )}

        {!isEmpty && results.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No results found.
          </p>
        )}

        {results.length > 0 && (
          <CommandGroup>
            {results.map(({ entry, matches }) => (
              <div key={entry.id} className="not-first:mt-1">
                <CommandItem
                  value={entry.id}
                  onSelect={() => selectResult({ entry, matches })}
                  className="flex-col items-stretch gap-0.5"
                >
                  <span className="text-xs text-muted-foreground">
                    {entry.section}
                  </span>
                  <span className="font-medium">
                    <Highlight text={entry.title} query={query} />
                  </span>
                </CommandItem>

                {/* The line sits outside the rows, so their highlight never covers it */}
                {matches.length > 0 && (
                  <div className="ml-2.5 border-l pl-1">
                    {matches.map((line) => (
                      <CommandItem
                        key={line.text}
                        value={`${entry.id}: ${line.text}`}
                        onSelect={() => selectResult({ entry, matches }, line)}
                      >
                        <span className="text-foreground/80">
                          <Highlight text={line.text} query={query} />
                        </span>
                      </CommandItem>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </div>
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  return splitMatches(text, query).map((piece, index) =>
    index % 2 === 1 ? (
      <mark
        key={index}
        className="rounded-sm bg-amber-400/45 px-0.5 text-foreground dark:bg-amber-300/35"
      >
        {piece}
      </mark>
    ) : (
      piece
    ),
  );
}

function readLastSearch(): LastSearch | null {
  try {
    const saved = JSON.parse(localStorage.getItem(LAST_SEARCH_KEY) ?? "null");
    const isValid = [saved?.href, saved?.label, saved?.query].every(
      (value) => typeof value === "string",
    );
    if (!isValid) return null;
    return typeof saved.line === "string" ? saved : { ...saved, line: undefined };
  } catch {
    return null;
  }
}

function saveLastSearch(lastSearch: LastSearch) {
  try {
    localStorage.setItem(LAST_SEARCH_KEY, JSON.stringify(lastSearch));
  } catch {
    // Storage is blocked: search still works, it just does not remember
  }
}
