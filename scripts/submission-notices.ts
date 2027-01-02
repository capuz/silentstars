/**
 * submission-notices.ts — what the submitter hears, and from whom.
 *
 * One owner per message, so nobody gets the same one twice however many runs overlap:
 *   announceQueued  "you're in, your post is queued", and closes the issue if the card
 *                   is online. From process-submission.yml's notify job and from the
 *                   queue drain, for issues still open. Silent once the post is out.
 *   announcePosted  bsky-queue-drain.ts, right after posting: the link, labels, and the
 *                   only acceptance email. Edits the first comment and closes the issue
 *                   if it's still open; otherwise the link goes in a new comment, since
 *                   an edit notifies nobody. The drain also does it for queued projects
 *                   that were posted some other way.
 * Neither closes an issue again once the queue entry says issueClosed.
 */
import { queuedComment, postedComment, postOutComment, type QueueEntry } from './bsky-queue.ts';
import { slugify, type PostedEntry } from './post-shared.ts';

/** Throws when the request fails. A DELETE of something already gone is not a failure. Only a GET resolves to the JSON. */
export type IssueApi = (method: 'GET' | 'POST' | 'PATCH' | 'DELETE', path: string, body?: Record<string, unknown>) => Promise<unknown>;

const TIMEOUT_MS = 15_000;

export class IssueApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

/** No answer counts as not online. */
export function isCardLive(baseUrl: string, repo: string): Promise<boolean> {
  // Unique query: the CDN caches 404s (see fetchOgImage in post-shared.ts).
  return fetch(`${baseUrl}/projects/${slugify(repo)}/?cb=${Date.now()}`, { signal: AbortSignal.timeout(TIMEOUT_MS) })
    .then(r => r.ok, () => false);
}

export function githubIssueApi(owner: string, repo: string, token: string): IssueApi {
  return async (method, path, body) => {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}${path}`, {
      method,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!res.ok && !(method === 'DELETE' && res.status === 404)) throw new IssueApiError(`${method} ${path}: ${res.status}`, res.status);
    return method === 'GET' ? res.json() : undefined;
  };
}

type CommentTarget = Pick<QueueEntry, 'issue' | 'ackCommentId'>;

const newComment = (api: IssueApi, entry: CommentTarget, body: string) =>
  api('POST', `/issues/${entry.issue}/comments`, { body });

/** Edits the bot's first comment; a new one only if its id is unknown or it was deleted. */
async function editComment(api: IssueApi, entry: CommentTarget, body: string): Promise<unknown> {
  if (!entry.ackCommentId) return newComment(api, entry, body);
  try {
    return await api('PATCH', `/issues/comments/${entry.ackCommentId}`, { body });
  } catch (err) {
    if (err instanceof IssueApiError && err.status === 404) return newComment(api, entry, body);
    throw err;
  }
}

const closeIssue = (api: IssueApi, issue: number) =>
  api('PATCH', `/issues/${issue}`, { state: 'closed', state_reason: 'completed' });

/** Runs every step even if one fails, since nobody retries them, and returns what failed. */
async function attempt(steps: Array<[string, () => Promise<unknown>]>): Promise<string[]> {
  const failed: string[] = [];
  for (const [name, step] of steps) {
    try { await step(); } catch (err) { failed.push(`${name} (${(err as Error).message})`); }
  }
  return failed;
}

interface QueuedNotice {
  entry: Pick<QueueEntry, 'repo' | 'issue' | 'submitter' | 'ackCommentId' | 'issueClosed'>;
  name: string;
  baseUrl: string;
  posted: PostedEntry[];
  /** Submissions in line before this one. */
  ahead: number;
  cardBuilt: boolean;
  cardLive: boolean;
  api: IssueApi;
}

/** `closed`: this call closed the issue. */
export async function announceQueued(n: QueuedNotice): Promise<{ closed: boolean; failed: string[] }> {
  const { entry, name, api } = n;
  if (n.posted.some(p => p.repo.toLowerCase() === entry.repo.toLowerCase() && p.platforms.bsky)) {
    console.log(`${entry.repo} is already on Bluesky: the queue drain finishes its issue`);
    return { closed: false, failed: [] };
  }
  const cardOk = n.cardBuilt || n.cardLive;
  const body = cardOk
    ? queuedComment({
        author: entry.submitter, name, cardUrl: `${n.baseUrl}/projects/${slugify(entry.repo)}/`, ahead: n.ahead, live: n.cardLive,
      })
    : `Hey @${entry.submitter}! ✅\n\n**${name}** has been accepted, but I hit a snag building the card — I'm on it and will update this comment once it's live.`;
  const failed = await attempt([['comment', () => editComment(api, entry, body)]]);
  const commented = failed.length === 0;
  failed.push(...await attempt([
    // Left by an earlier attempt of this run.
    ...(cardOk ? [['needs-review label', () => api('DELETE', `/issues/${entry.issue}/labels/needs-review`)] as [string, () => Promise<unknown>]] : []),
    ['labels', () => api('POST', `/issues/${entry.issue}/labels`, { labels: cardOk ? ['accepted', 'bsky-queued'] : ['needs-review'] })],
  ]));
  // Without its comment the issue stays open for the next drain: closed, nobody would
  // come back to fix the old text.
  if (!n.cardLive || entry.issueClosed || !commented) return { closed: false, failed };
  const closing = await attempt([['close', () => closeIssue(api, entry.issue)]]);
  return { closed: closing.length === 0, failed: [...failed, ...closing] };
}

interface PostedNotice {
  entry: QueueEntry;
  name: string;
  baseUrl: string;
  bskyUrl: string;
  api: IssueApi;
  email: () => Promise<unknown>;
}

export async function announcePosted({ entry, name, baseUrl, bskyUrl, api, email }: PostedNotice): Promise<string[]> {
  const issue = `/issues/${entry.issue}`;
  const state = await api('GET', issue).then(
    i => (i as { state?: string }).state,
    err => { console.warn(`  ⚠ #${entry.issue}: ${(err as Error).message}, leaving the link in a new comment`); return undefined; },
  );
  const author = entry.submitter;
  const firstClose = state === 'open' && !entry.issueClosed;
  return attempt([
    ['comment', () => firstClose
      ? editComment(api, entry, postedComment({ author, name, cardUrl: `${baseUrl}/projects/${slugify(entry.repo)}/`, bskyUrl }))
      : newComment(api, entry, postOutComment({ author, name, bskyUrl }))],
    ['email', email],
    ['bsky-queued label', () => api('DELETE', `${issue}/labels/bsky-queued`)],
    // Left by the notify job when the card failed to build on the first try.
    ['needs-review label', () => api('DELETE', `${issue}/labels/needs-review`)],
    ['accepted label', () => api('POST', `${issue}/labels`, { labels: ['accepted'] })],
    ...(state !== 'closed' && !entry.issueClosed
      ? [['close', () => closeIssue(api, entry.issue)] as [string, () => Promise<unknown>]] : []),
  ]);
}
