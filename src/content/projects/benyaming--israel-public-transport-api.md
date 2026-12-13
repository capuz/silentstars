---
repo: "benyaming/israel-public-transport-api"
name: "israel-public-transport-api"
description: "High-level api wrapper for Israel public transport information (SIRI)"
readmeQualityOk: true
url: "https://github.com/benyaming/israel-public-transport-api"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["israel", "transport-api", "public-transport", "siri", "gtfs", "hacktoberfest"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-06-16T18:48:42Z"
lastCommitAt: "2026-12-13T18:18:48Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 77
undervaluedScore: 54
maintainers: ["benyaming"]
openGraphImageUrl: "https://opengraph.githubassets.com/9379e36f472f20382fa25fb003a2a24c43d1f8f927f15b5fb953790ce207367a/benyaming/israel-public-transport-api"
---

# bus-api

Israel public transport API — stops, routes and real-time (SIRI) arrivals.

## Authentication

By default every REST, MCP and WebSocket request needs an API key (the Swagger page at `/`
and `/openapi.json` are public; see `ANONYMOUS_RATE_LIMIT` below for keyless access). To get
a key, email [contact@benyamin.ginzburg.io](mailto:contact@benyamin.ginzburg.io). Send it as
`Authorization: Bearer <KEY>` (or `X-API-Key: <KEY>`); clients that cannot set headers
(browser WebSockets, the ChatGPT connector) may use `?api_key=<KEY>` instead. Keys are
stored hashed. A REST/MCP request with an invalid or revoked key gets `401`, and so does one
with no key unless keyless access is on. A WebSocket
with a missing or invalid key is refused before the handshake completes (clients see an HTTP 403
handshake failure, not a close code); a key revoked while a WebSocket is open closes it with code `1008`.

```sh
curl -H "Authorization: Bearer <KEY>" https://api.ginzburg.io/il_transport/stop/by_code/5200
```
