---
repo: "er2es/fuzzphony"
name: "fuzzphony"
description: "Fuzzphony is a PostgreSQL-native search layer for PHP and Symfony: typo-tolerant, accent-insensitive, ranked full-text search with filters and a real query language, without Elasticsearch, Meilisearch or any other service. Tables are never altered; a sidecar index table sits next to them."
readmeQualityOk: true
url: "https://github.com/er2es/fuzzphony"
homepage: "https://packagist.org/packages/fuzzphony/fuzzphony"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["fuzzy-search", "php8", "postgresql", "symfony", "demo-app"]
stars: 32
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-24T05:23:15Z"
lastCommitAt: "2026-12-09T17:10:41Z"
lastReleaseAt: "2026-10-09T09:37:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 49
maintainers: ["er2es"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1384739649/639601a2-f4b0-47cb-85b7-eedf07135340"
---

# Fuzzphony

**Fuzzy search, in perfect harmony with your database.**

Fuzzphony is a small, relevant alternative to Elasticsearch and Meilisearch for PHP and Symfony applications that already run
PostgreSQL: typo-tolerant, accent-insensitive, ranked full-text search with filters, facets and a query language. It never
alters your tables: the index lives in a sidecar table in the database you already run, so there is no search service to add, feed or keep in step.

- **Consistent.** Same PostgreSQL as your data, no dual write. With `sync: trigger` a row and its index entry change in one transaction; with the queue, within one worker batch. A search runs inside your transaction.
- **Secure.** A tenant-scoped index refuses a search without a tenant, a field can be granted to a role, and a field a viewer may not see is not matched, ranked, highlighted, counted or suggested from. Tests prove a hidden field cannot change a restricted viewer's results.
