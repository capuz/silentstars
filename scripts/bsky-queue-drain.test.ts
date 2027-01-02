import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drainQueue, type DrainDeps } from './bsky-queue-drain.ts';
import { IssueApiError } from './submission-notices.ts';
import type { QueueEntry } from './bsky-queue.ts';
import type { PostedEntry, Project } from './post-shared.ts';

const NOW = Date.parse('2027-01-01T12:00:00Z');
const entry = (n: number, over: Partial<QueueEntry> = {}): QueueEntry =>
  ({ repo: `o${n}/tool`, issue: n, submitter: `dev${n}`, since: '2026-12-29', ackCommentId: 1000 + n, ...over });

/** Five picks already out today: nothing else gets posted, so only the cleanup runs. */
const fullDay: PostedEntry[] = [1, 2, 3, 4, 5].map(i => ({
  repo: `done${i}/x`, slug: `done${i}--x`, postedAt: '', communityPick: true as const,
  platforms: { bsky: { url: 'https://b/', postedAt: '2027-01-01T01:00:00Z' } },
}));

interface World {
  queue: QueueEntry[];
  posted?: PostedEntry[];
  states?: Record<number, string>;
  offline?: string[];
  /** Repos without a card page yet. */
  noPage?: string[];
  /** Repos whose post throws. */
  unpostable?: string[];
  otherPosts?: string[];
  /** HTTP status to answer a request with, if any. */
  fail?: (method: string, path: string, body?: Record<string, unknown>) => number | false;
  dryRun?: boolean;
  /** Milliseconds each card check takes. */
  cardCheckMs?: number;
}

/** Runs the drain against a fake GitHub, Bluesky and disk. `log` has everything it did, in order. */
async function run(w: World) {
  const log: string[] = [];
  const comments: Record<string, string> = {};
  let saved: QueueEntry[] | undefined;
  let savedPosted: PostedEntry[] | undefined;
  let clock = NOW;
  const deps: DrainDeps = {
    projects: w.queue.map(e => ({ repo: e.repo, name: `Tool ${e.issue}` }) as Project),
    queue: w.queue,
    posted: w.posted ?? fullDay,
    baseUrl: 'https://s.dev',
    dryRun: w.dryRun ?? false,
    otherPosts: w.otherPosts ?? [],
    hasPage: repo => !w.noPage?.includes(repo),
    cardLive: async repo => { clock += w.cardCheckMs ?? 0; return !w.offline?.includes(repo); },
    publish: async project => {
      log.push(`publish ${project.repo}`);
      if (w.unpostable?.includes(project.repo)) throw new Error('no image');
      return w.dryRun ? null : `https://b/${project.repo}`;
    },
    email: async e => { log.push(`email ${e.issue}`); },
    api: async (method, path, body) => {
      const status = w.fail?.(method, path, body);
      if (method !== 'GET') log.push(body?.state ? `${body.state} ${path}` : `${method} ${path}`);
      if (status) throw new IssueApiError(`${method} ${path}: ${status}`, status);
      if (body?.body) comments[path] = String(body.body);
      return method === 'GET' ? { state: w.states?.[Number(path.split('/').at(-1))] ?? 'open' } : undefined;
    },
    saveQueue: q => { saved = structuredClone(q); log.push('save queue'); },
    savePosted: p => { savedPosted = structuredClone(p); log.push('save posted'); },
    sleep: async ms => { log.push(`sleep ${ms}`); clock += ms; },
    now: () => clock,
  };
  await drainQueue(deps);
  return { log, comments, saved, savedPosted, closed: log.filter(l => l.startsWith('closed ')).map(l => Number(l.split('/').at(-1))) };
}
const marked = (q: QueueEntry[] | undefined) => q?.filter(e => e.issueClosed).map(e => e.issue);

test('closes the open issues whose card is online, and marks them in the queue', async () => {
  const r = await run({ queue: [entry(1), entry(2)] });
  assert.deepEqual(r.closed, [1, 2]);
  assert.deepEqual(marked(r.saved), [1, 2]);
  assert.match(r.comments['/issues/comments/1001']!, /@dev1, \*\*Tool 1\*\* is in!.*yours is next/s);
  assert.match(r.comments['/issues/comments/1002']!, /\*\*1\*\* ahead of yours/);
  assert.ok(r.log.includes('DELETE /issues/1/labels/needs-review'));
});

