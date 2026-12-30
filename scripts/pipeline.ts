/**
 * pipeline.ts — what each run of collect.yml does.
 *
 * TASKS is every step the pipeline knows, in the order they run; MODES is which
 * ones each trigger needs. A new mode is one line in MODES. A new data task is one
 * entry in TASKS with its command; anything else also needs a job in collect.yml.
 *
 * A task whose dependency is missing fails the run and says which one: adding it
 * silently could publish a post nobody asked for.
 *
 *   node scripts/pipeline.ts plan <mode | task,task>   which jobs to run (workflow outputs)
 *   node scripts/pipeline.ts run  <mode | task,task>   run its data tasks, in order
 */
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readQueue } from './bsky-queue.ts';
import { slugify } from './post-shared.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

interface Task {
  /** Command of a data task. Tasks without one are jobs in collect.yml. */
  run?: string[];
  /** Tasks that have to be in the same run. */
  needs?: string[];
  /** A failure is only a warning: the site has a fallback for it. */
  optional?: boolean;
}

const tasks = {
  // Replaces the discovered candidates, so a collect has to follow.
  discover:    { run: ['npm', 'run', '-s', 'discover'], needs: ['collect'] },
  // Every project on the site: rewrites latest.json and drops the pages left out.
  collect:     { run: ['npm', 'run', '-s', 'collect'] },
  // Only the accepted submissions still missing their page; keeps everything else.
  submissions: { run: ['npm', 'run', '-s', 'collect', '--', '--pending'] },
  history:     { run: ['npm', 'run', '-s', 'history'], needs: ['collect'] },
  graduates:   { run: ['npm', 'run', '-s', 'graduates'], needs: ['history'], optional: true },
  notes:       { run: ['npm', 'run', '-s', 'weekly-notes'], needs: ['history'], optional: true },
  deploy:      {},
  // The daily pick, whose card image comes from the deploy.
  post:        { needs: ['deploy'] },
  // Accepted submissions waiting for their post, up to the daily cap.
  queue:       { needs: ['deploy'] },
  // Shows the link of tonight's post on its page.
  redeploy:    { needs: ['post'] },
} satisfies Record<string, Task>;

export type TaskName = keyof typeof tasks;
export const TASKS: Record<TaskName, Task> = tasks;

export const MODES: Record<string, TaskName[]> = {
  schedule: ['discover', 'collect', 'history', 'graduates', 'notes', 'deploy', 'post', 'redeploy'],
  push:     ['deploy'],
  issue:    ['submissions', 'deploy', 'queue'],
};

const ALL = Object.keys(TASKS) as TaskName[];

/** The tasks of a mode or a comma-separated list, in pipeline order. */
export function planTasks(spec: string): TaskName[] {
  const names = Object.hasOwn(MODES, spec.trim())
    ? MODES[spec.trim()]!
    : spec.split(',').map(s => s.trim()).filter(Boolean);
  if (names.length === 0) throw new Error('No tasks to run');

  const unknown = names.find(n => !Object.hasOwn(TASKS, n));
  if (unknown) {
    throw new Error(`Unknown task "${unknown}". Tasks: ${ALL.join(', ')}. Modes: ${Object.keys(MODES).join(', ')}`);
  }
  for (const name of names as TaskName[]) {
    const missing = TASKS[name].needs?.find(n => !(names as string[]).includes(n));
    if (missing) throw new Error(`"${name}" needs "${missing}": add it to the list`);
  }
  return ALL.filter(t => (names as string[]).includes(t));
}

/** Runs the data tasks. Throws on the first required one that fails, before anything is committed. */
export function runDataTasks(plan: TaskName[], exec: (task: TaskName) => boolean): void {
  for (const task of plan) {
    if (!TASKS[task].run || exec(task)) continue;
    if (!TASKS[task].optional) throw new Error(`Task "${task}" failed: nothing is committed or deployed`);
    console.log(`::warning::Task "${task}" failed, keeping its previous data`);
  }
}

/**
 * Queued submissions whose card image isn't online yet: just built, or left behind by a
 * deploy that failed. The image is what the Bluesky post needs, and only deploys that
 * already had the card in the queue publish it. No answer counts as missing.
 */
export async function cardsNotLive(
  repos: string[], check: { hasPage: (slug: string) => boolean; isLive: (slug: string) => Promise<boolean> },
): Promise<string[]> {
  const slugs = repos.map(slugify).filter(check.hasPage);
  const live = await Promise.all(slugs.map(s => check.isLive(s).catch(() => false)));
  return slugs.filter((_, i) => !live[i]);
}

/** A submissions run with nothing new skips the deploy: an earlier run already took care of it. */
export function needsDeploy(plan: TaskName[], state: { changed: boolean; notLive: string[] }): boolean {
  if (!plan.includes('deploy')) return false;
  return !plan.includes('submissions') || state.changed || state.notLive.length > 0;
}

function setOutput(key: string, value: boolean) {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
  console.log(`  ${key}=${value}`);
}

function execTask(task: TaskName): boolean {
  const [cmd, ...args] = TASKS[task].run!;
  console.log(`::group::${task}`);
  const { status } = spawnSync(cmd!, args, { cwd: ROOT, stdio: 'inherit' });
  console.log('::endgroup::');
  return status === 0;
}

async function run(plan: TaskName[]) {
  runDataTasks(plan, execTask);
  if (!plan.includes('submissions')) return;

  const git = spawnSync('git', ['status', '--porcelain', '--', 'data', 'src/content/projects'], { cwd: ROOT, encoding: 'utf8' });
  if (git.status !== 0) throw new Error(`git status failed: ${git.stderr}`);
  const baseUrl = (process.env.BASE_URL ?? 'https://silentstars.dev').replace(/\/$/, '');
  const notLive = await cardsNotLive(readQueue().map(e => e.repo), {
    hasPage: slug => existsSync(resolve(ROOT, `src/content/projects/${slug}.md`)),
    // Unique query: the CDN caches 404s (see fetchOgImage in post-shared.ts).
    isLive: async slug => (await fetch(`${baseUrl}/og/${slug}.png?cb=${Date.now()}`, {
      method: 'HEAD', signal: AbortSignal.timeout(15_000),
    })).ok,
  });
  if (notLive.length) console.log(`Cards not online yet: ${notLive.join(', ')}`);
  setOutput('deploy', needsDeploy(plan, { changed: git.stdout.trim() !== '', notLive }));
}

async function main([command, spec = '']: string[]) {
  const plan = planTasks(spec);
  console.log(`Tasks: ${plan.join(' → ')}`);
  if (command === 'run') return run(plan);
  if (command !== 'plan') throw new Error('Usage: pipeline.ts <plan|run> <mode | task,task>');
  setOutput('data', plan.some(t => TASKS[t].run));
  for (const job of ['deploy', 'post', 'queue', 'redeploy'] as const) setOutput(job, plan.includes(job));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch(err => {
    console.log(`::error::${(err as Error).message}`);
    process.exit(1);
  });
}
