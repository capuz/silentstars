/**
 * pending-submissions.ts — which accepted submissions `collect.ts --pending` works on,
 * and how their data joins the last full collect. Pure functions, no I/O.
 */
import { slugify } from './post-shared.ts';

const key = (repo: string) => repo.toLowerCase();

interface ListedProject { repo: string; hasPage?: boolean }

/**
 * Queued repos that aren't fully on the site: no page, no entry in latest.json, or a page
 * from discovery that doesn't say yet it was submitted. That last one only counts while the
 * promotion lasts, since after it no collect would mark the page.
 *
 * @param pageOf content of a project page by slug, or null when there is none
 */
export function pendingSubmissions(
  queued: string[], promoted: Set<string>, listed: ListedProject[], pageOf: (slug: string) => string | null,
): string[] {
  const withPage = new Set(listed.filter(p => p.hasPage).map(p => key(p.repo)));
  return queued.filter(repo => {
    const page = pageOf(slugify(repo));
    if (page === null || !withPage.has(key(repo))) return true;
    return promoted.has(key(repo)) && !/^promoted: true$/m.test(page.split('\n---')[0]!);
  });
}

/** `fresh` replaces its own entries in place and the new ones go last; the rest stays as it was. */
export function mergeByRepo<T extends { repo: string }>(previous: T[], fresh: T[]): T[] {
  const byRepo = new Map(fresh.map(p => [key(p.repo), p]));
  const merged = previous.map(p => {
    const next = byRepo.get(key(p.repo));
    byRepo.delete(key(p.repo));
    return next ?? p;
  });
  return [...merged, ...byRepo.values()];
}
