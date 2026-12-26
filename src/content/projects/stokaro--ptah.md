---
repo: "stokaro/ptah"
name: "ptah"
description: "Modern declarative database change management for schemas, migrations, data, and persistent inference state"
readmeQualityOk: true
url: "https://github.com/stokaro/ptah"
homepage: "https://ptah.run"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["database", "database-migrations", "database-schema", "database-tools", "mariadb", "migration-tool", "mysql", "sqlite", "clickhouse", "schema-migration"]
stars: 24
forks: 7
openIssues: 1781
closedIssues: 2281
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-06-01T23:22:06Z"
lastCommitAt: "2026-12-26T11:20:20Z"
lastReleaseAt: "2026-09-22T21:57:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 63
maintainers: ["renovate[bot]", "denisvmedia", "ptah-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f5aed81400fc13c69ac8ba01309b7b52e6518a93bd715e37f680841e84a4404/stokaro/ptah"
discussionCount: 2
postedAt: "2026-11-17T12:29:50.936Z"
---

&nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;
  &nbsp;&nbsp;

Ptah manages database change across schemas and persistent inference state. For
schemas, it compares a desired schema with a live database and either writes
versioned migrations or applies an approved plan directly. For inference state,
it builds a candidate generation beside the active one, calls an external
embedding endpoint, verifies the result, and switches consumers with a rollback
path. Ptah is pronounced **puh-TAH** (/pəˈtɑː/).

The command-line interface runs without a Go toolchain, and the same planning
components are available as Go packages.

## Schema changes

Both workflows use the same comparison and planning model. The difference is
whether SQL becomes a reviewed artifact in version control before it runs.

## Persistent inference state

Ptah orchestrates the migration; it does not run inference. It reads source
rows, calls the external endpoint, and writes the candidate generation itself,
leaving the active generation untouched until verification and cutover.