test('posts first and cleans up after: what was just posted is never closed as queued', async () => {
  const r = await run({ queue: [entry(1), entry(2), entry(3)], posted: [] });
  assert.ok(r.log.indexOf('publish o1/tool') < r.log.indexOf('PATCH /issues/comments/1002'));
  assert.deepEqual(r.closed, [1, 2, 3]);
  assert.match(r.comments['/issues/comments/1001']!, /has been accepted/);
  assert.deepEqual(r.saved!.map(e => [e.issue, e.issueClosed]), [[2, true], [3, true]]);
});

const published = (log: string[]) => log.filter(l => l.startsWith('publish'));

test('one post per run, recorded with its submitter', async () => {
  const r = await run({ queue: [entry(1), entry(2), entry(3)], posted: [] });
  assert.deepEqual(published(r.log), ['publish o1/tool']);
  assert.deepEqual(r.savedPosted!.map(p => [p.repo, p.communityPick, p.submitter]), [['o1/tool', true, 'dev1']]);
});

test('an entry that is not ready or fails does not hold the line', async () => {
  const r = await run({ queue: [entry(1), entry(2), entry(3), entry(4)], posted: [], noPage: ['o1/tool'], unpostable: ['o2/tool'] });
  assert.deepEqual(published(r.log), ['publish o2/tool', 'publish o3/tool']);
  assert.deepEqual(r.saved!.map(e => e.issue), [1, 2, 4]);
});

test('when nothing in line can be posted, the run ends', async () => {
  const r = await run({ queue: [entry(1), entry(2)], posted: [], unpostable: ['o1/tool', 'o2/tool'] });
  assert.deepEqual(published(r.log), ['publish o1/tool', 'publish o2/tool']);
  assert.equal(r.savedPosted, undefined);
});

test('the weekly thread also counts for the hour between posts', async () => {
  const r = await run({ queue: [entry(1)], posted: [], otherPosts: ['2027-01-01T11:30:00Z'] });
  assert.deepEqual(published(r.log), []);
});

test('an issue that was closed and then reopened is left alone', async () => {
  const r = await run({ queue: [entry(1, { issueClosed: true }), entry(2)] });
  assert.deepEqual(r.closed, [2]);
  assert.ok(!r.log.some(l => /\/(1|1001)(\/|$)/.test(l)), r.log.join(', '));
});

test('an issue already closed gets the mark and no comment', async () => {
  const r = await run({ queue: [entry(1)], states: { 1: 'closed' } });
  assert.deepEqual(r.log, ['save queue']);
  assert.deepEqual(marked(r.saved), [1]);
});

test('a card that is not online leaves the issue as it was', async () => {
  const r = await run({ queue: [entry(1), entry(2)], offline: ['o1/tool'] });
  assert.deepEqual(r.closed, [2]);
  assert.deepEqual(marked(r.saved), [2]);
});

test('an issue that cannot be read is skipped, and the next ones still close', async () => {
  const r = await run({ queue: [entry(1), entry(2)], fail: (m, p) => m === 'GET' && p === '/issues/1' && 502 });
  assert.deepEqual(r.closed, [2]);
  assert.deepEqual(marked(r.saved), [2]);
});

test('a failed comment or a failed close leaves no mark, so the next run tries again', async () => {
  const comment = await run({ queue: [entry(1)], fail: (_, p) => p.includes('comments') && 502 });
  assert.ok(comment.log.includes('PATCH /issues/comments/1001'));
  assert.deepEqual([comment.closed, marked(comment.saved) ?? []], [[], []]);
  const close = await run({ queue: [entry(1)], fail: (_m, _p, b) => b?.state === 'closed' && 502 });
  assert.deepEqual(close.closed, [1]); // it tried
  assert.deepEqual(marked(close.saved) ?? [], []);
});

test('the cleanup waits at least a second between writes, also across issues, and never for a read', async () => {
  const { log } = await run({ queue: [entry(1), entry(2)] });
  const steps = log.filter(l => l !== 'save queue');
  const writes = steps.filter(l => !l.startsWith('sleep'));
  assert.equal(writes.length, 8);
  assert.equal(steps.length, writes.length * 2 - 1);
  steps.forEach((s, i) => { if (i % 2) assert.ok(Number(s.replace('sleep ', '')) >= 1000, s); });
});

test('the cleanup stops when time runs out and keeps what it already did', async () => {
  const r = await run({ queue: [entry(1), entry(2), entry(3)], cardCheckMs: 4 * 60_000 });
  assert.deepEqual(r.closed, [1, 2]);
  assert.deepEqual(marked(r.saved), [1, 2]);
});

test('a dry run writes nothing', async () => {
  const r = await run({ queue: [entry(1), entry(2), entry(3), entry(4)], posted: [], dryRun: true });
  assert.deepEqual(r.log, ['publish o1/tool']);
});
