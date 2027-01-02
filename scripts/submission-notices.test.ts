import { test } from 'node:test';
import assert from 'node:assert/strict';
import { announcePosted, announceQueued, githubIssueApi, isCardLive, IssueApiError, type IssueApi } from './submission-notices.ts';

const entry = { repo: 'o/tool', issue: 7, submitter: 'ana', since: '2026-12-29', ackCommentId: 99 };
const BSKY = 'https://bsky.app/profile/x/post/1';

type Call = { method: string; path: string; body?: Record<string, unknown> };
/** `fail` returns the HTTP status to answer with, if any. `calls` leaves the GETs out. */
function fakeIssue(fail: (call: Call) => number | false = () => false, state = 'open') {
  const calls: Call[] = [];
  const api: IssueApi = async (method, path, body) => {
    const call = { method, path, body };
    if (method !== 'GET') calls.push(call);
    const status = fail(call);
    if (status) throw new IssueApiError(`${method} ${path}: ${status}`, status);
    return method === 'GET' ? { state } : undefined;
  };
  return { api, calls };
}
const closes = (calls: Call[]) => calls.filter(c => c.body?.state === 'closed').length;
const posted = (repo: string) => [{ repo, slug: 'o--tool', postedAt: '', platforms: { bsky: { url: BSKY, postedAt: '' } } }];
const queuedInput = { entry, name: 'Tool', baseUrl: 'https://s.dev', ahead: 2, cardBuilt: true, cardLive: true };

test('notify writes the queued comment and labels, and closes the issue once the card is online', async () => {
  const { api, calls } = fakeIssue();
  assert.deepEqual(await announceQueued({ ...queuedInput, posted: [], api }), { closed: true, failed: [] });
  assert.equal(calls[0]!.path, '/issues/comments/99');
  assert.match(String(calls[0]!.body!.body), /already up.*\*\*2\*\* ahead/s);
  assert.deepEqual(calls.find(c => c.path === '/issues/7/labels')!.body, { labels: ['accepted', 'bsky-queued'] });
  assert.ok(calls.some(c => c.method === 'DELETE' && c.path === '/issues/7/labels/needs-review'));
  assert.deepEqual(calls.at(-1), { method: 'PATCH', path: '/issues/7', body: { state: 'closed', state_reason: 'completed' } });
});

test('notify leaves a reopened issue open', async () => {
  const { api, calls } = fakeIssue();
  const res = await announceQueued({ ...queuedInput, entry: { ...entry, issueClosed: true }, posted: [], api });
  assert.equal(res.closed, false);
  assert.equal(closes(calls), 0);
  assert.equal(calls[0]!.path, '/issues/comments/99');
});

test('a comment that could not be written keeps the issue open', async () => {
  const { api, calls } = fakeIssue(c => c.path.includes('comments') && 502);
  const res = await announceQueued({ ...queuedInput, posted: [], api });
  assert.equal(res.closed, false);
  assert.match(res.failed[0]!, /comment/);
  assert.equal(closes(calls), 0);
});

test('a deleted comment is replaced by a new one, and the issue closes', async () => {
  const { api, calls } = fakeIssue(c => c.path === '/issues/comments/99' && 404);
  assert.deepEqual(await announceQueued({ ...queuedInput, posted: [], api }), { closed: true, failed: [] });
  assert.ok(calls.some(c => c.method === 'POST' && c.path === '/issues/7/comments'));
});

test('a close that failed is not reported as closed', async () => {
  const { api } = fakeIssue(c => c.body?.state === 'closed' && 502);
  const res = await announceQueued({ ...queuedInput, posted: [], api });
  assert.equal(res.closed, false);
  assert.match(res.failed[0]!, /close/);
});

test('notify does nothing once the post is out, whoever posted it', async () => {
  const { api, calls } = fakeIssue();
  await announceQueued({ ...queuedInput, posted: posted('O/Tool'), api });
  assert.deepEqual(calls, []);
});

test('notify asks for review only when there is no card at all', async () => {
  const notLive = fakeIssue();
  await announceQueued({ ...queuedInput, posted: [], cardLive: false, api: notLive.api });
  assert.match(String(notLive.calls[0]!.body!.body), /next site update/);
  assert.equal(closes(notLive.calls), 0);
  const none = fakeIssue();
  await announceQueued({ ...queuedInput, posted: [], cardBuilt: false, cardLive: false, api: none.api });
  assert.deepEqual(none.calls.at(-1)!.body, { labels: ['needs-review'] });
  assert.equal(closes(none.calls), 0);
});

