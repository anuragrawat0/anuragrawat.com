export type SearchLine = {
  text: string;
  /** Only when this text is on another page than the entry */
  href?: string;
};

export type SearchEntry = {
  id: string;
  /** Shown above the title, e.g. "Blog" */
  section: string;
  title: string;
  href: string;
  /** Other text on the page that belongs to this entry */
  lines: readonly SearchLine[];
};

export type SearchResult = {
  entry: SearchEntry;
  /** The lines that contain the search, listed under the title */
  matches: SearchLine[];
};

function getTerms(query: string) {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

/** Finds the entries that contain every word of the query, title matches first. */
export function search(
  entries: readonly SearchEntry[],
  query: string,
): SearchResult[] {
  const terms = getTerms(query);
  if (terms.length === 0) return [];

  const inTitle: SearchResult[] = [];
  const inText: SearchResult[] = [];

  for (const entry of entries) {
    const title = entry.title.toLowerCase();
    const text = [entry.section, entry.title, ...entry.lines.map(({ text }) => text)]
      .join("\n")
      .toLowerCase();
    if (!terms.every((term) => text.includes(term))) continue;

    const matches = entry.lines.filter(({ text }) => {
      const lowerLine = text.toLowerCase();
      return terms.some((term) => lowerLine.includes(term));
    });
    const group = terms.some((term) => title.includes(term)) ? inTitle : inText;
    group.push({ entry, matches });
  }

  return [...inTitle, ...inText];
}

/** Splits text into pieces: every odd piece is a match to highlight. */
export function splitMatches(text: string, query: string) {
  // Longest first, so "type" does not cut "typescript" short
  const terms = getTerms(query).sort((a, b) => b.length - a.length);
  if (terms.length === 0) return [text];

  const pattern = terms
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  return text.split(new RegExp(`(${pattern})`, "gi"));
}
