/** discovery-pages.ts — paging rules for discover.ts, apart from it so they can be tested. */

/** GitHub search serves at most 1,000 results: 10 pages of 100. */
export const MAX_PAGES = 10;

/**
 * Reads search pages until one comes back empty or `isFull()`. A short page is not
 * the end: GitHub drops results from a page (99 instead of 100) with more behind it.
 * `fetchPage` returns null when the search failed; the pass then stops and returns false,
 * as it does when the first page is empty.
 */
export async function readPages<T>(
  fetchPage: (page: number) => Promise<T[] | null>,
  add: (items: T[], page: number) => void,
  isFull: () => boolean,
  pause: () => Promise<void>,
): Promise<boolean> {
  for (let page = 1; page <= MAX_PAGES && !isFull(); page++) {
    if (page > 1) await pause();
    const items = await fetchPage(page);
    if (!items) return false;
    // Thousands of repos match, so nothing on page 1 is GitHub failing with a 200.
    if (items.length === 0) return page > 1;
    add(items, page);
  }
  return true;
}

/** After a failed search a shorter list would drop pages from the site for nothing, and an empty one always would. */
export function keepPrevious({ ok, found, previous }: { ok: boolean; found: number; previous: number }): boolean {
  return found < previous && (!ok || found === 0);
}
