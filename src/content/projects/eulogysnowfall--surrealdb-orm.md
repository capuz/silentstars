---
repo: "EulogySnowfall/SurrealDB-ORM"
name: "SurrealDB-ORM"
description: "SurrealDB ORM overlay based on Pydantic"
readmeQualityOk: true
url: "https://github.com/EulogySnowfall/SurrealDB-ORM"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 6
openIssues: 39
closedIssues: 194
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2023-10-29T16:04:19Z"
lastCommitAt: "2026-12-16T16:21:46Z"
lastReleaseAt: "2026-02-03T13:42:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 80
maintainers: ["EulogySnowfall", "txltedxgod", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6071269dab4066cb70e971ecd7adb210dd5dea5a98d08ddf3ef9fc55fc3a274a/EulogySnowfall/SurrealDB-ORM"
discussionCount: 0
---

# SurrealDB-ORM

> ## ⚠️ 0.40.0 — `main` now targets SurrealDB **4.x** (floor 4.0)
>
> **SurrealDB 3.x users: stay on 0.39.x**, released from the permanent `v3` branch (bug and security fixes only).
> Before moving a database to SurrealDB 4.x, read [Upgrading to SurrealDB 4](https://github.com/EulogySnowfall/SurrealDB-ORM/blob/HEAD/docs/upgrading-to-surrealdb-4.md).
> Install the version matching your server:
>
> | Your SurrealDB | Install |
> | -------------- | ------- |
> | **4.x** (floor 4.0) | `pip install surrealdb-orm` (0.40.x and later) |
> | 3.2.x – 3.3.x | `pip install "surrealdb-orm<0.40"` (0.39.x, `v3` branch) |
> | 3.0 – 3.1 | `pip install "surrealdb-orm<0.32"` |
> | 2.x | [SurrealDB-ORM-lite](https://github.com/EulogySnowfall/SurrealDB-ORM-lite) — the `v2` branch (`0.21.x`) is no longer maintained from 0.39.0; its last release is 0.21.62 |
>
> 0.40.0 also changes a few behaviours: `first()` without `order_by()` orders by `id`, a `CreateIndex` combining
> index kinds is refused, and a compatibility-level-4 refusal raises `SchemaChangeRefusedError`.
