/**
 * bsky-queue.ts — accepted submissions waiting for their Bluesky post
 *
 * An accepted submission goes live on the site right away and its issue closes
 * then, but its Bluesky post goes through data/bsky-queue.json: at most
 * DAILY_COMMUNITY_CAP community picks go out per UTC day, oldest first. On a
 * quiet day the queue is empty and the post goes out within minutes. On a busy
 * day (or when a deploy times out) the rest wait, and bsky-queue.yml drains the
 * queue a few times a day: it posts, leaves the link in the issue, emails the
 * submitter and closes any issue left open with its card online. Same idea as
 * standby.ts: a queue in the repo, drained by a scheduled workflow, with
 * nothing left for a human to do.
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
  /** The issue was closed once its card was online. If it's open again, someone reopened it: leave it. */
  issueClosed?: true;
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
 * deploy can fail after the card is committed (run 45309246218), so only say
 * the card is up, and the issue closing, when it actually is.
 */
export function queuedComment(
  { author, name, cardUrl, ahead, live }: CommentParts & { ahead: number; live: boolean },
): string {
  const line = ahead === 0 ? 'and yours is next'
    : ahead === 1 ? "and there's **1** ahead of yours"
    : `and there are **${ahead}** ahead of yours`;
  const post = `your Bluesky post. We only share a few projects a day so each one gets some attention, ${line}. I'll drop the link here when it's out.`;
  const thanks = "Thanks for sharing what you're building ⭐";
  return `Hey @${author}, **${name}** is in! 🎉\n\n` + (live
    ? `Your card is already up: [take a look](${cardUrl})\n\nNext up is ${post}\n\nI'm closing this issue since there's nothing left for you to do. ${thanks}`
    : `Your card goes up with the next site update, and it'll be [right here](${cardUrl}). I'll close this issue once it's live.\n\nAfter that comes ${post}\n\nNothing left for you to do. ${thanks}`);
}

/** A comment of its own, for an issue that closed before the post went out. */
export function postOutComment({ author, name, bskyUrl }: { author: string; name: string; bskyUrl: string }): string {
  return `Hey @${author}, your post is out! 🦋\n\n[See it on Bluesky](${bskyUrl}). If you're on there, a reply or repost helps more people find **${name}**.\n\nGood luck with it ⭐`;
}

/** Replaces the first comment when the post goes out with the issue still open. */
export function postedComment({ author, name, cardUrl, bskyUrl }: CommentParts & { bskyUrl: string }): string {
  return `Hey @${author}! ✅\n\n**${name}** has been accepted — and it's now live on SilentStars!\n\n🃏 [View your card](${cardUrl})\n🦋 [Post on Bluesky](${bskyUrl})\n\nThanks for the awesome submission! ⭐`;
}