test('the drain closes the issue and sends exactly one email', async () => {
  const { api, calls } = fakeIssue();
  let emails = 0;
  assert.deepEqual(await announcePosted({ entry, name: 'Tool', baseUrl: 'https://s.dev', bskyUrl: BSKY, api, email: async () => { emails++; } }), []);
  assert.equal(emails, 1);
  assert.equal(calls[0]!.path, '/issues/comments/99');
  assert.match(String(calls[0]!.body!.body), /has been accepted/);
  assert.deepEqual(calls.at(-1), { method: 'PATCH', path: '/issues/7', body: { state: 'closed', state_reason: 'completed' } });
});

/** announcePosted on an issue in the given situation: what it wrote and how many emails it sent. */
async function announceOn(issue: ReturnType<typeof fakeIssue>, over: { issueClosed?: true } = {}) {
  let emails = 0;
  const failed = await announcePosted({
    entry: { ...entry, ...over }, name: 'Tool', baseUrl: 'https://s.dev', bskyUrl: BSKY, api: issue.api, email: async () => { emails++; },
  });
  assert.deepEqual(failed, []);
  assert.equal(emails, 1);
  assert.ok(issue.calls.some(c => c.method === 'DELETE' && c.path === '/issues/7/labels/bsky-queued'));
  const first = issue.calls[0]!;
  assert.deepEqual([first.method, first.path], ['POST', '/issues/7/comments']);
  assert.match(String(first.body!.body), /your post is out/);
  return issue.calls;
}

test('on a closed issue the link goes in a new comment: an edit notifies nobody', async () => {
  assert.equal(closes(await announceOn(fakeIssue(undefined, 'closed'), { issueClosed: true })), 0);
  assert.equal(closes(await announceOn(fakeIssue(undefined, 'closed'))), 0);
});

test('an issue someone reopened gets the link and stays open', async () => {
  assert.equal(closes(await announceOn(fakeIssue(), { issueClosed: true })), 0);
});

test('when the issue cannot be read, a new comment goes out and the rest still happens', async () => {
  const unreadable = () => fakeIssue(c => c.method === 'GET' && 502);
  assert.equal(closes(await announceOn(unreadable())), 1);
  assert.equal(closes(await announceOn(unreadable(), { issueClosed: true })), 0);
});

test('one failed step does not swallow the others: nobody retries them', async () => {
  const { api, calls } = fakeIssue(c => c.path.includes('comments') && 500);
  let emails = 0;
  const failed = await announcePosted({ entry, name: 'Tool', baseUrl: 'https://s.dev', bskyUrl: BSKY, api, email: async () => { emails++; } });
  assert.equal(emails, 1);
  assert.ok(calls.some(c => c.body?.state === 'closed'));
  assert.equal(failed.length, 1);
  assert.match(failed[0]!, /comment/);
});

test('githubIssueApi reads and writes through one place, and a GET returns the JSON', async t => {
  const seen: Array<{ url: string; init: RequestInit }> = [];
  let status = 200;
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    seen.push({ url, init });
    return new Response(status === 204 ? null : JSON.stringify({ body: 'hello' }), { status });
  });
  const api = githubIssueApi('me', 'site', 'tok');

  assert.deepEqual(await api('GET', '/issues/7'), { body: 'hello' });
  assert.equal(seen[0]!.url, 'https://api.github.com/repos/me/site/issues/7');
  assert.ok(seen[0]!.init.signal instanceof AbortSignal);
  assert.equal(new Headers(seen[0]!.init.headers).get('authorization'), 'Bearer tok');

  status = 404;
  await assert.rejects(api('GET', '/issues/7'), /GET \/issues\/7: 404/);
  await assert.doesNotReject(api('DELETE', '/issues/7/labels/gone'));
});

test('isCardLive asks the site with a time limit, and no answer counts as not online', async t => {
  const answers: Array<() => Response> = [
    () => new Response('ok'), () => new Response('', { status: 404 }), () => { throw new Error('timeout'); },
  ];
  const seen: Array<{ url: string; init?: RequestInit }> = [];
  t.mock.method(globalThis, 'fetch', async (url: string, init?: RequestInit) => { seen.push({ url, init }); return answers.shift()!(); });
  assert.deepEqual([await isCardLive('https://s.dev', 'O/Tool'), await isCardLive('https://s.dev', 'O/Tool'), await isCardLive('https://s.dev', 'O/Tool')], [true, false, false]);
  assert.match(seen[0]!.url, /^https:\/\/s\.dev\/projects\/o--tool\/\?cb=/);
  assert.ok(seen[0]!.init?.signal instanceof AbortSignal);
});
