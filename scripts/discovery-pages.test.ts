import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readPages, keepPrevious } from './discovery-pages.ts';

const page = (n: number) => Array.from({ length: n }, (_, i) => i);

async function run(pages: Array<number[] | null>, isFull = () => false) {
  const seen: number[] = [];
  const ok = await readPages(async p => (p <= pages.length ? pages[p - 1]! : []), (items) => { seen.push(items.length); }, isFull, async () => {});
  return { seen, ok };
}

test('a page of 99 results is not the last one (run 52632402062: 67 candidates instead of 250)', async () => {
  assert.deepEqual(await run([page(99), page(100), page(40), []]), { seen: [99, 100, 40], ok: true });
});

test('stops once there are enough candidates, and at the 10 pages GitHub serves', async () => {
  let n = 0;
  assert.deepEqual((await run([page(100), page(100), page(100)], () => ++n > 2)).seen, [100, 100]);
  assert.equal((await run(Array.from({ length: 15 }, () => page(100)))).seen.length, 10);
});

test('a failed page ends the pass and is reported', async () => {
  assert.deepEqual(await run([page(100), null, page(100)]), { seen: [100], ok: false });
});

test('a failed search never replaces a longer list with a shorter one', () => {
  assert.equal(keepPrevious({ ok: false, found: 67, previous: 250 }), true);
  assert.equal(keepPrevious({ ok: false, found: 250, previous: 250 }), false);
  assert.equal(keepPrevious({ ok: true, found: 67, previous: 250 }), false);
});

test('an empty first page is a failed search, not the end of the results', async () => {
  assert.deepEqual(await run([[]]), { seen: [], ok: false });
  assert.deepEqual(await run([page(30), []]), { seen: [30], ok: true });
});

test('an empty list never replaces one with candidates', () => {
  assert.equal(keepPrevious({ ok: true, found: 0, previous: 250 }), true);
  assert.equal(keepPrevious({ ok: true, found: 0, previous: 0 }), false);
});
