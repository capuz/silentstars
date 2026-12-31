---
repo: "culpritsql/blood-mssql"
name: "blood-mssql"
description: "SQL Server driver written in pure Blood. TDS 8.0, streaming queries, bulk copy and formally verified protocol properties."
readmeQualityOk: true
url: "https://github.com/culpritsql/blood-mssql"
language: "SMT"
languages: ["SMT"]
languagePcts: [94]
topics: ["blood", "blood-lang", "database-driver", "formal-verification", "mssql", "sql-server", "tds", "tds-protocol"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-31T08:19:26Z"
lastCommitAt: "2026-12-31T11:24:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 12
maintainers: ["cristipufu"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a72250ee9c6fefa808f97736c0ebd0d5440000f3a8b8d9c9edae47f1eec4c83/culpritsql/blood-mssql"
---

**Native TDS 8.0 in pure Blood.** Stream rows, call stored procedures and bulk-load data. The connection has one owner, even when a query is cancelled.

**Install `mssql`** in a new Blood app. [Setup and compatibility](https://github.com/culpritsql/blood-mssql/blob/HEAD/docs/getting-started.md#install)

```sh
blood pkg add tls --caps Fs
blood pkg add tls.io --caps Fs,Net
blood pkg add \
  github:culpritsql/blood-mssql \
  --path mssql --branch main \
  --caps Clock,Fs,Net,Random
```

**Run a query** with your [connection settings](https://github.com/culpritsql/blood-mssql/blob/HEAD/docs/getting-started.md#connect). [Full example](https://github.com/culpritsql/blood-mssql/blob/HEAD/examples/query.blood)

```blood
let c = mssql.connect(config)?
defer c.close()

let result = c.query(
    "SELECT @P1 AS number",
    [.Int(42)],
)?
```
