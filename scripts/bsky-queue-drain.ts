/**
 * bsky-queue-drain.ts — posts the community picks waiting in data/bsky-queue.json
 *
 * Takes the entry that is due, if any (takeDue in bsky-queue.ts), posts it as a
 * 🙌 Community pick, records it in posted.json and drops it from the queue. One
 * post per run: if that entry isn't ready or fails, the next one gets its turn. Then it tells the submitter (announcePosted): the link in the issue,
 * `bsky-queued` becomes `accepted`, and the acceptance email. An entry whose
 * project isn't in latest.json yet, whose card page wasn't built, or whose card
 * isn't deployed, stays queued for the next run.
 *
 * After posting, it closes the issues of the entries still waiting whose card is
 * online (announceQueued), looked up by number, whatever their labels. issueClosed in
 * the entry records it, so an issue someone reopens stays open.
 *
 * Runs from bsky-queue.yml (every half hour) and from collect.yml right after
 * a submission is deployed. It is the only one that says a post is out
 * (submission-notices.ts), so overlapping runs can't notify twice.
 *
 * Env vars:
 *   GITHUB_TOKEN, REPO_OWNER, REPO_NAME  — required to update issues
 *   BSKY_IDENTIFIER, BSKY_APP_PASSWORD   — required unless DRY_RUN
 *   RESEND_API_KEY, NOTIFY_FROM_EMAIL    — optional, acceptance email
 *   BASE_URL                             — optional (default https://silentstars.dev)
 *   DRY_RUN                              — optional, preview only: no post, no writes
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  type LatestData, type PostedEntry, type Project,
  loadPosted, savePosted, recordPost, slugify, resolveGithubPublicEmail,
} from './post-shared.ts';
import { publishProject } from './post-publish.ts';
import { readQueue, writeQueue, dequeue, position, takeDue, postedElsewhere, type QueueEntry } from './bsky-queue.ts';
import { announcePosted, announceQueued, githubIssueApi, isCardLive, type IssueApi } from './submission-notices.ts';
import { parseIssueBody } from './issue-body.ts';
import { acceptedHtml } from './email/templates.ts';
import { sendEmail } from './email/sender.ts';

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

export interface DrainDeps {
  projects: Project[];
  queue: QueueEntry[];
  posted: PostedEntry[];
  /** When the weekly threads went out: they are not in posted.json. */
  otherPosts: string[];
  baseUrl: string;
  dryRun: boolean;
  hasPage: (repo: string) => boolean;
  cardLive: (repo: string) => Promise<boolean>;
  /** Resolves to the post URL, or null in a dry run. */
  publish: (project: Project, entry: QueueEntry) => Promise<string | null>;
  email: (entry: QueueEntry, name: string, bskyUrl: string) => Promise<unknown>;
  api: IssueApi;
  saveQueue: (queue: QueueEntry[]) => void;
  savePosted: (posted: PostedEntry[]) => void;
  sleep: (ms: number) => Promise<unknown>;
  now: () => number;
}

/** GitHub asks for at least a second between writes: the first run has 29 issues to close. */
const WRITE_PAUSE_MS = 1_000;
/** The workflow step gets 10 minutes: stop starting issues before that, the rest wait for the next run. */
const CLEANUP_DEADLINE_MS = 7 * 60_000;

function pausedWrites(api: IssueApi, sleep: DrainDeps['sleep']): IssueApi {
  let wrote = false;
  return async (method, path, body) => {
    if (method !== 'GET') {
      if (wrote) await sleep(WRITE_PAUSE_MS);
      wrote = true;
    }
    return api(method, path, body);
  };
}

