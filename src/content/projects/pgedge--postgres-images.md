---
repo: "pgEdge/postgres-images"
name: "postgres-images"
description: "Postgres images built from pgEdge Enterprise packages"
readmeQualityOk: true
url: "https://github.com/pgEdge/postgres-images"
language: "Go"
languages: ["Go"]
languagePcts: [49]
stars: 14
forks: 4
openIssues: 4
closedIssues: 2
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2025-09-08T15:59:05Z"
lastCommitAt: "2026-12-21T14:43:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 63
maintainers: ["maqeel75", "dpage", "mmols"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab9dab354b88eb2119dde1a3a0fb70979a0afb5c8eceb17586c35f614bf63b39/pgEdge/postgres-images"
---

# pgEdge Postgres Images

This repository provides build scripts for generating pgEdge Postgres container images supporting Postgres versions 16, 17 and 18.

Images are built from pgEdge Enterprise Postgres packages using a rockylinux9-ubi base image.

Images are published on the [pgEdge Github Container Registry](https://github.com/orgs/pgEdge/packages/container/package/pgedge-postgres).

## Image Flavors

There are currently 2 supported image flavors: `minimal` and `standard`.

Package lists contained under `packagelists` show the exact contents of each image version.

### Minimal Images

Minimal images contain Postgres, and the following extensions:

- Spock
- LOLOR
- Snowflake

### Standard Images

Standard images are based on minimal images, and contain additional extension and tools.

- pgAudit
- PostGIS
- pgVector
- pgEdge Vectorizer
- pg_tokenizer
- vchord_bm25
- pg_vectorize
- pgmq
- pg_cron
- pg_stat_monitor
- Patroni
- pgBackRest
- psycopg2
