/**
 * discover.ts — SilentStars nightly candidate discovery
 *
 * Queries the GitHub REST Search API to find small repos that are still active.
 * Two passes — "fresh" (last 90d) and "deep" (90–180d) — with no language filter.
 *
 * Output: data/discovered.json  { discoveredAt, candidates: ["owner/repo", ...] }
 * Run:    npm run discover
 * Env:    GITHUB_TOKEN (required — authenticated limit is 30 req/min)
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isExcludedOwner } from './discovery-filter.ts';
import { readPages, keepPrevious } from './discovery-pages.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ──────────────────────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────────────────────

interface DiscoveryConfig {
  starsRange: { min: number; max: number };
  pushedWithinDays: number;
  maxCandidatesPerNight: number;
  vitalityThreshold: number; // used by collect.ts, stored here as canonical source
  excludeRepos?: string[];   // never discovered (e.g. SilentStars itself)
}

interface DiscoveredJson {
  discoveredAt: string;
  candidates: string[]; // owner/repo strings
}

interface SearchItem {
  full_name: string;
  archived: boolean;
  fork: boolean;
  language: string | null;
}

interface SearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: SearchItem[];
  message?: string; // present on error responses
}

// ──────────────────────────────────────────────────────────────────────────────
// Search API
// ──────────────────────────────────────────────────────────────────────────────

/** One page of results, or null when the search failed after every retry. */
async function searchRepos(
  token: string,
  query: string,
  page = 1,
  retries = 4
): Promise<SearchItem[] | null> {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=updated&order=desc&per_page=100&page=${page}`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'silentstars-discover',
      },
    });

    if (res.status === 200) {
      const body = (await res.json()) as SearchResponse;
      return body.items ?? [];
    }

    if (res.status === 403 || res.status === 429) {
      // Respect X-RateLimit-Reset if present, otherwise exponential backoff
      const resetAt = res.headers.get('X-RateLimit-Reset');
      const waitMs = resetAt
        ? Math.max(0, Number(resetAt) * 1000 - Date.now()) + 500
        : Math.pow(2, attempt + 1) * 2000;
      console.warn(`  ⏳  Rate limited — waiting ${Math.round(waitMs / 1000)}s…`);
      await new Promise(r => setTimeout(r, waitMs));
      continue;
    }

    // 422 = unprocessable query, 503 = transient — don't retry 422
    if (res.status === 422) {
      console.warn(`  ⚠  Invalid query (422): ${query}`);
      return null;
    }

    if (attempt < retries) {
      await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
    }
  }

  console.warn(`  ⚠  Giving up after ${retries + 1} attempts for query: ${query}`);
  return null;
}

// ──────────────────────────────────────────────────────────────────────────────
// Main
// ──────────────────────────────────────────────────────────────────────────────

async function main() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.error('❌  GITHUB_TOKEN is not set.');
    process.exit(1);
  }

  // Load config
  const configPath = resolve(ROOT, 'data/discovery.config.json');
  if (!existsSync(configPath)) {
    console.error('❌  data/discovery.config.json not found.');
    process.exit(1);
  }
  const config: DiscoveryConfig = JSON.parse(readFileSync(configPath, 'utf8'));

  // Build date strings for two activity windows:
  // "fresh"  — pushed within pushedWithinDays (default 90d) → thriving/newborn candidates
  // "deep"   — pushed 90..180d ago → at_risk/quiet candidates (currently invisible)
  const toDate = (daysAgo: number) =>
    new Date(Date.now() - daysAgo * 86_400_000).toISOString().slice(0, 10);

  const pushedAfter     = toDate(config.pushedWithinDays);       // 90d ago
  const pushedAfterDeep = toDate(config.pushedWithinDays * 2);   // 180d ago

  // Build known-repos Set from promoted.json (active entries) + previous discovered.json
  // This prevents adding repos we already track
  const knownRepos = new Set<string>();
  config.excludeRepos?.forEach(r => knownRepos.add(r.toLowerCase()));

  const promotedPath = resolve(ROOT, 'data/promoted.json');
  if (existsSync(promotedPath)) {
    const allPromoted = JSON.parse(readFileSync(promotedPath, 'utf8')) as Array<{ repo: string; until: string | null }>;
    const now = new Date();
    allPromoted
      .filter(p => !p.until || new Date(p.until) > now)
      .forEach(p => knownRepos.add(p.repo.toLowerCase()));
  }

  const discoveredPath = resolve(ROOT, 'data/discovered.json');
  let previousCount = 0;
  if (existsSync(discoveredPath)) {
    const prev: DiscoveredJson = JSON.parse(readFileSync(discoveredPath, 'utf8'));
    previousCount = prev.candidates.length;
    prev.candidates.forEach(r => knownRepos.add(r.toLowerCase()));
  }

  // Two passes — "fresh" (last 90d) + "deep" (90-180d) — no language filter.
  // Deep pass unblocks at_risk/quiet status by including less-recently-pushed repos.
  const newCandidates: string[] = [];
  const { min, max } = config.starsRange;

  const buildQuery = (afterDate: string, beforeDate?: string) => {
    const parts = [
      `stars:${min}..${max}`,
      `pushed:>${afterDate}`,
      `is:public`,
      `archived:false`,
      `fork:false`,
    ];
    if (beforeDate) parts.push(`pushed:<${beforeDate}`);
    return parts.join(' ');
  };

  const addItems = (items: SearchItem[], label: string) => {
    let added = 0;
    for (const item of items) {
      if (newCandidates.length >= config.maxCandidatesPerNight) break;
      if (item.archived || item.fork || !item.language) continue;
      const fullName = item.full_name;
      if (!knownRepos.has(fullName.toLowerCase()) && !isExcludedOwner(fullName)) {
        newCandidates.push(fullName);
        knownRepos.add(fullName.toLowerCase());
        added++;
      }
    }
    console.log(`    → ${items.length} results, ${added} new (${label})`);
  };

  const isFull = () => newCandidates.length >= config.maxCandidatesPerNight;
  const runPass = (query: string, label: string) => readPages(
    page => searchRepos(token, query, page),
    (items, page) => addItems(items, `${label} p${page}`),
    isFull,
    () => new Promise(r => setTimeout(r, 2000)),
  );

  console.log(`🔍  Pass 1 (fresh): stars ${min}..${max}, pushed after ${pushedAfter}`);
  let ok = await runPass(buildQuery(pushedAfter), 'fresh');

  if (!isFull()) {
    console.log(`\n🔍  Pass 2 (deep): stars ${min}..${max}, pushed ${pushedAfterDeep}..${pushedAfter}`);
    ok = await runPass(buildQuery(pushedAfterDeep, pushedAfter), 'deep') && ok;
  }

  if (keepPrevious({ ok, found: newCandidates.length, previous: previousCount })) {
    console.warn(`\n⚠  Search failed with ${newCandidates.length} candidates found: keeping the previous ${previousCount}`);
    return;
  }

  // Write discovered.json — replaces previous (nightly refresh)
  const output: DiscoveredJson = {
    discoveredAt: new Date().toISOString(),
    candidates: newCandidates,
  };
  writeFileSync(discoveredPath, JSON.stringify(output, null, 2));

  console.log(`\n✅  Discovered ${newCandidates.length} new candidates → data/discovered.json`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
