---
repo: "reylosql/kyber"
name: "kyber"
description: "An in-database reactivity engine & extension for live queries in Postgres"
readmeQualityOk: true
url: "https://github.com/reylosql/kyber"
homepage: "https://kybersql.com"
language: "TypeScript"
languages: ["TypeScript", "C"]
languagePcts: [58, 27]
topics: ["backend", "postgresql", "reactivity"]
stars: 349
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-02T07:50:31Z"
lastCommitAt: "2026-12-15T23:39:04Z"
lastReleaseAt: "2026-12-15T04:33:27Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 22
maintainers: ["colinhacks"]
openGraphImageUrl: "https://opengraph.githubassets.com/961b6ba8ef4ad8e3ab6f7a02188ac9dc0e6939cebc116b761b0402cf16457c2e/reylosql/kyber"
---

Kyber is a Postgres extension designed to make any `SELECT` live, including joins, aggregates, CTEs, and window functions. Subscribe over ordinary SQL from any Postgres driver, or use the first-party TypeScript driver.

- ⚡ **No polling.** Postgres pushes updates on commit.
- 🎯 **Smart invalidation.** Kyber skips unrelated writes by tracking the rows and index ranges each query reads.
- 🌊 **Granular change streams.** Postgres sends only row-level edits on commit, not the full result.
- 🔐 **Row-level security.** Postgres applies each subscriber's access policies.
- 🌐 **Any language or driver.** Subscribe over plain SQL from any Postgres client.
- 🔌 **First-party TypeScript driver.** Use `kybersql` as a drop-in for postgres.js to add typed `.watch()` streams.

## How it works

Everything runs inside Postgres, with no sidecar or sync engine. A background worker decodes the write-ahead log, reruns affected queries as each subscriber's role, and sends row edits.
