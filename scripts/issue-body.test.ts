import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeRepo } from './issue-body.ts';

test('normalizeRepo accepts owner/repo and the GitHub URLs people paste', () => {
  for (const raw of [
    'owner/my.repo_1',
    ' owner/my.repo_1/ ',
    'github.com/owner/my.repo_1',
    'https://github.com/owner/my.repo_1',
    'https://www.github.com/owner/my.repo_1/',
    'https://github.com/owner/my.repo_1.git',
    'https://github.com/owner/my.repo_1/tree/main/docs',
    'https://github.com/owner/my.repo_1?tab=readme-ov-file',
    'https://github.com/owner/my.repo_1#readme',
  ]) assert.equal(normalizeRepo(raw), 'owner/my.repo_1', raw);
});

test('normalizeRepo only ever returns characters GitHub allows in a repo name', () => {
  for (const tail of ['?x=$(id)', '$(id)', '`id`', '";id;"', "'", '|id', '&id', '\\', '\nstatus=accepted']) {
    for (const prefix of ['', 'https://github.com/']) {
      const repo = normalizeRepo(`${prefix}owner/repo${tail}`);
      assert.ok(repo === null || repo === 'owner/repo', `${prefix}${tail} → ${repo}`);
    }
  }
  for (const raw of ['', 'just-a-name', '../users', 'https://github.com/owner', 'https://example.com/a/b']) {
    assert.equal(normalizeRepo(raw), null, raw);
  }
});
