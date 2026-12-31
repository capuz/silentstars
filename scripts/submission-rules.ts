/**
 * submission-rules.ts — submissions the site could never list
 *
 * Automatic discovery already leaves these out (discovery-filter.ts), and collect.ts
 * skips forks. Accepting one by issue would queue a post for a project with no card,
 * or one missing from every listing.
 */
import config from '../data/discovery.config.json' with { type: 'json' };
import { isExcludedOwner, isExcludedRepo } from './discovery-filter.ts';

/** Why the repo can't be listed, or null when it can. */
export function listingRejection(repo: { full_name: string; fork: boolean }): string | null {
  if (repo.fork) {
    return 'The repository is a fork. SilentStars lists original repositories, so feel free to submit the upstream project instead.';
  }
  if (isExcludedOwner(repo.full_name)) {
    return 'The repository belongs to a company account. SilentStars focuses on independent projects.';
  }
  if (isExcludedRepo(repo.full_name, config.excludeRepos)) {
    return 'This repository is on the list of projects SilentStars does not track.';
  }
  return null;
}
