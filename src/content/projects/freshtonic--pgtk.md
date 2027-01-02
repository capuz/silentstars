---
repo: "freshtonic/pgtk"
name: "pgtk"
description: "PostgreSQL's own understanding of SQL, as Rust libraries: a parser, catalog model and type checker that agree with the server, with no server."
readmeQualityOk: true
url: "https://github.com/freshtonic/pgtk"
homepage: "https://freshtonic.github.io/pgtk"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["database-tools", "developer-tools", "parser", "postgres", "postgresql", "rust", "sql", "sql-parser", "static-analysis", "type-checker"]
stars: 8
forks: 0
openIssues: 10
closedIssues: 114
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-14T04:03:53Z"
lastCommitAt: "2027-01-02T10:43:05Z"
lastReleaseAt: "2027-01-01T07:25:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 62
maintainers: ["freshtonic", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/30b3c3fb7215d1fc57384d516124303dabbad99b3631d317ee3c5b0dd9bb0125/freshtonic/pgtk"
---

**PostgreSQL's own understanding of SQL, as Rust libraries.**

[Website](https://freshtonic.github.io/pgtk/) · [Getting started](https://freshtonic.github.io/pgtk/docs/getting-started.html) ·
[Playground](https://freshtonic.github.io/pgtk-playground/) ·
[Announcement](https://underspecified.dev/posts/announcing-pgtk-sql.html)

pgtk parses SQL by the rules of PostgreSQL's own grammar. It knows the database the way the system
catalog knows it. It finds the type of each expression, the columns of each result and the error of
each bad statement, the way the server finds them. And it does all of this in your process, with no
server and no network round trip.

```text
            ┌────────────┐
  SQL ────▶ │  pgtk-sql  │──── Statement ────┐
            └────────────┘                   ▼
                                     ┌───────────────┐
                                     │ pgtk-analyze  │──▶ types, columns, errors
                                     └───────────────┘
            ┌──────────────┐                 ▲
  server ─▶ │ pgtk-catalog │──── Catalog ────┘
            └──────────────┘
```
