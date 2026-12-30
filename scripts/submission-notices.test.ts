import { test } from 'node:test';
import assert from 'node:assert/strict';
import { announcePosted, announceQueued, githubIssueApi, type IssueApi } from './submission-notices.ts';

const entry = { repo: 'o/tool', issue: 7, submitter: 'ana', since: '2026-12-29', ackCommentId: 99 };
const BSKY = 'https://bsky.app/profile/x/post/1';

function fakeIssue(fail: (path: string) => boolean = () => false) {
  const calls: Array<{ method: string; path: string; body?: Record<string, unknown> }> = [];
  const api: IssueApi = async (method, path, body) => {
    calls.push({ method, path, body });
    if (fail(path)) throw new Error('boom');
  };
  return { api, calls };
}
const posted = (repo: string) => [{ repo, slug: 'o--tool', postedAt: '', platforms: { bsky: { url: BSKY, postedAt: '' } } }];
const queuedInput = { entry, name: 'Tool', baseUrl: 'https://s.dev', ahead: 2, cardBuilt: true, cardLive: true };

test('notify writes the queued comment and labels, and never closes the issue', async () => {
  const { api, calls } = fakeIssue();
  await announceQueued({ ...queuedInput, posted: [], api });
  assert.match(String(calls[0]!.body!.body), /now live.*\*\*2\*\* ahead/s);
  assert.equal(calls[0]!.path, '/issues/comments/99');
  assert.deepEqual(calls.find(c => c.path === '/issues/7/labels')!.body, { labels: ['accepted', 'bsky-queued'] });
  assert.ok(!calls.some(c => c.body?.state));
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
  const none = fakeIssue();
  await announceQueued({ ...queuedInput, posted: [], cardBuilt: false, cardLive: false, api: none.api });
  assert.deepEqual(none.calls.at(-1)!.body, { labels: ['needs-review'] });
});

test('the drain closes the issue and sends exactly one email', async () => {
  const { api, calls } = fakeIssue();
  let emails = 0;
  assert.deepEqual(await announcePosted({ entry, name: 'Tool', baseUrl: 'https://s.dev', bskyUrl: BSKY, api, email: async () => { emails++; } }), []);
  assert.equal(emails, 1);
  assert.deepEqual(calls.at(-1), { method: 'PATCH', path: '/issues/7', body: { state: 'closed', state_reason: 'completed' } });
});

test('one failed step does not swallow the others: nobody retries them', async () => {
  const { api, calls } = fakeIssue(p => p.includes('comments'));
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
  assert.equal(new Headers(seen[0]!.init.headers).get('authorization'), 'Bearer tok');

  status = 404;
  await assert.rejects(api('GET', '/issues/7'), /GET \/issues\/7: 404/);
  await assert.doesNotReject(api('DELETE', '/issues/7/labels/gone'));
});
