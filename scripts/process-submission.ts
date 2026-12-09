/**
 * process-submission.ts — validates a SilentStars project submission issue
 *
 * Reads the issue body, validates the submitted repo against GitHub API,
 * checks for duplicates, posts a comment, labels, and closes the issue.
 * Writes structured outputs to $GITHUB_OUTPUT for the workflow to act on.
 *
 * Also re-run (workflow_dispatch) by standby-recheck for submissions parked in
 * data/standby.json — see standby.ts. It is the single place that decides.
 *
 * Env vars:
 *   GITHUB_TOKEN       — required
 *   ISSUE_NUMBER       — required (GitHub issue number)
 *   ISSUE_AUTHOR_LOGIN — optional (GitHub login of submitter; read from the issue if absent)
 *   REPO_OWNER         — required (e.g. capuz)
 *   REPO_NAME          — required (e.g. silentstars)
 *   DRY_RUN            — optional, skip GitHub API writes
 */

import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slugify, resolveGithubPublicEmail } from './post-shared.ts';
import { addEntry, fetchSignal, findEntry, hasExternalSignal, readStandby, removeEntry, writeStandby } from './standby.ts';
import { parseIssueBody, looksLikeOffFormSubmission } from './issue-body.ts';
import { enqueue, readQueue, writeQueue } from './bsky-queue.ts';
import { cardDescription } from './post-pitch.ts';
import { stripReadmeNoise } from './readme-clean.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DRY_RUN = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';

const ISSUE_NUMBER     = Number(process.env.ISSUE_NUMBER ?? '0');
let   ISSUE_AUTHOR     = process.env.ISSUE_AUTHOR_LOGIN ?? '';
const REPO_OWNER       = process.env.REPO_OWNER ?? '';
const REPO_NAME_GH     = process.env.REPO_NAME ?? '';

// A repo nobody but its owner has starred has no external signal — park it in
// standby instead of auto-rejecting (SilentStars exists to surface legitimate
// 0-star projects, so 0 stars alone must never reject). Forks and the repo's
// age don't count: issue #70 got in on a mass-forker's fork a day after the
// old 7-day window closed.

// Same star ceiling as automatic discovery: past it a project has already been noticed.
const discoveryConfigPath = resolve(ROOT, 'data/discovery.config.json');
const MAX_STARS: number = existsSync(discoveryConfigPath)
  ? (JSON.parse(readFileSync(discoveryConfigPath, 'utf8')) as { starsRange?: { max?: number } }).starsRange?.max ?? 500
  : 500;

type SubmissionStatus = 'accepted' | 'already_listed' | 'already_seeded' | 'standby' | 'still_standby' | 'rejected' | 'skipped';

interface GitHubRepo {
  full_name: string;
  name: string;
  description: string | null;
  private: boolean;
  archived: boolean;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  created_at: string;
}

// ──────────────────────────────────────────────────────────────────────────────
// GITHUB_OUTPUT helpers
// ──────────────────────────────────────────────────────────────────────────────

function setOutput(key: string, value: string) {
  const singleLine = value.replace(/[\r\n]+/g, ' ').trim();
  const file = process.env.GITHUB_OUTPUT;
  if (file) appendFileSync(file, `${key}=${singleLine}\n`);
  console.log(`  [output] ${key}=${singleLine}`);
}

// ──────────────────────────────────────────────────────────────────────────────
// Body parsing
// ──────────────────────────────────────────────────────────────────────────────


function repoToSlug(repo: string): string {
  return slugify(repo);
}

// ──────────────────────────────────────────────────────────────────────────────
// Duplicate checks (reads local data files)
// ──────────────────────────────────────────────────────────────────────────────

function isInPromotedJson(repo: string): boolean {
  const p = resolve(ROOT, 'data', 'promoted.json');
  if (!existsSync(p)) return false;
  const entries = JSON.parse(readFileSync(p, 'utf8')) as Array<{ repo: string; until: string | null }>;
  const now = new Date();
  return entries.some(e =>
    e.repo.toLowerCase() === repo.toLowerCase() &&
    (!e.until || new Date(e.until) > now),
  );
}

function appendToPromotedJson(repo: string) {
  const p = resolve(ROOT, 'data', 'promoted.json');
  const entries: Array<{ repo: string; until: string | null }> = existsSync(p)
    ? JSON.parse(readFileSync(p, 'utf8'))
    : [];
  const until = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  entries.push({ repo, until });
  writeFileSync(p, JSON.stringify(entries, null, 2));
}

