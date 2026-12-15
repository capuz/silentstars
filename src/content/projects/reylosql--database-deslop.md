---
repo: "reylosql/database-deslop"
name: "database-deslop"
description: "Agent skill for auditing and designing SQL schemas, migrations, queries, and TypeScript ORM/driver layers across Postgres, MySQL, and SQLite."
readmeQualityOk: true
url: "https://github.com/reylosql/database-deslop"
homepage: "https://dbdeslop.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-skills", "database", "mysql", "orm", "postgresql", "sql", "sqlite", "typescript"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-02T16:52:00Z"
lastCommitAt: "2026-12-15T23:35:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 35
maintainers: ["colinhacks"]
openGraphImageUrl: "https://opengraph.githubassets.com/3696ee4fb0447aeb36ee84d4c0b81defe28d41d8fa79212dc9154a47ed3545c1/reylosql/database-deslop"
---

An agent skill for auditing and designing SQL schemas, migrations, and TypeScript database layers
  by <a href="https://github.com/reylosql">@reylosql</a>

Coding agents usually enforce data rules in TypeScript, but bulk updates, raw queries, and other clients bypass application code. This skill has your agent put those rules in the database instead and audit existing schemas, migrations, and queries.

It covers:

- Modeling: invariants in SQL, single source of truth, polymorphic owners, `ON DELETE` actions, and database primitives over ORM hooks
- Migrations: non-blocking Postgres indexes and constraints, reviewing pending migrations, and dev databases that match production
- Access and tenancy: ids scoped to the session, tenants resolved by immutable ids, composite tenant foreign keys, and hardened Postgres RLS
- Concurrency: guarded writes, safe retries, fenced queue claims, and side effects after commit
- Queries and scale: lossless driver decoding, `NULL`-safe predicates, bounded lists and keyset pagination, foreign-key indexes, and round trips that stay constant as data grows
