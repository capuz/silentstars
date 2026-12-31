import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { README_NAMES, REPO_FILE_FIELDS, readmeText, isLicensed } from './repo-files.ts';

const none = { readme0: null, readme1: null, readme2: null, licenseFile: null, licenseInfo: null };

test('the README is found under every spelling, README.md first (issue #252)', () => {
  assert.deepEqual(README_NAMES, ['README.md', 'readme.md', 'README.MD']);
  assert.equal(readmeText({ ...none, readme1: { text: 'lower' } }), 'lower');
  assert.equal(readmeText({ ...none, readme2: { text: 'upper' } }), 'upper');
  assert.equal(readmeText({ ...none, readme0: { text: 'main' }, readme1: { text: 'lower' } }), 'main');
  assert.equal(readmeText({ ...none, readme0: { text: '' }, readme1: { text: 'lower' } }), 'lower');
  assert.equal(readmeText(none), null);
  // A folder or a binary file answers without text.
  assert.equal(readmeText({ ...none, readme0: {} }), null);
});

test('a license counts with a LICENSE file or when GitHub detects one', () => {
  assert.equal(isLicensed({ ...none, licenseFile: { id: '1' } }), true);
  assert.equal(isLicensed({ ...none, licenseInfo: { key: 'mit' } }), true);
  assert.equal(isLicensed(none), false);
});

test('the collector asks GitHub for all of them', () => {
  for (const name of README_NAMES) assert.ok(REPO_FILE_FIELDS.includes(`"HEAD:${name}"`), name);
  assert.match(REPO_FILE_FIELDS, /licenseInfo \{ key \}/);
  const collect = readFileSync(new URL('./collect.ts', import.meta.url), 'utf8');
  assert.match(collect, /\$\{REPO_FILE_FIELDS\}/);
  assert.doesNotMatch(collect, /HEAD:README|HEAD:LICENSE/);
});
