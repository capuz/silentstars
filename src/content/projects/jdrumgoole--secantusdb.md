---
repo: "jdrumgoole/SecantusDB"
name: "SecantusDB"
description: "A surrogate MongoDB server in Python (speaks the MongoDB wire protocol)"
readmeQualityOk: true
url: "https://github.com/jdrumgoole/SecantusDB"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [49, 34]
topics: ["database", "json", "mongodb", "wiredtiger"]
stars: 7
forks: 1
openIssues: 235
closedIssues: 33
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-27T23:27:36Z"
lastCommitAt: "2026-12-05T19:10:05Z"
lastReleaseAt: "2026-05-05T16:51:36Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 82
undervaluedScore: 45
maintainers: ["jdrumgoole", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f575aaa8f66dcfad7e52886c7b2b169aaba9d9a7c06e71c07037e5dbc469bbc2/jdrumgoole/SecantusDB"
---

> **Warning**
>
> **Beta software.** <a id="beta-software"></a>
>
> SecantusDB is past initial proving but its API surface (CLI flags,
> public class signatures) may still shift before 1.0. **The on-disk
> format is WiredTiger's** — the same engine MongoDB uses — and the
> schema we layer on top (collection / index / oplog tables) has been
> stable across releases; the test suite runs against real on-disk
> WiredTiger storage and the
> [persistence tests](https://github.com/jdrumgoole/SecantusDB/blob/main/tests/test_storage.py) explicitly verify
> close-and-reopen round-trips. That said, we don't yet ship a migration
> tool or a formal compatibility guarantee, so please don't put
> production data here yet — production deployments that need durable
> data across upgrades should still run a real `mongod` or `postgres`.
