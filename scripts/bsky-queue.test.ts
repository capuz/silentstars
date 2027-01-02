import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  enqueue, dequeue, position, communityPostsToday, takeDue, queuedComment, postedComment, postOutComment,
  readQueue, writeQueue, DAILY_COMMUNITY_CAP, type QueueEntry, postedElsewhere } from './bsky-queue.ts';
import type { PostedEntry } from './post-shared.ts';

const NOW = new Date('2026-11-12T15:00:00Z');

const entry = (repo: string, issue: number, since = '2026-11-12', submitter = repo.split('/')[0]): QueueEntry =>
  ({ repo, issue, submitter, since });

function posted(repo: string, at: string, communityPick?: true): PostedEntry {
  return {
    repo, slug: repo.toLowerCase().replace('/', '--'), postedAt: at,
    platforms: { bsky: { url: `https://bsky.app/x/${repo}`, postedAt: at } },
    ...(communityPick ? { communityPick } : {}),
  };
}

test('enqueue appends in arrival order and records the date', () => {
  const q = enqueue(enqueue([], 'a/one', 1, 'alice', NOW), 'b/two', 2, 'bob', NOW, 77);
  assert.deepEqual(q, [
    { repo: 'a/one', issue: 1, submitter: 'alice', since: '2026-11-12' },
    { repo: 'b/two', issue: 2, submitter: 'bob', since: '2026-11-12', ackCommentId: 77 },
  ]);
});

test('enqueue is idempotent per repo (case-insensitive) and keeps the original place in line', () => {
  const q = enqueue(enqueue(enqueue([], 'a/one', 1, 'alice', NOW), 'b/two', 2, 'bob', NOW), 'A/ONE', 9, 'alice', NOW, 5);
  assert.deepEqual(q.map(e => [e.repo, e.issue]), [['a/one', 9], ['b/two', 2]]);
  assert.equal(q[0].ackCommentId, 5);
});

test('dequeue and position match case-insensitively', () => {
  const q = [entry('a/one', 1), entry('b/two', 2), entry('c/three', 3)];
  assert.equal(position(q, 'C/Three'), 2);
  assert.equal(position(q, 'x/missing'), -1);
  assert.deepEqual(dequeue(q, 'B/TWO').map(e => e.repo), ['a/one', 'c/three']);
});

test('communityPostsToday counts only community picks posted on the current UTC day', () => {
  const list = [
    posted('a/one', '2026-11-12T03:40:00Z'),                 // daily pick: doesn't count
    posted('b/two', '2026-11-12T09:17:00Z', true),
    posted('c/three', '2026-11-11T23:59:00Z', true),         // yesterday
    posted('d/four', '2026-11-12T00:00:00Z', true),
  ];
  assert.equal(communityPostsToday(list, NOW), 2);
});

test('takeDue returns the oldest entries that fit under the daily cap', () => {
  assert.equal(DAILY_COMMUNITY_CAP, 3);
  const q = [entry('a/1', 1), entry('b/2', 2), entry('c/3', 3), entry('d/4', 4), entry('e/5', 5)];
  assert.deepEqual(takeDue(q, [], NOW).map(e => e.repo), ['a/1', 'b/2', 'c/3']);
  const twoToday = [posted('x/1', '2026-11-12T01:00:00Z', true), posted('x/2', '2026-11-12T02:00:00Z', true)];
  assert.deepEqual(takeDue(q, twoToday, NOW).map(e => e.repo), ['a/1']);
  const full = [...twoToday, posted('x/3', '2026-11-12T03:00:00Z', true)];
  assert.deepEqual(takeDue(q, full, NOW), []);
});

test('takeDue: a new UTC day resets the count', () => {
  const q = [entry('a/1', 1)];
  const yesterday = [1, 2, 3].map(i => posted(`x/${i}`, `2026-11-11T2${i}:00:00Z`, true));
  assert.deepEqual(takeDue(q, yesterday, NOW).map(e => e.repo), ['a/1']);
});

test('takeDue skips a repo that already has a Bluesky post', () => {
  const q = [entry('a/1', 1), entry('a/2', 2)];
  assert.deepEqual(takeDue(q, [posted('A/1', '2026-11-01T00:00:00Z')], NOW).map(e => e.repo), ['a/2']);
});

const AHEAD: Array<[number, string]> = [
  [0, 'and yours is next'],
  [1, "and there's **1** ahead of yours"],
  [2, 'and there are **2** ahead of yours'],
];

test('queuedComment with the card online says the issue closes now', () => {
  for (const [ahead, line] of AHEAD) {
    assert.equal(queuedComment({ author: 'alice', name: 'Proj', cardUrl: 'https://c/', ahead, live: true }), `Hey @alice, **Proj** is in! 🎉

Your card is already up: [take a look](https://c/)

Next up is your Bluesky post. We only share a few projects a day so each one gets some attention, ${line}. I'll drop the link here when it's out.

I'm closing this issue since there's nothing left for you to do. Thanks for sharing what you're building ⭐`);
  }
});

