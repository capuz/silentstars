import { test } from 'node:test';
import assert from 'node:assert/strict';
import { selectTop20, type Project } from './post-shared.ts';

const project = (repo: string) => ({
  repo, name: repo, stars: 10, status: 'thriving', readmeQualityOk: true, hasPage: true, undervaluedScore: 50,
}) as unknown as Project;

test('the daily pick leaves queued submissions to the queue, which also closes their issue', () => {
  const pool = selectTop20([project('a/free'), project('B/Queued')], [], 'any', [{ repo: 'b/queued' }]);
  assert.deepEqual(pool.map(p => p.repo), ['a/free']);
});
