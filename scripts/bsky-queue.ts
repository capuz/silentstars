/**
 * bsky-queue.ts — accepted submissions waiting for their Bluesky post
 *
 * An accepted submission goes live on the site right away, but its Bluesky
 * post goes through data/bsky-queue.json: at most DAILY_COMMUNITY_CAP
 * community picks go out per UTC day, oldest first. On a quiet day the queue
 * is empty and the post goes out within minutes, as before. On a busy day (or
 * when a deploy times out) the rest wait, and bsky-queue.yml drains the queue
 * a few times a day: it posts, edits the issue comment with the link, emails
 * the submitter and closes the issue. Same idea as standby.ts: a queue in the
 * repo, drained by a scheduled workflow, with nothing left for a human to do.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { PostedEntry } from './post-shared.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const QUEUE_PATH = resolve(ROOT, 'data', 'bsky-queue.json');
export const DAILY_COMMUNITY_CAP = 3;

export interface QueueEntry {
  repo: string;
  issue: number;
  /** GitHub login of whoever opened the submission issue (credited in the post). */
  submitter: string;
  since: string;
  /** The bot's acknowledgement comment, edited in place once the post is out. */
  ackCommentId?: number;
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
const day = (d: Date) => d.toISOString().slice(0, 10);

export function readQueue(path = QUEUE_PATH): QueueEntry[] {
  if (!existsSync(path)) return [];
  return JSON.parse(readFileSync(path, 'utf8')) as QueueEntry[];
}

export function writeQueue(entries: QueueEntry[], path = QUEUE_PATH) {
  writeFileSync(path, JSON.stringify(entries, null, 2) + '\n');
}

/** Adds a repo to the end of the line; a repo already queued keeps its place. */
export function enqueue(
  entries: QueueEntry[], repo: string, issue: number, submitter: string, now: Date, ackCommentId?: number,
): QueueEntry[] {
  const fresh: QueueEntry = { repo, issue, submitter, since: day(now), ...(ackCommentId != null ? { ackCommentId } : {}) };
  const i = entries.findIndex(e => same(e.repo, repo));
  if (i === -1) return [...entries, fresh];
  return entries.map((e, k) => k === i ? { ...fresh, repo: e.repo, since: e.since } : e);
}

export function dequeue(entries: QueueEntry[], repo: string): QueueEntry[] {
  return entries.filter(e => !same(e.repo, repo));
}

/** 0-based place in line, or -1 when the repo isn't queued. */
export function position(entries: QueueEntry[], repo: string): number {
  return entries.findIndex(e => same(e.repo, repo));
}

export function communityPostsToday(posted: PostedEntry[], now: Date): number {
  const today = day(now);
  return posted.filter(p => p.communityPick && p.platforms.bsky?.postedAt.slice(0, 10) === today).length;
}

const owner = (repo: string) => repo.split('/')[0]!.toLowerCase();

/**
 * Oldest entries that still fit under today's cap, skipping repos already posted
 * and taking at most one per author a day: an owner or submitter who already got
 * a Bluesky post today (community or daily pick) waits until tomorrow, keeping
 * their place in line. Seven issues from one person in a day once took five of
 * six community slots across two days, three of them in the same minute.
 */
export function takeDue(
  entries: QueueEntry[], posted: PostedEntry[], now: Date, cap = DAILY_COMMUNITY_CAP,
): QueueEntry[] {
  const room = Math.max(cap - communityPostsToday(posted, now), 0);
  const alreadyPosted = (repo: string) => posted.some(p => same(p.repo, repo) && p.platforms.bsky);
  const today = day(now);
  // PostedEntry has no submitter, so today's earlier posts block by repo owner only.
  const owners = new Set(posted.filter(p => p.platforms.bsky?.postedAt.slice(0, 10) === today).map(p => owner(p.repo)));
  const submitters = new Set<string>();
  const due: QueueEntry[] = [];
  for (const e of entries) {
    if (due.length >= room) break;
    const o = owner(e.repo), s = e.submitter.toLowerCase();
    if (alreadyPosted(e.repo) || owners.has(o) || submitters.has(s)) continue;
    due.push(e);
    owners.add(o);
    submitters.add(s);
  }
  return due;
}

/**
 * Queued entries already on Bluesky: a manual post, or a daily pick chosen before the
 * submission came in. takeDue skips them, so the drain still has to close their issue.
 */
export function postedElsewhere(entries: QueueEntry[], posted: PostedEntry[]): Array<{ entry: QueueEntry; bskyUrl: string }> {
  return entries.flatMap(entry => {
    const bskyUrl = posted.find(p => same(p.repo, entry.repo))?.platforms.bsky?.url;
    return bskyUrl ? [{ entry, bskyUrl }] : [];
  });
}

interface CommentParts { author: string; name: string; cardUrl: string }

/**
 * `live` is whether the card URL answered when the comment was written. The
 * deploy can fail after the card is committed (run 45309246218), so only claim
 * "now live" when it actually is.
 */
export function queuedComment(
  { author, name, cardUrl, ahead, live = true }: CommentParts & { ahead: number; live?: boolean },
): string {
  const line = ahead === 0 ? `it's next in line`
    : `there ${ahead === 1 ? 'is' : 'are'} **${ahead}** ahead of it`;
  const status = live ? 'your card is now live on SilentStars!'
    : 'your card goes live with the next site update.';
  return `Hey @${author}! ✅\n\n**${name}** has been accepted and ${status}\n\n🃏 [View your card](${cardUrl})\n\nIts 🦋 Bluesky post is **queued**: up to ${DAILY_COMMUNITY_CAP} community picks go out per day, oldest first, and ${line}. When it posts, this comment gets the link, you get the email, and the issue closes on its own. No need to do anything else. ⭐`;
}

export function postedComment({ author, name, cardUrl, bskyUrl }: CommentParts & { bskyUrl: string }): string {
  return `Hey @${author}! ✅\n\n**${name}** has been accepted — and it's now live on SilentStars!\n\n🃏 [View your card](${cardUrl})\n🦋 [Post on Bluesky](${bskyUrl})\n\nThanks for the awesome submission! ⭐`;
}
