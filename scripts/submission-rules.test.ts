import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listingRejection } from './submission-rules.ts';

test('a regular repo can be listed', () => {
  assert.equal(listingRejection({ full_name: 'someone/tool', fork: false }), null);
});

test('a fork is rejected: the collector never builds its card', () => {
  assert.match(listingRejection({ full_name: 'someone/tool', fork: true })!, /fork/);
});

test('owners excluded from discovery are rejected, whatever the case', () => {
  assert.match(listingRejection({ full_name: 'microsoft/tool', fork: false })!, /company/);
  assert.match(listingRejection({ full_name: 'Microsoft/Tool', fork: false })!, /company/);
});

test('repos excluded from discovery are rejected, but not a namesake', () => {
  assert.notEqual(listingRejection({ full_name: 'Capuz/SilentStars', fork: false }), null);
  assert.equal(listingRejection({ full_name: 'someone/silentstars', fork: false }), null);
});
