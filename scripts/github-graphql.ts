// One GitHub GraphQL request with retries, never throwing on a bad response.
//
// GitHub sometimes answers GraphQL with an HTML error page (502/504) instead of JSON.
// collect.ts used to call res.json() on it blindly, so one such repo aborted the whole
// nightly collect (issue #158). Here every response is classified first:
//   ok        → the data (null when the repo doesn't exist)
//   error     → GraphQL `errors` (permanent: not found, no access…); don't retry
//   transient → 5xx, rate limit, non-JSON body or network failure; retry with backoff

export type GraphQLOutcome<T> =
  | { kind: 'ok'; data: T | null }
  | { kind: 'error'; errors: unknown[] }
  | { kind: 'transient'; status: number; detail: string };

const RATE_LIMIT_STATUSES = new Set([403, 429]);

export function classifyGraphQLResponse<T>(status: number, body: string): GraphQLOutcome<T> {
  const snippet = body.slice(0, 80).replace(/\s+/g, ' ').trim();
  if (status >= 500 || RATE_LIMIT_STATUSES.has(status)) return { kind: 'transient', status, detail: snippet };

  let json: { data?: T | null; errors?: unknown[] };
  try {
    json = JSON.parse(body);
  } catch {
    return { kind: 'transient', status, detail: `non-JSON body: ${snippet}` };
  }
  if (json.errors) return { kind: 'error', errors: json.errors };
  if (status < 200 || status >= 300) return { kind: 'error', errors: [{ status, message: snippet }] };
  return { kind: 'ok', data: json.data ?? null };
}

export interface PostGraphQLOptions {
  token: string;
  query: string;
  variables: Record<string, unknown>;
  /** Retries after the first attempt. Default 4 → waits 2, 4, 8, 16 s. */
  retries?: number;
  fetchImpl?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
}

const defaultSleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

export async function postGraphQL<T>({
  token, query, variables, retries = 4, fetchImpl = fetch, sleep = defaultSleep,
}: PostGraphQLOptions): Promise<GraphQLOutcome<T>> {
  let last: GraphQLOutcome<T> = { kind: 'transient', status: 0, detail: 'not attempted' };
  for (let attempt = 0; attempt <= retries; attempt++) {
    let retryAfterMs = 0;
    try {
      const res = await fetchImpl('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          Authorization: `bearer ${token}`,
          'Content-Type': 'application/json',
          'User-Agent': 'silentstars-collector',
        },
        body: JSON.stringify({ query, variables }),
      });
      retryAfterMs = Number(res.headers.get('retry-after')) * 1000 || 0;
      last = classifyGraphQLResponse<T>(res.status, await res.text());
    } catch (err) {
      last = { kind: 'transient', status: 0, detail: err instanceof Error ? err.message : String(err) };
    }
    if (last.kind !== 'transient') return last;
    if (attempt < retries) await sleep(retryAfterMs || 2000 * 2 ** attempt);
  }
  return last;
}