function isInLatestJson(repo: string): boolean {
  const p = resolve(ROOT, 'data', 'latest.json');
  if (!existsSync(p)) return false;
  const { projects } = JSON.parse(readFileSync(p, 'utf8'));
  return (projects as Array<{ repo: string }>)
    .some(proj => proj.repo.toLowerCase() === repo.toLowerCase());
}

// ──────────────────────────────────────────────────────────────────────────────
// GitHub API
// ──────────────────────────────────────────────────────────────────────────────

async function ghFetch<T>(path: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: T }> {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });
  const data = await res.json() as T;
  return { ok: res.ok, status: res.status, data };
}

async function fetchRepo(repo: string): Promise<GitHubRepo | null> {
  const { ok, status, data } = await ghFetch<GitHubRepo>(`/repos/${repo}`);
  if (status === 404) return null;
  if (!ok) throw new Error(`GitHub API /repos/${repo}: ${status}`);
  return data;
}

// Raw README text, '' when the repo has none (or the fetch fails: the check below
// then rejects only if the description is missing too).
async function fetchReadme(repo: string): Promise<string> {
  const res = await fetch(`https://api.github.com/repos/${repo}/readme`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github.raw',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });
  return res.ok ? res.text() : '';
}

async function resolveEmail(templateEmail: string): Promise<string> {
  // Only trust template input that actually looks like an email — anything
  // else (parsing artifacts, prose) would bounce off Resend with a 422.
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(templateEmail)) return templateEmail;
  return resolveGithubPublicEmail(ISSUE_AUTHOR, process.env.GITHUB_TOKEN ?? '');
}

