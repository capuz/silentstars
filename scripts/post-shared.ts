import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { isListable } from './discovery-filter.ts';

export interface PostedEntry {
  repo: string;
  slug: string;
  postedAt: string;
  platforms: Record<string, { url: string; postedAt: string }>;
  /** Slugs this post lived under before its repo was renamed; they redirect here. */
  previousSlugs?: string[];
  /** Posted from an accepted submission; counts toward the daily cap in bsky-queue.ts. */
  communityPick?: true;
  /** GitHub login of who submitted it: one post per author a day (bsky-queue.ts). */
  submitter?: string;
}

export interface Project {
  repo: string;
  name: string;
  description: string;
  url: string;
  language: string | null;
  languages?: string[];
  topics?: string[];
  createdAt: string;
  revivedAfterMonths?: number;
  stars: number;
  healthScore: number;
  undervaluedScore: number;
  status: string;
  tags: string[];
  readmeQualityOk: boolean;
  hasPage: boolean;
}

export interface LatestData {
  collectedAt: string;
  projects: Project[];
}

export const POSTED_PATH = join(process.cwd(), 'data', 'posted.json');

// Single source of truth for repo → slug: collect.ts (page/OG filenames) and
// every posting script import this one, so the OG filename a post requests
// always matches the one the build produced.
export function slugify(nameWithOwner: string): string {
  return nameWithOwner.replace('/', '--').toLowerCase().replace(/[^a-z0-9-]/g, '-');
}

// Local-first: in CI the deploy job hands the PNGs to the post jobs via a
// workflow artifact (OG_DIR), so the image never round-trips the Pages CDN.
// The CDN fetch below is the fallback for local/manual runs.
export async function loadOgImage(slug: string, baseUrl: string): Promise<Buffer> {
  const ogDir = process.env.OG_DIR;
  if (ogDir) {
    const path = join(ogDir, `${slug}.png`);
    if (existsSync(path)) return readFileSync(path);
    console.warn(`OG image not found at ${path}, falling back to CDN fetch`);
  }
  return fetchOgImage(`${baseUrl}/og/${slug}.png`);
}

// Right after a GitHub Pages deploy, a just-published asset can 404 while the
// CDN edge catches up — and Fastly caches those interim 404s, so plain retries
// keep hitting the same poisoned entry forever (observed: 8 attempts / ~3min,
// all served the cached 404). Each attempt uses a unique cache-busting query
// param to get a fresh cache key.
export async function fetchOgImage(url: string): Promise<Buffer> {
  const attempts = 8;
  for (let i = 1; i <= attempts; i++) {
    const res = await fetch(`${url}?cb=${Date.now()}`);
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (i === attempts) throw new Error(`Failed to fetch OG image: ${url} (${res.status})`);
    await new Promise(r => setTimeout(r, i * 5000));
  }
  throw new Error(`Failed to fetch OG image: ${url}`);
}

export function loadPosted(): PostedEntry[] {
  return existsSync(POSTED_PATH) ? JSON.parse(readFileSync(POSTED_PATH, 'utf8')) : [];
}

export function savePosted(entries: PostedEntry[]): void {
  writeFileSync(POSTED_PATH, JSON.stringify(entries, null, 2));
}

const ACTIVE_STATUSES = ['thriving', 'newborn', 'revived', 'watched'];

// Shared by select-post.ts and post.ts — the candidate pool for the daily highlight:
// active status, a README with enough real prose, not already posted
// ('any' excludes repos posted on any platform, including the historical X posts
// still recorded in posted.json), not waiting in the submissions queue (its post goes
// out from there, and closes the issue), ranked by undervaluedScore.
export function selectTop20(
  projects: Project[], posted: PostedEntry[], platform: 'bsky' | 'any', queued: Array<{ repo: string }>,
): Project[] {
  const inQueue = new Set(queued.map(e => e.repo.toLowerCase()));
  const alreadyPosted = new Set(
    posted
      .filter(e => platform === 'any'
        ? Object.keys(e.platforms).length > 0
        : e.platforms[platform])
      .map(e => e.repo.toLowerCase()),
  );
  return projects
    .filter(p => ACTIVE_STATUSES.includes(p.status))
    .filter(p => p.readmeQualityOk)
    .filter(p => p.hasPage)
    .filter(p => !alreadyPosted.has(p.repo.toLowerCase()) && !inQueue.has(p.repo.toLowerCase()))
    .filter(p => isListable(p.repo, p.stars))
    .sort((a, b) => b.undervaluedScore - a.undervaluedScore)
    .slice(0, 20);
}

export function recordPost(
  repo: string, platform: string, url: string, entries: PostedEntry[], opts: { communityPick?: boolean; submitter?: string } = {},
): PostedEntry[] {
  const slug = slugify(repo);
  const now  = new Date().toISOString();
  const extra = {
    ...(opts.communityPick ? { communityPick: true as const } : {}),
    ...(opts.submitter ? { submitter: opts.submitter } : {}),
  };
  const existing = entries.find(e => e.repo.toLowerCase() === repo.toLowerCase());
  if (existing) {
    existing.platforms[platform] = { url, postedAt: now };
    Object.assign(existing, extra);
    return entries;
  }
  return [...entries, { repo, slug, postedAt: now, platforms: { [platform]: { url, postedAt: now } }, ...extra }];
}

