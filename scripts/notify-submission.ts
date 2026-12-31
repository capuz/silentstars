/**
 * notify-submission.ts — process-submission.yml's notify job: tells the submitter their
 * card is up and the Bluesky post is queued. Looks at what actually shipped (the page file,
 * the live URL, posted.json), since the pipeline may have failed halfway.
 *
 * Env: SUBMISSION_REPO, PROJ_NAME, ISSUE_NUMBER, ISSUE_AUTHOR, ACK_COMMENT_ID (optional),
 *      GITHUB_TOKEN, REPO_OWNER, REPO_NAME, BASE_URL (optional)
 */
import { existsSync } from 'node:fs';
import { readQueue, position } from './bsky-queue.ts';
import { loadPosted, slugify } from './post-shared.ts';
import { announceQueued, githubIssueApi } from './submission-notices.ts';

const env = (name: string) => process.env[name] ?? '';
const repo = env('SUBMISSION_REPO');
const baseUrl = (process.env.BASE_URL ?? 'https://silentstars.dev').replace(/\/$/, '');
const slug = slugify(repo);

const failed = await announceQueued({
  entry: {
    repo, issue: Number(env('ISSUE_NUMBER')), submitter: env('ISSUE_AUTHOR'),
    ...(env('ACK_COMMENT_ID') ? { ackCommentId: Number(env('ACK_COMMENT_ID')) } : {}),
  },
  name: env('PROJ_NAME') || repo,
  baseUrl,
  posted: loadPosted(),
  ahead: Math.max(position(readQueue(), repo), 0),
  cardBuilt: existsSync(`src/content/projects/${slug}.md`),
  cardLive: await fetch(`${baseUrl}/projects/${slug}/?cb=${Date.now()}`).then(r => r.ok, () => false),
  api: githubIssueApi(env('REPO_OWNER'), env('REPO_NAME'), env('GITHUB_TOKEN')),
});
if (failed.length) {
  console.log(`::error::notify: ${failed.join(', ')}`);
  process.exit(1);
}
