---
repo: "surrealdb/surrealkit"
name: "surrealkit"
description: "Migrations, Seeding, TypeGen and Testing for your SurrealDB apps"
readmeQualityOk: true
url: "https://github.com/surrealdb/surrealkit"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [59, 39]
topics: ["surrealdb", "migrations", "schema-migrations"]
stars: 95
forks: 13
openIssues: 13
closedIssues: 21
watchers: 2
contributors: 17
recentReleases: 0
createdAt: "2025-09-19T03:42:36Z"
lastCommitAt: "2026-12-10T15:50:40Z"
lastReleaseAt: "2026-05-04T09:00:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 44
maintainers: ["itsezc", "benpsnyder", "zee-sh"]
openGraphImageUrl: "https://opengraph.githubassets.com/92fda2272d5e6ca2c875f8ff8a9fbe50fe43887e569865b6ec506d0053b2764c/surrealdb/surrealkit"
---

# SurrealKit

SurrealKit is a schema management and migration tool for SurrealDB. It lets you define your schema as `.surql` files and keeps your database in sync with them.

It provides two approaches to schema management:

- **Sync**: a fast, declarative push for development. Your schema files are the source of truth - add a definition and it gets created, change it and it gets updated, remove it and it gets deleted.
- **Rollouts**: controlled, phased migrations for shared and production databases. Changes are planned into reviewed manifests, applied in stages, and can be rolled back.

SurrealKit also includes a seeding system and a declarative testing framework for validating schemas, permissions, and API endpoints.
