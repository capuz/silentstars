---
repo: "ebrake/sway-orm"
name: "sway-orm"
description: "A high performance type-safe asynchronous ORM for PostgreSQL."
readmeQualityOk: true
url: "https://github.com/ebrake/sway-orm"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [71, 29]
topics: ["fastapi", "orm", "postgres", "postgresql", "pydantic", "pydantic-v2", "rust", "sqlx", "sqlx-postgres", "python"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-01T15:28:26Z"
lastCommitAt: "2026-12-10T18:45:42Z"
lastReleaseAt: "2026-12-10T05:25:55Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 41
maintainers: ["ebrake"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc40748c0b5d469318e032e026a4d764d10762383a6dd859f04be3f1d431f48b/ebrake/sway-orm"
---

# Sway ORM

Sway ORM is a type-safe, asynchronous ORM for PostgreSQL. It uses Pydantic models, a Rust SQL compiler, and Psycopg as its native database driver.

Sway ORM began as a PostgreSQL-focused fork of [Oxyde ORM](https://github.com/mr-fatalyst/oxyde) by Nikita Ryzhenkov. Against Oxyde 0.9.0 on PostgreSQL 18, Sway delivered 40.9% higher throughput on simple joins (24.34 vs. 17.28 ops/s) and 45.1% higher throughput on filtered joins (26.78 vs. 18.45 ops/s).

**Requires PostgreSQL 18+ and Python 3.15+.** CI tests PostgreSQL 18 and 19. Sway checks the server version when connecting. Both `postgres://` and `postgresql://` connection URLs are supported.