async function subscribeToNewsletter(email: string): Promise<void> {
  const key = process.env.BUTTONDOWN_API_KEY;
  if (!key) { console.log('No BUTTONDOWN_API_KEY — skipping newsletter subscribe.'); return; }
  if (DRY_RUN) { console.log(`[DRY RUN] subscribe: ${email}`); return; }
  const res = await fetch('https://api.buttondown.email/v1/subscribers', {
    method: 'POST',
    headers: { Authorization: `Token ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, tags: ['submission'] }),
  });
  if (res.ok) console.log(`✓ Subscribed ${email} to newsletter`);
  else console.log(`⚠ Newsletter subscribe failed: ${res.status}`);
}

async function fetchIssue(owner: string, repo: string, number: number): Promise<{ title: string; body: string; author: string }> {
  const { ok, data } = await ghFetch<{ title?: string; body?: string | null; user?: { login: string } }>(
    `/repos/${owner}/${repo}/issues/${number}`,
  );
  if (!ok) throw new Error(`Could not fetch issue #${number}`);
  return { title: data.title ?? '', body: data.body ?? '', author: data.user?.login ?? '' };
}

async function commentIssue(body: string): Promise<number | null> {
  if (DRY_RUN) { console.log(`[DRY RUN] comment: ${body.slice(0, 80)}...`); return null; }
  const { data } = await ghFetch<{ id?: number }>(
    `/repos/${REPO_OWNER}/${REPO_NAME_GH}/issues/${ISSUE_NUMBER}/comments`,
    { method: 'POST', body: JSON.stringify({ body }) },
  );
  return data.id ?? null;
}

async function labelIssue(labels: string[]) {
  if (DRY_RUN) { console.log(`[DRY RUN] label: ${labels.join(', ')}`); return; }
  await ghFetch(`/repos/${REPO_OWNER}/${REPO_NAME_GH}/issues/${ISSUE_NUMBER}/labels`, {
    method: 'POST',
    body: JSON.stringify({ labels }),
  });
}

async function unlabelIssue(label: string) {
  if (DRY_RUN) { console.log(`[DRY RUN] unlabel: ${label}`); return; }
  await ghFetch(`/repos/${REPO_OWNER}/${REPO_NAME_GH}/issues/${ISSUE_NUMBER}/labels/${encodeURIComponent(label)}`, {
    method: 'DELETE',
  });
}

async function reopenIssue() {
  if (DRY_RUN) { console.log('[DRY RUN] reopen'); return; }
  await ghFetch(`/repos/${REPO_OWNER}/${REPO_NAME_GH}/issues/${ISSUE_NUMBER}`, {
    method: 'PATCH',
    body: JSON.stringify({ state: 'open' }),
  });
}

// Any final outcome (accepted, rejected, already listed) takes the repo out of
// standby; the workflow commits data/standby.json when this flags a change.
function dropFromStandby(repo: string) {
  const entries = readStandby();
  if (!findEntry(entries, repo)) return;
  setOutput('standby_changed', 'true');
  if (!DRY_RUN) writeStandby(removeEntry(entries, repo));
}

async function closeIssue(reason: 'completed' | 'not_planned') {
  if (DRY_RUN) { console.log(`[DRY RUN] close: ${reason}`); return; }
  await ghFetch(`/repos/${REPO_OWNER}/${REPO_NAME_GH}/issues/${ISSUE_NUMBER}`, {
    method: 'PATCH',
    body: JSON.stringify({ state: 'closed', state_reason: reason }),
  });
}

// ──────────────────────────────────────────────────────────────────────────────
// Outcome helpers
// ──────────────────────────────────────────────────────────────────────────────

async function handleSkipped() {
  setOutput('status', 'skipped');
  console.log('Not a submission template — skipping.');
}

// A submission written by hand (issue #36) never reaches the checks below:
// point it to the form once instead of leaving it unanswered. Nothing is
// accepted, rejected or closed, and the wording leaves room for a bug report
// the detection got wrong: those are read as usual.
async function handleNeedsForm() {
  setOutput('status', 'needs_form');
  console.log('Looks like a submission outside the form — pointing to it.');
  await commentIssue([
    `Hey @${ISSUE_AUTHOR}, thanks for opening this!`,
    '',
    'If this is a **project submission**: submissions are processed automatically from the **Submit a project** form, so please resubmit there to have it considered: '
      + `https://github.com/${REPO_OWNER}/${REPO_NAME_GH}/issues/new?template=submit-project.yml`,
    '',
    'If it\'s a bug report or a correction, ignore this message: it will be read as usual.',
  ].join('\n'));
  await labelIssue(['needs-form']);
}

async function handleRejected(repo: string, slug: string, projectName: string, reason: string) {
  setOutput('status', 'rejected');
  setOutput('repo', repo);
  setOutput('slug', slug);
  setOutput('project_name', projectName);
  setOutput('reason', reason);
  setOutput('submitter_email', '');

  await commentIssue(
    `Hey @${ISSUE_AUTHOR}! 👋\n\nThanks for the submission. Unfortunately, **${projectName}** doesn't meet the current criteria:\n\n> ${reason}\n\nFor reference, SilentStars accepts projects that:\n- Are public and not archived\n- Have **${MAX_STARS} stars or fewer** — we focus on projects that haven't been found yet\n- Have had at least one commit in the **last 90 days**\n- Say what they do, in the repo description or at the top of the README\n\nFeel free to resubmit if the situation changes!`,
  );
  if (repo) dropFromStandby(repo);
  await labelIssue(['rejected']);
  await closeIssue('not_planned');
}

async function handleAlreadySeeded(repo: string, slug: string) {
  setOutput('status', 'already_seeded');
  setOutput('repo', repo);
  setOutput('slug', slug);
  setOutput('project_name', repo.split('/')[1] ?? repo);
  setOutput('reason', '');
  setOutput('submitter_email', '');

  await commentIssue(
    `Hey @${ISSUE_AUTHOR}! 👋\n\n\`${repo}\` has already been submitted and will appear in SilentStars after the next nightly collection cycle. Hang tight! ⭐`,
  );
  await labelIssue(['already-listed']);
  await closeIssue('completed');
}

async function handleAlreadyListed(
  repo: string,
  slug: string,
  projectName: string,
  submitterEmail: string,
  baseUrl: string,
) {
  setOutput('status', 'already_listed');
  setOutput('repo', repo);
  setOutput('slug', slug);
  setOutput('project_name', projectName);
  setOutput('reason', '');
  setOutput('submitter_email', submitterEmail);

  dropFromStandby(repo);
  const cardUrl = `${baseUrl}/projects/${slug}/`;
  await commentIssue(
    `Hey @${ISSUE_AUTHOR}! 👋\n\n**${projectName}** is already on SilentStars! Check out its live card:\n\n🔗 ${cardUrl}\n\nThanks for the submission — we'll send a notification if we have your email.`,
  );
  await labelIssue(['already-listed']);
  await closeIssue('completed');
}

async function handleStandby(repo: string, slug: string, projectName: string, reason: string) {
  setOutput('status', 'standby');
  setOutput('repo', repo);
  setOutput('slug', slug);
  setOutput('project_name', projectName);
  setOutput('reason', reason);
  setOutput('submitter_email', '');
  setOutput('standby_changed', 'true');

  const entries = addEntry(readStandby(), repo, ISSUE_NUMBER, new Date());
  if (!DRY_RUN) writeStandby(entries);
  const until = findEntry(entries, repo)!.until;

  await commentIssue(
    `Hey @${ISSUE_AUTHOR}! 👋\n\n**${projectName}** passes the automated criteria, but ${reason}.\n\nSo it's going on **standby** instead of live right away: we check it every day, and as soon as someone other than you stars the repo, this issue reopens on its own, the card goes live and it gets its 🦋 Bluesky post. The standby lasts until **${until}** — after that it's dropped from the queue and you're welcome to resubmit.\n\nClosing this for now — no need to do anything else. ⭐`,
  );
  await labelIssue(['standby']);
  await closeIssue('not_planned');
}

async function handleAccepted(
  repo: string,
  slug: string,
  projectName: string,
  submitterEmail: string,
) {
  setOutput('status', 'accepted');
  setOutput('repo', repo);
  setOutput('slug', slug);
  setOutput('project_name', projectName);
  setOutput('reason', '');
  setOutput('submitter_email', submitterEmail);

  // Write to promoted.json with 30-day expiry (workflow will git commit this)
  if (!DRY_RUN) appendToPromotedJson(repo);
  dropFromStandby(repo);

  // Initial acknowledgement. The notify job EDITS this same comment in place
  // once the pipeline finishes, swapping the "building right now" line for the
  // card + Bluesky post links — so the id must be handed downstream.
  const ackCommentId = await commentIssue(
    `Hey @${ISSUE_AUTHOR}! ✅\n\n**${projectName}** looks great and has been accepted!\n\nWe're building your card and preparing the 🦋 Bluesky post right now — this usually takes a few minutes. We'll update this comment with the links when everything is live. Thanks for the awesome submission! ⭐`,
  );
  if (ackCommentId != null) setOutput('ack_comment_id', String(ackCommentId));
  // The Bluesky post goes through the queue (bsky-queue.ts): out within minutes
  // on a quiet day, held for a later day once the daily cap is reached.
  if (!DRY_RUN) writeQueue(enqueue(readQueue(), repo, ISSUE_NUMBER, ISSUE_AUTHOR, new Date(), ackCommentId ?? undefined));
  await labelIssue(['submission']);
  // Issue stays OPEN — the notify job closes it after the pipeline finishes
}

// ──────────────────────────────────────────────────────────────────────────────
// Main
// ──────────────────────────────────────────────────────────────────────────────

async function main() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is required');
  if (!ISSUE_NUMBER) throw new Error('ISSUE_NUMBER is required');
  if (!REPO_OWNER || !REPO_NAME_GH) throw new Error('REPO_OWNER and REPO_NAME are required');

  const baseUrl = (process.env.BASE_URL ?? 'https://silentstars.dev').replace(/\/$/, '');

  // Fetch issue body from API (more reliable than env var for multiline content)
  const issue = await fetchIssue(REPO_OWNER, REPO_NAME_GH, ISSUE_NUMBER);
  const issueBody = issue.body;
  // A workflow_dispatch re-run (standby recheck) has no event issue to read it from.
  if (!ISSUE_AUTHOR) ISSUE_AUTHOR = issue.author;
  setOutput('issue_number', String(ISSUE_NUMBER));
  setOutput('issue_author', ISSUE_AUTHOR);

  // Guard: only process submission template issues
  if (!issueBody.includes('### GitHub repo (owner/repo)')) {
    // The maintainer's own notes may link repos; only outside issues get the pointer.
    if (ISSUE_AUTHOR.toLowerCase() !== REPO_OWNER.toLowerCase() && looksLikeOffFormSubmission(issue.title, issueBody)) {
      return handleNeedsForm();
    }
    return handleSkipped();
  }

  const { repo: rawRepo, email: templateEmail, subscribe } = parseIssueBody(issueBody);

  // Normalize: accept full GitHub URLs (https://github.com/owner/repo) or bare owner/repo
  const normalizeRepo = (raw: string): string | null => {
    const trimmed = raw.trim().replace(/\/$/, '');
    // Full URL: https://github.com/owner/repo or github.com/owner/repo
    const urlMatch = trimmed.match(/(?:https?:\/\/)?github\.com\/([^/\s]+\/[^/\s]+)/i);
    if (urlMatch) return urlMatch[1];
    // Bare owner/repo
    if (/^[\w.-]+\/[\w.-]+$/.test(trimmed)) return trimmed;
    return null;
  };

  const repo = normalizeRepo(rawRepo ?? '');
  if (!repo) {
    return handleRejected(
      rawRepo || '(empty)',
      '',
      rawRepo || '(empty)',
      'Invalid repo format. Expected `owner/repo` or a full GitHub URL (e.g. `https://github.com/torvalds/linux`).',
    );
  }
  const slug = repoToSlug(repo);

  // Duplicate checks (cheap, no API call)
  if (isInLatestJson(repo)) {
    const email = await resolveEmail(templateEmail);
    if (subscribe && email) await subscribeToNewsletter(email);
    return handleAlreadyListed(repo, slug, repo.split('/')[1] ?? repo, email, baseUrl);
  }

  if (isInPromotedJson(repo)) {
    return handleAlreadySeeded(repo, slug);
  }

  // Validate via GitHub API
  const ghRepo = await fetchRepo(repo);

  if (!ghRepo) {
    return handleRejected(repo, slug, repo.split('/')[1] ?? repo,
      `Repository \`${repo}\` not found on GitHub. Please check the name and make sure it's public.`,
    );
  }

  if (ghRepo.private) {
    return handleRejected(repo, slug, ghRepo.name,
      'The repository is private. SilentStars only tracks public repositories.',
    );
  }

  if (ghRepo.archived) {
    return handleRejected(repo, slug, ghRepo.name,
      'The repository is archived. SilentStars tracks actively maintained projects.',
    );
  }

  if (ghRepo.stargazers_count > MAX_STARS) {
    return handleRejected(repo, slug, ghRepo.name,
      `The repository has ${ghRepo.stargazers_count.toLocaleString()} stars. SilentStars focuses on projects with ${MAX_STARS} stars or fewer.`,
    );
  }

  const daysSinceLastPush = (Date.now() - new Date(ghRepo.pushed_at).getTime()) / 86_400_000;
  if (daysSinceLastPush > 90) {
    return handleRejected(repo, slug, ghRepo.name,
      `The last commit was ${Math.round(daysSinceLastPush)} days ago. SilentStars requires at least one commit in the last 90 days.`,
    );
  }

  // collect.ts only builds a card when it can say what the project does: the GitHub
  // description or, for a submission, the README's first prose line. Accepting a repo
  // with neither left issue #132 "accepted" with no card.
  if (!ghRepo.description?.trim() || ghRepo.description.trim().toLowerCase() === ghRepo.name.toLowerCase()) {
    const readme = stripReadmeNoise(await fetchReadme(repo));
    if (!cardDescription({ description: ghRepo.description ?? '', name: ghRepo.name, readme, promoted: true })) {
      return handleRejected(repo, slug, ghRepo.name,
        "The repository has no description and its README doesn't open with a sentence saying what it does. Add a short description to the repo (the About field on GitHub) and resubmit.",
      );
    }
  }

  // It only goes live once someone other than the owner has starred it, new
  // submission or already parked alike — getting older alone is not signal.
  const parked = findEntry(readStandby(), repo);
  if (!hasExternalSignal(repo, await fetchSignal(repo, token))) {
    if (parked) {
      setOutput('status', 'still_standby');
      setOutput('repo', repo);
      console.log(`${repo} still has no external signal — staying on standby.`);
      return;
    }
    return handleStandby(repo, slug, ghRepo.name,
      'nobody other than you has starred it yet, and a star from someone else is the signal we wait for',
    );
  }
  if (parked) {
    await reopenIssue();
    await unlabelIssue('standby');
  }

  // All checks passed
  const email = await resolveEmail(templateEmail);
  if (subscribe && email) await subscribeToNewsletter(email);
  return handleAccepted(repo, slug, ghRepo.name, email);
}

main().catch(err => { console.error(err); process.exit(1); });