export const LANG_HASHTAG: Record<string, string> = {
  // Web
  HTML: '#html5', 'HTML5': '#html5', CSS: '#css3',
  JavaScript: '#javascript', TypeScript: '#typescript',
  Sass: '#sass', SCSS: '#sass', WebAssembly: '#webassembly',
  // General purpose
  Python: '#python', Rust: '#rust', Go: '#golang',
  Java: '#java', Kotlin: '#kotlin', Swift: '#swift',
  'C#': '#csharp', 'C++': '#cpp', C: '#c', Ruby: '#ruby',
  PHP: '#php', Scala: '#scala', Elixir: '#elixir',
  Haskell: '#haskell', Lua: '#lua', Dart: '#dart',
  Julia: '#julia', OCaml: '#ocaml', 'F#': '#fsharp',
  Erlang: '#erlang', Clojure: '#clojure', Groovy: '#groovy',
  Crystal: '#crystal', Nim: '#nim', Zig: '#zig',
  CoffeeScript: '#coffeescript', Elm: '#elm', Perl: '#perl',
  Shell: '#bash', Bash: '#bash', PowerShell: '#powershell',
  R: '#r', Solidity: '#solidity', 'Objective-C': '#objectivec',
  Fortran: '#fortran', COBOL: '#cobol', D: '#d',
  Haxe: '#haxe', MATLAB: '#matlab', Processing: '#processing',
};

// Rotated by post.ts via a date-seeded pick, independent of which project got
// picked, so the post shape varies day to day instead of always reading
// "Silent star of the day".
const OPENERS = ['🌟 Silent star of the day', "🔭 Today's find", '🔎 Under the radar, still active'];
const CTAS    = [
  '⭐ give it a star',
  '👀 worth a look',
  '🔗 check it out',
  '🧭 go explore it',
  '🛠️ try it out',
  '🍴 fork it, poke at it',
  '💬 say hi to the maintainers',
  '📌 bookmark this one',
  '🌱 quiet repo, steady commits',
  '🚀 take it for a spin',
];

export function pickOpener(seed: string): string {
  return OPENERS[seededIndex(seed, OPENERS.length)]!;
}

export function pickCta(seed: string): string {
  return CTAS[seededIndex(seed, CTAS.length)]!;
}

// GitHub topics as extra hashtags, skipping anything already covered by the
// language tags and capped so the post doesn't turn into a hashtag wall.
export function topicHashtags(topics: string[], langTags: string[], max = 2): string[] {
  const used = new Set(langTags.map(t => t.replace(/^#/, '').toLowerCase()));
  const out: string[] = [];
  for (const topic of topics) {
    const tag = topic.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!tag || used.has(tag) || out.includes(`#${tag}`)) continue;
    out.push(`#${tag}`);
    if (out.length >= max) break;
  }
  return out;
}

export function loadCommunityTags(): string[] {
  const p = join(process.cwd(), 'data', 'community-tags.txt');
  if (!existsSync(p)) return ['#indiedev', '#opensource'];
  return readFileSync(p, 'utf8')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.startsWith('#'));
}

export function seededIndex(seed: string, max: number): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return Math.abs(h) % max;
}

// Bluesky facets index UTF-8 bytes, not JS string positions.
export function byteLen(str: string): number {
  return new TextEncoder().encode(str).length;
}

export function hashtagFacets(text: string) {
  const encoder = new TextEncoder();
  const result  = [];
  // Only a # that starts a word: "example.com/#demo" is a URL fragment, not a tag.
  const regex   = /(?<=^|\s)#([a-zA-Z][a-zA-Z0-9]*)/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    const byteStart = encoder.encode(text.slice(0, match.index)).length;
    const byteEnd   = byteStart + encoder.encode(match[0]).length;
    result.push({
      index: { byteStart, byteEnd },
      features: [{ $type: 'app.bsky.richtext.facet#tag', tag: match[1] }],
    });
  }
  return result;
}

export function truncate(str: string, max: number): string {
  if (str.length <= max) return str;
  return str.slice(0, max - 1).trimEnd() + '…';
}

// Shared by process-submission.ts (submitter fallback) and notify-owners.ts
// (repo owner outreach) — public email first, then the profile page scrape
// GitHub still renders for users who opted in via "Public email on profile".
export async function resolveGithubPublicEmail(login: string, token: string): Promise<string> {
  const res = await fetch(`https://api.github.com/users/${login}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });
  if (res.ok) {
    const data = await res.json() as { email?: string | null };
    if (data.email) return data.email;
  }
  try {
    const profile = await fetch(`https://github.com/${login}`);
    if (!profile.ok) return '';
    const html = await profile.text();
    const m = html.match(/itemprop="email"[^>]*>([^<\s]+)/);
    return m ? m[1].trim() : '';
  } catch { return ''; }
}

export interface BskyAccount { handle: string; did: string }

// GitHub profiles can link a Bluesky account (provider "bluesky"); older or
// hand-entered links show up as "generic" with a bsky.app URL.
export function blueskyHandleFromSocialAccounts(accounts: Array<{ provider: string; url: string }>): string | null {
  for (const a of accounts) {
    const m = a.url.match(/^https?:\/\/bsky\.app\/profile\/([^/?#]+)/i);
    if (m && (a.provider === 'bluesky' || a.provider === 'generic')) return decodeURIComponent(m[1]).replace(/^@/, '');
  }
  return null;
}

// Best-effort: any failure means "no mention", never a failed post.
export async function resolveBlueskyAccount(login: string, token?: string): Promise<BskyAccount | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(login)}/social_accounts`, {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
    if (!res.ok) return null;
    const handle = blueskyHandleFromSocialAccounts(await res.json() as Array<{ provider: string; url: string }>);
    if (!handle) return null;
    // Profile URLs can carry a DID instead of a handle; getProfile accepts both
    // and returns the canonical pair, confirming the account still exists.
    const prof = await fetch(`https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${encodeURIComponent(handle)}`);
    if (!prof.ok) return null;
    const data = await prof.json() as { handle?: string; did?: string };
    if (!data.did || !data.handle || data.handle === 'handle.invalid') return null;
    return { handle: data.handle, did: data.did };
  } catch { return null; }
}
