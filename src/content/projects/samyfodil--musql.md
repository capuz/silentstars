---
repo: "samyfodil/musql"
name: "musql"
description: "SQLite-compatible database with a JIT; 300× C SQLite, 1000× Turso."
readmeQualityOk: true
url: "https://github.com/samyfodil/musql"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["go", "golang", "jit", "sql", "sqlite", "sqlite3"]
stars: 168
forks: 26
openIssues: 19
closedIssues: 225
watchers: 4
contributors: 5
recentReleases: 10
createdAt: "2026-07-17T07:25:26Z"
lastCommitAt: "2026-12-29T16:06:13Z"
lastReleaseAt: "2026-11-26T07:40:26Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 34
maintainers: ["samyfodil"]
openGraphImageUrl: "https://opengraph.githubassets.com/81fa790223fcf0617512ee80099dc23ba85a51c77fc62f72d7c5261c04b79eef/samyfodil/musql"
---

# musql

*Pronounced "muscle." (In French)*

**SQLite-compatible SQL, accelerated by columnar storage and a JIT compiler.**

musql pairs a new storage format optimized for columnar execution with
just-in-time (JIT) compilation. The format stores columns contiguously; the JIT
turns supported query paths into native machine code at runtime. Filters and
aggregates work directly over those columns, reducing row decoding and
interpreter overhead. In a 100,000-row read benchmark, a filtered count ran
**about 300× faster than C SQLite and nearly 1,000× faster than Turso**.
See [performance](#performance) for the full comparison and measurement scope.

Use it as an embedded database through `database/sql`, import existing SQLite
data, or replicate a database across nodes that need to work independently.
