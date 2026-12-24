---
repo: "grrowl/tanstack-durable-object-sync"
name: "tanstack-durable-object-sync"
description: "Real-time sync for Cloudflare Durable Objects using TanStack DB — optimistic mutations, live queries, and single-ordered-stream write confirmation."
readmeQualityOk: true
url: "https://github.com/grrowl/tanstack-durable-object-sync"
homepage: "https://www.npmjs.com/package/tanstack-durable-object-sync"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["cloudflare", "cloudflare-workers", "durable-objects", "live-query", "local-first", "optimistic-ui", "sync", "tanstack-db", "websocket"]
stars: 18
forks: 2
openIssues: 2
closedIssues: 10
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-30T00:02:49Z"
lastCommitAt: "2026-12-24T10:48:54Z"
lastReleaseAt: "2026-07-27T12:16:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 50
maintainers: ["grrowl", "Mathe-S"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8d48e13134d85632b0d5dfa98787a8a750038ed492d94907f1fe39dbfed06a4/grrowl/tanstack-durable-object-sync"
---

# tanstack-durable-object-sync

> Real-time sync for your
> [Cloudflare Durable Object](https://developers.cloudflare.com/durable-objects/)
> using [TanStack DB](https://tanstack.com/db). Optimistic writes, live queries,
> and efficient reconnect catch-up. Your DO is the global source of truth, with
> zero extra infrastructure dependencies.

Your data already lives in a Durable Object, which is a strongly-consistent
little SQLite database running close to your users. This library adds
instantaneous sync to browsers in real time: subscribe to live queries, mutate
it optimistically, and real-time changes sync via DO to clients. Simple, secure,
and with low overhead.

It's built on [TanStack DB](https://tanstack.com/db) — the reactive-store
sibling of TanStack Query. If you've used `useQuery`, this will feel familiar:
`useLiveQuery` for reads, `collection.insert()` / `.update()` / `.delete()` for
writes. TanStack DB gives the client its reactive layer; this library handles
the sync to your DO. It's as at home streaming an LLM's output token-by-token as
it is doing ordinary CRUD.