test('queuedComment without the card online promises to close the issue later', () => {
  for (const [ahead, line] of AHEAD) {
    assert.equal(queuedComment({ author: 'alice', name: 'Proj', cardUrl: 'https://c/', ahead, live: false }), `Hey @alice, **Proj** is in! 🎉

Your card goes up with the next site update, and it'll be [right here](https://c/). I'll close this issue once it's live.

After that comes your Bluesky post. We only share a few projects a day so each one gets some attention, ${line}. I'll drop the link here when it's out.

Nothing left for you to do. Thanks for sharing what you're building ⭐`);
  }
});

test('postOutComment is the new comment with the link', () => {
  assert.equal(postOutComment({ author: 'alice', name: 'Proj', bskyUrl: 'https://b/' }), `Hey @alice, your post is out! 🦋

[See it on Bluesky](https://b/). If you're on there, a reply or repost helps more people find **Proj**.

Good luck with it ⭐`);
});

test('enqueue drops the issueClosed mark: a resubmission has its own issue to close', () => {
  const q: QueueEntry[] = [{ ...entry('a/one', 1), issueClosed: true }];
  assert.equal(enqueue(q, 'a/one', 9, 'alice', NOW)[0]!.issueClosed, undefined);
});

test('postedComment links the card and the Bluesky post', () => {
  const body = postedComment({ author: 'alice', name: 'Proj', cardUrl: 'https://c/', bskyUrl: 'https://b/' });
  assert.match(body, /\[View your card\]\(https:\/\/c\/\)/);
  assert.match(body, /\[Post on Bluesky\]\(https:\/\/b\/\)/);
});

test('readQueue/writeQueue round-trip; a missing file is an empty queue', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bsky-queue-'));
  try {
    const path = join(dir, 'bsky-queue.json');
    assert.deepEqual(readQueue(path), []);
    writeQueue([entry('a/1', 1)], path);
    assert.deepEqual(readQueue(path), [entry('a/1', 1)]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('recordPost marks community picks so the daily cap can count them', async () => {
  const { recordPost } = await import('./post-shared.ts');
  const out = recordPost('a/one', 'bsky', 'https://b/1', [], { communityPick: true });
  assert.equal(out[0].communityPick, true);
  assert.equal(recordPost('a/two', 'bsky', 'https://b/2', [])[0].communityPick, undefined);
});

test('takeDue: one post per owner a day, the rest keep their place for later days', () => {
  const q = [entry('a/1', 1), entry('A/2', 2), entry('a/3', 3), entry('b/4', 4)];
  assert.deepEqual(takeDue(q, [], NOW).map(e => e.repo), ['a/1', 'b/4']);
  const aPostedToday = [posted('a/1', '2026-11-12T01:00:00Z', true)];
  assert.deepEqual(takeDue(q.slice(1), aPostedToday, NOW).map(e => e.repo), ['b/4']);
  const aPostedYesterday = [posted('a/1', '2026-11-11T23:00:00Z', true)];
  assert.deepEqual(takeDue(q.slice(1), aPostedYesterday, NOW).map(e => e.repo), ['A/2', 'b/4']);
});

test('takeDue: one post per submitter a day, even across different owners', () => {
  const q = [entry('a/1', 1, '2026-11-12', 'fan'), entry('b/2', 2, '2026-11-12', 'FAN'), entry('c/3', 3)];
  assert.deepEqual(takeDue(q, [], NOW).map(e => e.repo), ['a/1', 'c/3']);
});

test("takeDue: an owner whose project got today's daily pick waits until tomorrow", () => {
  const q = [entry('a/9', 1), entry('b/2', 2)];
  assert.deepEqual(takeDue(q, [posted('a/1', '2026-11-12T10:00:00Z')], NOW).map(e => e.repo), ['b/2']);
});

test('postedElsewhere finds queued entries whose post went out some other way', () => {
  const entry = (repo: string) => ({ repo, issue: 1, submitter: 'ana', since: '2026-12-29' });
  const post = (repo: string, platforms: PostedEntry['platforms']): PostedEntry => ({ repo, slug: '', postedAt: '', platforms });
  const url = 'https://bsky.app/profile/x/post/1';
  const found = postedElsewhere([entry('a/manual'), entry('b/waiting'), entry('c/only-x')], [
    post('A/Manual', { bsky: { url, postedAt: '' } }), post('c/only-x', { x: { url: 'https://x.com/1', postedAt: '' } }),
  ]);
  assert.deepEqual(found, [{ entry: entry('a/manual'), bskyUrl: url }]);
});
