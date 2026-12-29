---
repo: "RattleSQL/RattleSQL"
name: "RattleSQL"
description: "The formally verified drop-in replacement for SQLite, written in Rattle. In development."
readmeQualityOk: true
url: "https://github.com/RattleSQL/RattleSQL"
homepage: "https://rattlesql.dev"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["sqlite", "btree", "database", "embedded-database", "formal-verification", "rattle", "sql"]
stars: 8
forks: 0
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-19T23:02:36Z"
lastCommitAt: "2026-12-29T17:04:44Z"
lastReleaseAt: "2026-12-29T15:56:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 53
maintainers: ["uburuntu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1503776287/ee473922-a35d-4343-8e00-7c8442bb324b"
---

# 

**The formally verified drop-in replacement for SQLite.** Keep your files, your SQL and your app.
Swap the engine for one whose rules are checked by mathematical proof, so they hold even for the
inputs nobody thought to test.

> **In development.** The CLI and drivers read closed SQLite files. A separate experimental writer can update one row and its index in a throwaway database. SQLite handles recovery.

**[rattlesql.dev](https://rattlesql.dev)** explains it with demos you can break.

## Why proof?

This line finds the middle of a list. Java shipped it, and it was wrong for
[about nine years](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/).

```java
int mid = (low + high) / 2;
```

Past a billion entries the sum overflows. Every smaller test passes. [Break it yourself](https://rattlesql.dev/#why).

RattleSQL needs a middle too. [Rattle](https://github.com/anthropics/rattle), Anthropic’s programming
language, checks a proof that ours is right for **every** pair of numbers.
