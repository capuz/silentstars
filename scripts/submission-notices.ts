/**
 * submission-notices.ts — what the submitter hears, and from whom.
 *
 * One owner per message, so nobody gets the same one twice however many runs overlap:
 *   announceQueued  process-submission.yml's notify job: "your post is queued". Silent
 *                   once the post is out, even when another submission's run posted it.
 *   announcePosted  bsky-queue-drain.ts, right after posting: final comment, labels,
 *                   close, and the only acceptance email. The drain also does it for
 *                   queued projects that were posted some other way.
 */
import { queuedComment, postedComment, type QueueEntry } from './bsky-queue.ts';
import { slugify, type PostedEntry } from './post-shared.ts';

/** Throws when the request fails. A DELETE of something already gone is not a failure. Only a GET resolves to the JSON. */
export type IssueApi = (method: 'GET' | 'POST' | 'PATCH' | 'DELETE', path: string, body?: Record<string, unknown>) => Promise<unknown>;

export function githubIssueApi(owner: string, repo: string, token: string): IssueApi {
  return async (method, path, body) => {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!res.ok && !(method === 'DELETE' && res.status === 404)) throw new Error(`${method} ${path}: ${res.status}`);
    return method === 'GET' ? res.json() : undefined;
  };
}

/** Edits the bot's first comment, so the links land there; a new one only if its id is unknown. */
function comment(api: IssueApi, entry: Pick<QueueEntry, 'issue' | 'ackCommentId'>, body: string): Promise<unknown> {
  return entry.ackCommentId
    ? api('PATCH', `/issues/comments/${entry.ackCommentId}`, { body })
    : api('POST', `/issues/${entry.issue}/comments`, { body });
}

/** Runs every step even if one fails, since nobody retries them, and returns what failed. */
async function attempt(steps: Array<[string, () => Promise<unknown>]>): Promise<string[]> {
  const failed: string[] = [];
  for (const [name, step] of steps) {
    try { await step(); } catch (err) { failed.push(`${name} (${(err as Error).message})`); }
  }
  return failed;
}

interface QueuedNotice {
  entry: Pick<QueueEntry, 'repo' | 'issue' | 'submitter' | 'ackCommentId'>;
  name: string;
  baseUrl: string;
  posted: PostedEntry[];
  /** Submissions in line before this one. */
  ahead: number;
  cardBuilt: boolean;
  cardLive: boolean;
  api: IssueApi;
}

export async function announceQueued(n: QueuedNotice): Promise<string[]> {
  const { entry, name, api } = n;
  if (n.posted.some(p => p.repo.toLowerCase() === entry.repo.toLowerCase() && p.platforms.bsky)) {
    console.log(`${entry.repo} is already on Bluesky: the queue drain closes its issue`);
    return [];
  }
  const cardOk = n.cardBuilt || n.cardLive;
  const body = cardOk
    ? queuedComment({
        author: entry.submitter, name, cardUrl: `${n.baseUrl}/projects/${slugify(entry.repo)}/`, ahead: n.ahead, live: n.cardLive,
      })
    : `Hey @${entry.submitter}! ✅\n\n**${name}** has been accepted, but I hit a snag building the card — I'm on it and will update this comment once it's live.`;
  return attempt([
    ['comment', () => comment(api, entry, body)],
    // Left by an earlier attempt of this run.
    ...(cardOk ? [['needs-review label', () => api('DELETE', `/issues/${entry.issue}/labels/needs-review`)] as [string, () => Promise<unknown>]] : []),
    ['labels', () => api('POST', `/issues/${entry.issue}/labels`, { labels: cardOk ? ['accepted', 'bsky-queued'] : ['needs-review'] })],
  ]);
}

interface PostedNotice {
  entry: QueueEntry;
  name: string;
  baseUrl: string;
  bskyUrl: string;
  api: IssueApi;
  email: () => Promise<unknown>;
}

export function announcePosted({ entry, name, baseUrl, bskyUrl, api, email }: PostedNotice): Promise<string[]> {
  const cardUrl = `${baseUrl}/projects/${slugify(entry.repo)}/`;
  const issue = `/issues/${entry.issue}`;
  return attempt([
    ['comment', () => comment(api, entry, postedComment({ author: entry.submitter, name, cardUrl, bskyUrl }))],
    ['email', email],
    ['bsky-queued label', () => api('DELETE', `${issue}/labels/bsky-queued`)],
    // Left by the notify job when the card failed to build on the first try.
    ['needs-review label', () => api('DELETE', `${issue}/labels/needs-review`)],
    ['accepted label', () => api('POST', `${issue}/labels`, { labels: ['accepted'] })],
    ['close', () => api('PATCH', issue, { state: 'closed', state_reason: 'completed' })],
  ]);
}
