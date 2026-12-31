import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Read the query without importing collect.ts: importing it runs the collector.
const source = readFileSync(new URL('./collect.ts', import.meta.url), 'utf8');
const query = source.match(/const REPO_QUERY = `([\s\S]*?)`;/)?.[1];

test('collector requests the newest release page for release recency', () => {
  assert.ok(query, 'repository query is present');
  // With descending order, last: 10 returns the oldest ten releases once a
  // repository has more than ten. nodes[0] must come from the first page.
  assert.match(query, /releases\(first:\s*10,\s*orderBy:\s*\{\s*field:\s*CREATED_AT,\s*direction:\s*DESC\s*\}\)/);
});
