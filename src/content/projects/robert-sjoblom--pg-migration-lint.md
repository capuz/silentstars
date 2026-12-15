---
repo: "robert-sjoblom/pg-migration-lint"
name: "pg-migration-lint"
description: "Lint PostgreSQL migrations for bad migration patterns, bad types, and other gotchas that may or may not be known to your developers."
readmeQualityOk: true
url: "https://github.com/robert-sjoblom/pg-migration-lint"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 5
forks: 1
openIssues: 145
closedIssues: 155
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-10T18:33:33Z"
lastCommitAt: "2026-12-15T09:52:38Z"
lastReleaseAt: "2026-02-12T17:26:15Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 89
undervaluedScore: 66
maintainers: ["robert-sjoblom", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e734d1aa570c5684c600a44f0f2a37083fcc4785ff2558bf62b6ef1ed53474c/robert-sjoblom/pg-migration-lint"
---

# pg-migration-lint

Static analyzer for PostgreSQL migration files.

## What it does

pg-migration-lint catches dangerous migrations before they reach production: a missing `CONCURRENTLY`, a table rewrite, a foreign key without an index, a constraint added the unsafe way, a `DROP COLUMN` that silently takes a constraint with it.

It replays your whole migration history to build its own picture of the schema. Then it lints only the new or changed migration files, against 47 rules. It reads plain SQL migrations (golang-migrate style) and Liquibase changelogs. Down migrations (`.down.sql` files) aren't linted.

It never connects to a database. It works from the migration files alone, so it can report a problem that doesn't happen and miss one that does.

Findings are printed as text. The GitHub Action posts them as review comments on the pull request. It also writes a SARIF report that you can upload to GitHub Code Scanning.

## Quick start

### GitHub Action

Copy this to `.github/workflows/migration-lint.yml`:
