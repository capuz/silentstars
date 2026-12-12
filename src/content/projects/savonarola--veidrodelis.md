---
repo: "savonarola/veidrodelis"
name: "veidrodelis"
description: "In-Process Read-Only Projection of Redis/Valkey Data for Elixir/Erlang."
readmeQualityOk: true
url: "https://github.com/savonarola/veidrodelis"
language: "Elixir"
languages: ["Elixir", "Rust"]
languagePcts: [58, 34]
topics: ["elixir", "elixir-lang", "redis", "redis-client", "replication", "rust", "rust-lang", "valkey", "valkey-client"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-11-28T11:29:17Z"
lastCommitAt: "2026-12-12T18:38:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 51
maintainers: ["savonarola"]
openGraphImageUrl: "https://opengraph.githubassets.com/df626a4a7a22c60160538c03238bcebfc00daef7e4f29dd0302c9a454397aa31/savonarola/veidrodelis"
---

](https://coveralls.io/github/savonarola/veidrodelis?branch=main)

# Veidrodelis

**Local Read-Only Projection of Valkey/Redis Data**

Veidrodelis connects to Valkey or Redis as a replica and builds a local, read-only projection of the data inside your Erlang/Elixir node.

This allows to implement patterns with frequent reads and less frequent writes efficiently. Write commands are issued to the remote Valkey/Redis instance via a standard client like Redix, while reads are served from the local projection with little latency.

A live demo is available at [https://veidrodelis-demo.rubybox.dev](https://veidrodelis-demo.rubybox.dev).

Tested servers include Valkey 9.1 and 9.2 and Redis 7.2. The parser rejects Redis RDB versions above 12. It loads hash fields from snapshots without their field TTLs. The primary sends `HDEL` when a field expires, so the projection removes it when it receives that command.
