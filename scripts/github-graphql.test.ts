import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyGraphQLResponse, postGraphQL } from './github-graphql.ts';

// The body GitHub actually returned in run 48413285550 (issue #158).
const HTML_502 = '<html>\r\n<head><title>502 Bad Gateway</title></head>\r\n<body></body>\r\n</html>';

test('an HTML error page is transient, not a crash', () => {
  assert.equal(classifyGraphQLResponse(502, HTML_502).kind, 'transient');
  assert.equal(classifyGraphQLResponse(504, '{"message":"timeout"}').kind, 'transient');
  // Even with a 200 status, a body that is not JSON must not throw.
  assert.equal(classifyGraphQLResponse(200, HTML_502).kind, 'transient');
});

test('rate limits are transient', () => {
  assert.equal(classifyGraphQLResponse(429, '').kind, 'transient');
  assert.equal(classifyGraphQLResponse(403, '{"message":"secondary rate limit"}').kind, 'transient');
});

test('GraphQL errors are permanent and returned as such', () => {
  const r = classifyGraphQLResponse(200, '{"data":{"repository":null},"errors":[{"type":"NOT_FOUND"}]}');
  assert.deepEqual(r, { kind: 'error', errors: [{ type: 'NOT_FOUND' }] });
});

test('a JSON response yields its data', () => {
  assert.deepEqual(classifyGraphQLResponse(200, '{"data":{"repository":{"name":"x"}}}'), { kind: 'ok', data: { repository: { name: 'x' } } });
});

function fakeFetch(responses: Array<{ status: number; body: string } | Error>) {
  let calls = 0;
  const impl = (async () => {
    const r = responses[Math.min(calls++, responses.length - 1)]!;
    if (r instanceof Error) throw r;
    return new Response(r.body, { status: r.status });
  }) as typeof fetch;
  return { impl, calls: () => calls };
}

test('postGraphQL retries a 502 with backoff and returns the data once GitHub recovers', async () => {
  const waits: number[] = [];
  const f = fakeFetch([{ status: 502, body: HTML_502 }, new Error('fetch failed'), { status: 200, body: '{"data":{"repository":{"name":"x"}}}' }]);
  const r = await postGraphQL({ token: 't', query: 'q', variables: {}, fetchImpl: f.impl, sleep: async ms => { waits.push(ms); } });
  assert.deepEqual(r, { kind: 'ok', data: { repository: { name: 'x' } } });
  assert.equal(f.calls(), 3);
  assert.deepEqual(waits, [2000, 4000]);
});

test('postGraphQL gives up with a transient outcome instead of throwing', async () => {
  const waits: number[] = [];
  const f = fakeFetch([{ status: 502, body: HTML_502 }]);
  const r = await postGraphQL({ token: 't', query: 'q', variables: {}, fetchImpl: f.impl, sleep: async ms => { waits.push(ms); } });
  assert.equal(r.kind, 'transient');
  assert.equal(f.calls(), 5);
  assert.deepEqual(waits, [2000, 4000, 8000, 16000]);
});

test('postGraphQL does not retry permanent GraphQL errors', async () => {
  const f = fakeFetch([{ status: 200, body: '{"errors":[{"type":"NOT_FOUND"}]}' }]);
  const r = await postGraphQL({ token: 't', query: 'q', variables: {}, fetchImpl: f.impl, sleep: async () => {} });
  assert.equal(r.kind, 'error');
  assert.equal(f.calls(), 1);
});
