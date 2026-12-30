/**
 * bsky-queue-drain.ts — posts the community picks waiting in data/bsky-queue.json
 *
 * Takes the oldest entries that fit under today's cap (bsky-queue.ts), posts
 * each one as a 🙌 Community pick, records it in posted.json and drops it from
 * the queue. Then it closes the loop on the submission issue: the bot's comment
 * gets the post link, `bsky-queued` becomes `accepted`, the issue closes and
 * the submitter gets the acceptance email. An entry whose project isn't in
 * latest.json yet, whose card page wasn't built, or whose card isn't deployed,
 * stays queued for the next run.
 *
 * Runs from bsky-queue.yml (a few times a day) and from collect.yml right after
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
import {
  type LatestData, loadPosted, savePosted, recordPost, slugify, resolveGithubPublicEmail,
} from './post-shared.ts';
import { publishProject } from './post-publish.ts';
import { readQueue, writeQueue, dequeue, takeDue, postedElsewhere, type QueueEntry } from './bsky-queue.ts';
import { announcePosted, githubIssueApi } from './submission-notices.ts';
import { parseIssueBody } from './issue-body.ts';
import { acceptedHtml } from './email/templates.ts';
import { sendEmail } from './email/sender.ts';

const DRY_RUN  = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';
const BASE_URL = (process.env.BASE_URL ?? 'https://silentstars.dev').replace(/\/$/, '');
const TOKEN    = process.env.GITHUB_TOKEN ?? '';
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

const api = githubIssueApi(process.env.REPO_OWNER ?? '', process.env.REPO_NAME ?? '', TOKEN);

// The email isn't kept in the public queue file: it comes from the issue, as in
// process-submission.ts (template field first, then the public GitHub email).
async function sendAcceptanceEmail(entry: QueueEntry, name: string, bskyUrl: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from   = process.env.NOTIFY_FROM_EMAIL;
  if (!apiKey || !from) return;
  const issue = await fetch(`https://api.github.com/repos/${process.env.REPO_OWNER}/${process.env.REPO_NAME}/issues/${entry.issue}`, {
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
  });
  const templateEmail = issue.ok ? parseIssueBody(((await issue.json()) as { body?: string }).body ?? '').email : '';
  const to = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(templateEmail)
    ? templateEmail
    : await resolveGithubPublicEmail(entry.submitter, TOKEN);
  if (!to) return;
  await sendEmail({
    apiKey, from, to,
    subject: `${name} is now on SilentStars ⭐`,
    html: acceptedHtml({ projectName: name, projectSlug: slugify(entry.repo), baseUrl: BASE_URL, bskyPostUrl: bskyUrl }),
  });
  console.log(`  ✉ acceptance email sent for #${entry.issue}`);
}

/** Final comment, labels, close and email. A failed step is reported, not retried. */
async function followUp(entry: QueueEntry, name: string, bskyUrl: string) {
  const failed = await announcePosted({
    entry, name, baseUrl: BASE_URL, bskyUrl, api, email: () => sendAcceptanceEmail(entry, name, bskyUrl),
  });
  if (failed.length) console.log(`::warning::#${entry.issue} (${entry.repo}) is posted, but its follow-up needs a hand: ${failed.join(', ')}`);
}

async function main() {
  const data: LatestData = JSON.parse(readFileSync(join(process.cwd(), 'data', 'latest.json'), 'utf8'));
  let queue  = readQueue();
  let posted = loadPosted();

  for (const { entry, bskyUrl } of postedElsewhere(queue, posted)) {
    console.log(`✓ ${entry.repo} was already posted: closing issue #${entry.issue}`);
    if (DRY_RUN) continue;
    queue = dequeue(queue, entry.repo);
    writeQueue(queue);
    const name = data.projects.find(p => same(p.repo, entry.repo))?.name ?? entry.repo.split('/')[1]!;
    await followUp(entry, name, bskyUrl);
  }

  const due  = takeDue(queue, posted, new Date());
  console.log(`📬 ${queue.length} queued · ${due.length} due today${DRY_RUN ? ' (dry run)' : ''}`);

  for (const entry of due) {
    const project = data.projects.find(p => same(p.repo, entry.repo));
    if (!project) { console.log(`  … ${entry.repo}: not in latest.json yet, stays queued`); continue; }
    // latest.json lists every collected repo, card or not: without the page the pitch
    // has no README to work from and the OG image doesn't exist (issue #132).
    if (!existsSync(join(process.cwd(), 'src', 'content', 'projects', `${slugify(entry.repo)}.md`))) {
      console.log(`  … ${entry.repo}: card page not built yet, stays queued`);
      continue;
    }
    console.log(`\n▶ ${entry.repo} (issue #${entry.issue}, queued since ${entry.since})`);
    let bskyUrl: string | null;
    try {
      bskyUrl = await publishProject(project, {
        baseUrl: BASE_URL, dryRun: DRY_RUN, submitterLogin: entry.submitter, githubToken: TOKEN || undefined,
      });
    } catch (err) {
      console.warn(`  ⚠ ${entry.repo}: not posted, stays queued — ${(err as Error).message}`);
      continue;
    }
    if (!bskyUrl) continue; // dry run

    // Saved after every post: a failure further down must not lose it or repost it.
    posted = recordPost(project.repo, 'bsky', bskyUrl, posted, { communityPick: true });
    queue  = dequeue(queue, entry.repo);
    savePosted(posted);
    writeQueue(queue);
    console.log(`BSKY_POST_URL=${bskyUrl}`);

    await followUp(entry, project.name, bskyUrl);
  }
}

main().catch(err => { console.error(err); process.exit(1); });
