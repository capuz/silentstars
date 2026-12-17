---
repo: "partiql/partiql-lang-rust"
name: "partiql-lang-rust"
description: "PartiQL libraries and tools in Rust."
readmeQualityOk: true
url: "https://github.com/partiql/partiql-lang-rust"
homepage: "https://partiql.org/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["query", "sql", "rust"]
stars: 77
forks: 15
openIssues: 129
closedIssues: 114
watchers: 11
contributors: 20
recentReleases: 0
createdAt: "2021-04-20T20:09:49Z"
lastCommitAt: "2026-12-17T22:59:27Z"
lastReleaseAt: "2024-04-12T18:54:55Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 47
maintainers: ["am357", "XuechunHHH", "johnedquinn"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc47834b452b87e8c5d2161ee3c4a35b4b00024679ff57f333c8c0f1497b2cba/partiql/partiql-lang-rust"
---

# PartiQL Rust

A Rust implementation of [PartiQL][partiql], a SQL-compatible query language that also works with
nested and semi-structured data.

The conformance badges count the PartiQL conformance suite and part of the extended test data, which covers behavior
beyond the specification (see [Extended Tests](https://github.com/partiql/partiql-lang-rust/blob/HEAD/partiql-conformance-tests/README.md#extended-tests)).

```sql
SELECT e.name, p.title
FROM employees AS e, e.projects AS p
WHERE p.status = 'active'
```

> **Status:** these crates are experimental and under active development. APIs may change
> between releases.

## Try PartiQL

- **In your browser:** the [PartiQL Playground][playground] runs queries with nothing to install.
- **Learn the language:** [partiql.org][partiql] has the specification, tutorials, and docs.
- **On your machine:** install [`pqlite`](#pqlite), the command-line shell built from this repository.
