---
repo: "osvaldoandrade/codeq"
name: "codeq"
description: "codeQ is the durable, multi-tenant task queue. It delivers tasks to workers at least once over HTTP or gRPC using renewable leases. Applications can schedule recurring jobs, deduplicate pending tasks, track progress and results, and replay failed jobs from dead-letter queues."
readmeQualityOk: true
url: "https://github.com/osvaldoandrade/codeq"
homepage: "https://osvaldoandrade.github.io/codeq/"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["message-queue", "queue", "reactive", "task-scheduler"]
stars: 10
forks: 3
openIssues: 87
closedIssues: 188
watchers: 2
contributors: 2
recentReleases: 4
createdAt: "2026-01-26T13:43:22Z"
lastCommitAt: "2026-12-28T16:14:23Z"
lastReleaseAt: "2026-10-08T15:15:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 93
undervaluedScore: 76
maintainers: ["osvaldoandrade"]
openGraphImageUrl: "https://opengraph.githubassets.com/4346cecd281cdcef1c6c9d5d02babe293673795f9210cb1769bb1f3ef8e29980/osvaldoandrade/codeq"
discussionCount: 0
---

# codeq

codeq is a task queue server written in Go. It persists tasks and hands them out to workers under a lease-based at-least-once contract, with Raft consensus for high availability.

## What is codeq?

codeq is a durable, multitenant task queue server that delivers tasks at least
once over HTTP and gRPC. The same binary runs as one fast local process or a
replicated Raft cluster, with no external broker or database to operate.

| Mode          | Topology                          | Durability                       | Failure model                               |
|---------------|-----------------------------------|----------------------------------|---------------------------------------------|
| Single node   | 1 process, 1 Pebble DB            | WAL, synced every ~100 ms        | A crash loses the last ~100 ms of writes    |
| Multi-shard   | 1 process, N Pebble DBs           | Per-shard WAL, FNV-1a routing    | Same as single node, N× write parallelism   |
| Raft cluster  | 3 (or 5) processes, replicated FSM| Replicated log, synced on a majority before the answer | Tolerates `f = (N-1)/2` node failures; a crash of all nodes loses nothing |
