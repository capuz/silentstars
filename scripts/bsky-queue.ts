/**
 * bsky-queue.ts — accepted submissions waiting for their Bluesky post
 *
 * An accepted submission goes live on the site right away and its issue closes
 * then, but its Bluesky post goes through data/bsky-queue.json: at most
 * DAILY_COMMUNITY_CAP community picks go out per UTC day, oldest first, one per
 * run and at least an hour apart. On a quiet day the post goes out within minutes
 * (or once that hour is over). On a busy day the rest wait for their slots, and
 * bsky-queue.yml drains the queue every half hour: it posts, leaves the link in
 * the issue, emails the submitter and closes any issue left open with its card
 * online. Same idea as
 * standby.ts: a queue in the repo, drained by a scheduled workflow, with
 * nothing left for a human to do.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { PostedEntry } from './post-shared.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const QUEUE_PATH = resolve(ROOT, 'data', 'bsky-queue.json');
/**
 * Hours (UTC) from which each community post of the day may go out when the line is
 * long. They stay out of 12-21 UTC, where our posts got less interaction (docs/adr).
 */
export const COMMUNITY_SLOTS_UTC = [0, 3, 6, 9, 21];
export const DAILY_COMMUNITY_CAP = COMMUNITY_SLOTS_UTC.length;
const MIN_GAP_MS = 60 * 60_000;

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
/** Everyone a project counts as: its repo owner and whoever submitted it. */
const authors = (e: { repo: string; submitter?: string }) =>
  e.submitter ? [owner(e.repo), e.submitter.toLowerCase()] : [owner(e.repo)];

/**
 * The entry to post now, if any: the oldest one whose author has no post today
 * (community or daily pick). The others keep their place in line.
 *
 * Never within MIN_GAP_MS of the last post of any kind. If everyone who can post
 * today fits in what is left of the cap, it goes out now. Otherwise posts wait for
 * their slots: one goes out only while today has fewer community posts than slots
 * already started, so a late run catches up by itself, one post at a time.
 */
export function takeDue(
  entries: QueueEntry[], posted: PostedEntry[], now: Date,
  { skip, otherPosts = [] }: {
    /** Entries this run already tried and could not post. */
    skip?: ReadonlySet<QueueEntry>;
    /** When posts missing from posted.json went out: the weekly threads. */
    otherPosts?: string[];
  } = {},
): QueueEntry | undefined {
  const onBsky = posted.filter(p => p.platforms.bsky);
  const times = [...onBsky.map(p => p.platforms.bsky!.postedAt), ...otherPosts].map(t => Date.parse(t));
  if (times.some(t => now.getTime() - t < MIN_GAP_MS)) return undefined;

  const today = day(now);
  const busy = new Set(onBsky.filter(p => p.platforms.bsky!.postedAt.slice(0, 10) === today).flatMap(authors));
  const canPost: QueueEntry[] = [];
  for (const e of entries) {
    if (skip?.has(e) || onBsky.some(p => same(p.repo, e.repo)) || authors(e).some(a => busy.has(a))) continue;
    canPost.push(e);
    for (const a of authors(e)) busy.add(a);
  }

  const done = communityPostsToday(posted, now);
  const room = DAILY_COMMUNITY_CAP - done;
  if (room <= 0) return undefined;
  const started = COMMUNITY_SLOTS_UTC.filter(h => h <= now.getUTCHours()).length;
  return canPost.length <= room || done < started ? canPost[0] : undefined;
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