/** Posts the entry that is due, then closes the issues of whatever is still waiting with its card online. */
export async function drainQueue(d: DrainDeps): Promise<void> {
  const deadline = d.now() + CLEANUP_DEADLINE_MS;
  let { queue, posted } = d;
  const project = (repo: string) => d.projects.find(p => same(p.repo, repo));
  const nameOf = (repo: string) => project(repo)?.name ?? repo.split('/')[1]!;
  const saveQueue = (next: QueueEntry[]) => { queue = next; d.saveQueue(queue); };

  /** A failed step is reported, not retried. */
  const followUp = async (entry: QueueEntry, bskyUrl: string) => {
    const name = nameOf(entry.repo);
    const failed = await announcePosted({
      entry, name, baseUrl: d.baseUrl, bskyUrl, api: d.api, email: () => d.email(entry, name, bskyUrl),
    });
    if (failed.length) console.log(`::warning::#${entry.issue} (${entry.repo}) is posted, but its follow-up needs a hand: ${failed.join(', ')}`);
  };

  // Only a dry run leaves these in the queue: a real one would have finished with them.
  const handled = new Set<QueueEntry>();

  for (const { entry, bskyUrl } of postedElsewhere(queue, posted)) {
    console.log(`✓ ${entry.repo} was already posted: finishing issue #${entry.issue}`);
    handled.add(entry);
    if (d.dryRun) continue;
    saveQueue(dequeue(queue, entry.repo));
    await followUp(entry, bskyUrl);
  }

  console.log(`📬 ${queue.length} queued${d.dryRun ? ' (dry run)' : ''}`);

  // One post per run. An entry that isn't ready or fails stays queued and the next one gets its turn.
  const skip = new Set<QueueEntry>();
  for (;;) {
    const entry = takeDue(queue, posted, new Date(d.now()), { skip, otherPosts: d.otherPosts });
    if (!entry) { console.log('Nothing to post now'); break; }
    skip.add(entry);
    const p = project(entry.repo);
    if (!p) { console.log(`  … ${entry.repo}: not in latest.json yet, stays queued`); continue; }
    // latest.json lists every collected repo, card or not: without the page the pitch
    // has no README to work from and the OG image doesn't exist (issue #132).
    if (!d.hasPage(entry.repo)) {
      console.log(`  … ${entry.repo}: card page not built yet, stays queued`);
      continue;
    }
    console.log(`\n▶ ${entry.repo} (issue #${entry.issue}, queued since ${entry.since})`);
    let bskyUrl: string | null;
    try {
      bskyUrl = await d.publish(p, entry);
    } catch (err) {
      console.warn(`  ⚠ ${entry.repo}: not posted, stays queued — ${(err as Error).message}`);
      continue;
    }
    handled.add(entry);
    if (!bskyUrl) break; // dry run

    // Saved right away: a failure further down must not lose it or repost it.
    posted = recordPost(p.repo, 'bsky', bskyUrl, posted, { communityPick: true, submitter: entry.submitter });
    d.savePosted(posted);
    saveQueue(dequeue(queue, entry.repo));
    console.log(`BSKY_POST_URL=${bskyUrl}`);

    await followUp(entry, bskyUrl);
    break;
  }

  const api = pausedWrites(d.api, d.sleep);
  const waiting = queue.filter(e => !e.issueClosed && !handled.has(e));
  for (const [i, entry] of waiting.entries()) {
    if (d.now() >= deadline) {
      console.log(`::warning::out of time, ${waiting.length - i} issues left for the next run`);
      break;
    }
    const mark = () => saveQueue(queue.map(e => e === entry ? { ...e, issueClosed: true as const } : e));
    try {
      const { state } = await api('GET', `/issues/${entry.issue}`) as { state: string };
      if (state === 'closed') {
        if (!d.dryRun) mark();
        continue;
      }
      if (!await d.cardLive(entry.repo)) { console.log(`  … #${entry.issue} ${entry.repo}: card not online, stays open`); continue; }
      if (d.dryRun) { console.log(`[DRY RUN] would close #${entry.issue} (${entry.repo})`); continue; }
      const { closed, failed } = await announceQueued({
        entry, name: nameOf(entry.repo), baseUrl: d.baseUrl, posted, ahead: position(queue, entry.repo),
        cardBuilt: true, cardLive: true, api,
      });
      if (closed) {
        mark();
        console.log(`✓ closed #${entry.issue} (${entry.repo}), its post stays queued`);
      }
      if (failed.length) console.log(`::warning::#${entry.issue} (${entry.repo}): ${failed.join(', ')}`);
    } catch (err) {
      console.log(`::warning::#${entry.issue} (${entry.repo}) skipped: ${(err as Error).message}`);
    }
  }
}

async function main() {
  const dryRun  = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';
  const baseUrl = (process.env.BASE_URL ?? 'https://silentstars.dev').replace(/\/$/, '');
  const token   = process.env.GITHUB_TOKEN ?? '';
  const api     = githubIssueApi(process.env.REPO_OWNER ?? '', process.env.REPO_NAME ?? '', token);

  // The email isn't kept in the public queue file: it comes from the issue, as in
  // process-submission.ts (template field first, then the public GitHub email).
  const email = async (entry: QueueEntry, name: string, bskyUrl: string) => {
    const apiKey = process.env.RESEND_API_KEY;
    const from   = process.env.NOTIFY_FROM_EMAIL;
    if (!apiKey || !from) return;
    const issue = await api('GET', `/issues/${entry.issue}`).catch(err => {
      console.warn(`  ⚠ #${entry.issue}: ${(err as Error).message}, trying the public GitHub email`);
      return {};
    }) as { body?: string | null };
    const templateEmail = parseIssueBody(issue.body ?? '').email;
    const to = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(templateEmail)
      ? templateEmail
      : await resolveGithubPublicEmail(entry.submitter, token);
    if (!to) return;
    await sendEmail({
      apiKey, from, to,
      subject: `${name} is now on SilentStars ⭐`,
      html: acceptedHtml({ projectName: name, projectSlug: slugify(entry.repo), baseUrl, bskyPostUrl: bskyUrl }),
    });
    console.log(`  ✉ acceptance email sent for #${entry.issue}`);
  };

  const data: LatestData = JSON.parse(readFileSync(join(process.cwd(), 'data', 'latest.json'), 'utf8'));
  const weeklyPath = join(process.cwd(), 'data', 'posted-weekly.json');
  const weekly: Record<string, { postedAt: string }> = existsSync(weeklyPath) ? JSON.parse(readFileSync(weeklyPath, 'utf8')) : {};
  await drainQueue({
    otherPosts: Object.values(weekly).map(w => w.postedAt),
    projects: data.projects, queue: readQueue(), posted: loadPosted(), baseUrl, dryRun, api, email,
    hasPage: repo => existsSync(join(process.cwd(), 'src', 'content', 'projects', `${slugify(repo)}.md`)),
    cardLive: repo => isCardLive(baseUrl, repo),
    publish: (project, entry) => publishProject(project, {
      baseUrl, dryRun, submitterLogin: entry.submitter, githubToken: token || undefined,
    }),
    saveQueue: q => writeQueue(q),
    savePosted: p => savePosted(p),
    sleep: ms => new Promise(r => setTimeout(r, ms)),
    now: Date.now,
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(err => { console.error(err); process.exit(1); });
}
