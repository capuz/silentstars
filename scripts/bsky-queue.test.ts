import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  enqueue, dequeue, position, communityPostsToday, takeDue, queuedComment, postedComment, postOutComment,
  readQueue, writeQueue, COMMUNITY_SLOTS_UTC, DAILY_COMMUNITY_CAP, type QueueEntry, postedElsewhere } from './bsky-queue.ts';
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

const at = (time: string) => new Date(`2026-11-12T${time}Z`);
/** n queued entries, each from a different author. */
const line = (n: number) => Array.from({ length: n }, (_, i) => entry(`q${i}/r`, i + 1));
/** Community picks posted today at these times, each from a different author. */
const picks = (...times: string[]) => times.map((time, i) => posted(`p${i}/r`, `2026-11-12T${time}Z`, true));
const due = (q: QueueEntry[], list: PostedEntry[], now: Date, opts?: Parameters<typeof takeDue>[3]) =>
  takeDue(q, list, now, opts)?.repo;

test('five community slots a day, so six posts with the daily pick', () => {
  assert.deepEqual(COMMUNITY_SLOTS_UTC, [0, 3, 6, 9, 21]);
  assert.equal(DAILY_COMMUNITY_CAP, 5);
});

test('takeDue waits an hour after the last post of any kind', () => {
  const community = picks('11:00:00');
  assert.equal(due(line(1), community, at('11:59:59')), undefined);
  assert.equal(due(line(1), community, at('12:00:00')), 'q0/r');
  const dailyPick = [posted('d/r', '2026-11-12T11:00:00Z')];
  assert.equal(due(line(1), dailyPick, at('11:59:00')), undefined);
  assert.equal(due(line(1), dailyPick, at('12:00:00')), 'q0/r');
  const weekly = { otherPosts: ['2026-11-12T11:00:00Z'] };
  assert.equal(due(line(1), [], at('11:59:00'), weekly), undefined);
  assert.equal(due(line(1), [], at('12:00:00'), weekly), 'q0/r');
});

test('takeDue: a line that fits in what is left of the day posts right away, whatever the hour', () => {
  assert.equal(due(line(5), [], at('00:10:00')), 'q0/r');
  // Two posted, three places left: three authors fit, four don't.
  assert.equal(due(line(3), picks('00:05:00', '01:10:00'), at('02:30:00')), 'q0/r');
  assert.equal(due(line(4), picks('00:05:00', '01:10:00'), at('02:30:00')), undefined);
});

test('takeDue: what fits is counted in authors, not entries', () => {
  const sameAuthor = Array.from({ length: 9 }, (_, i) => entry(`a/${i}`, i + 1));
  assert.equal(due(sameAuthor, [], at('15:00:00')), 'a/0');
  assert.equal(due(sameAuthor, picks('00:05:00', '01:10:00'), at('02:30:00')), 'a/0');
});

test('takeDue: a long line goes out one per slot', () => {
  const q = line(20);
  assert.equal(due(q, [], at('00:00:00')), 'q0/r');
  assert.equal(due(q, picks('00:10:00'), at('02:59:00')), undefined);
  assert.equal(due(q, picks('00:10:00'), at('03:00:00')), 'q0/r');
  const four = picks('00:10:00', '03:10:00', '06:10:00', '09:10:00');
  assert.equal(due(q, four, at('20:59:00')), undefined);
  assert.equal(due(q, four, at('21:00:00')), 'q0/r');
});

test('takeDue: a late run catches up on missed slots, one at a time and an hour apart', () => {
  const q = line(20);
  assert.equal(due(q, picks('00:10:00'), at('10:00:00')), 'q0/r');
  assert.equal(due(q, picks('00:10:00', '10:00:00'), at('10:30:00')), undefined);
  assert.equal(due(q, picks('00:10:00', '10:00:00'), at('11:00:00')), 'q0/r');
  assert.equal(due(q, picks('00:10:00', '10:00:00', '11:00:00', '12:00:00'), at('13:00:00')), undefined);
});

test('takeDue: nothing more once the five places are used', () => {
  const five = picks('00:10:00', '03:10:00', '06:10:00', '09:10:00', '21:10:00');
  assert.equal(due(line(1), five, at('23:30:00')), undefined);
});

test('takeDue: the daily pick uses no place', () => {
  const list = [...picks('00:10:00', '03:10:00', '06:10:00', '09:10:00'), posted('d/r', '2026-11-12T11:40:00Z')];
  assert.equal(due(line(1), list, at('12:40:00')), 'q0/r');
  assert.equal(due(line(20), list, at('21:00:00')), 'q0/r');
});

test('takeDue: a new UTC day starts from zero, but still an hour after the last post', () => {
  const yesterday = [0, 3, 6, 9].map(h => posted(`y${h}/r`, `2026-11-11T0${h}:10:00Z`, true));
  yesterday.push(posted('q0/other', '2026-11-11T23:30:00Z', true));
  assert.equal(due(line(20), yesterday, at('00:29:00')), undefined);
  assert.equal(due(line(20), yesterday, at('00:30:00')), 'q0/r');
});

test('takeDue skips a repo that already has a Bluesky post', () => {
  const q = [entry('a/1', 1), entry('a/2', 2)];
  assert.equal(due(q, [posted('A/1', '2026-11-01T00:00:00Z')], NOW), 'a/2');
});

test('takeDue passes over the entries this run could not post', () => {
  const q = line(3);
  assert.equal(due(q, [], NOW, { skip: new Set([q[0]!, q[1]!]) }), 'q2/r');
  assert.equal(due(q, [], NOW, { skip: new Set(q) }), undefined);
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
  const q = [entry('A/2', 2), entry('a/3', 3), entry('b/4', 4)];
  assert.equal(due(q, [posted('a/1', '2026-11-12T01:00:00Z', true)], NOW), 'b/4');
  assert.equal(due(q, [posted('a/1', '2026-11-12T01:00:00Z')], NOW), 'b/4'); // as the daily pick
  assert.equal(due(q, [posted('a/1', '2026-11-11T13:00:00Z', true)], NOW), 'A/2');
});

test('takeDue: one post per submitter a day, even across different owners', () => {
  const q = [entry('b/2', 2, '2026-11-12', 'FAN'), entry('c/3', 3)];
  const today = { ...posted('a/1', '2026-11-12T01:00:00Z', true), submitter: 'fan' };
  assert.equal(due(q, [today], NOW), 'c/3');
  assert.equal(due([entry('fan/own', 5, '2026-11-12', 'fan')], [today], NOW), undefined);
});

test('recordPost keeps who submitted it', async () => {
  const { recordPost } = await import('./post-shared.ts');
  const out = recordPost('a/one', 'bsky', 'https://b/1', [], { communityPick: true, submitter: 'fan' });
  assert.equal(out[0]!.submitter, 'fan');
  assert.equal(recordPost('a/one', 'bsky', 'https://b/2', out, { submitter: 'other' })[0]!.submitter, 'other');
  assert.ok(!('submitter' in recordPost('a/two', 'bsky', 'https://b/3', [])[0]!));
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
