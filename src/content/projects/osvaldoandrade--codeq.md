---
repo: "osvaldoandrade/codeq"
name: "codeq"
description: "codeQ is the durable, multi-tenant task queue. It delivers tasks to workers at least once over HTTP or gRPC using renewable leases. Applications can schedule recurring jobs, deduplicate pending tasks, track progress and results, and replay failed jobs from dead-letter queues."
readmeQualityOk: true
url: "https://github.com/osvaldoandrade/codeq"
homepage: "https://osvaldoandrade.github.io/codeq/"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["message-queue", "queue", "reactive", "task-scheduler"]
stars: 10
forks: 3
openIssues: 66
closedIssues: 231
watchers: 2
contributors: 2
recentReleases: 4
createdAt: "2026-01-26T13:43:22Z"
lastCommitAt: "2026-12-29T13:41:01Z"
lastReleaseAt: "2026-10-08T15:15:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 77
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

Next to the queues there are [topics](#publish-to-several-consumers) that give a message
to several consumers, [an order](#limit-and-order-the-tasks-of-a-key) for the tasks that
share a key, [recurring schedules](#recurring-schedules),
[callbacks](#hear-how-a-task-ended) that a restart does not lose, a
[web console](#web-console), [a command line](https://github.com/osvaldoandrade/codeq/blob/HEAD/docs/cli.md) and
[backups](#backup-and-restore) of a server that runs.
