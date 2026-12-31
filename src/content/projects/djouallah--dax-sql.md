---
repo: "djouallah/dax-sql"
name: "dax-sql"
description: "A DAX to SQL compiler for Tabular (TMSL) semantic models"
readmeQualityOk: true
url: "https://github.com/djouallah/dax-sql"
homepage: "https://djouallah.github.io/dax-sql/"
language: "DAX"
languages: ["DAX", "JavaScript"]
languagePcts: [52, 47]
stars: 9
forks: 4
openIssues: 0
closedIssues: 71
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-10-09T08:41:17Z"
lastCommitAt: "2026-12-30T11:09:31Z"
lastReleaseAt: "2026-11-28T10:43:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 64
maintainers: ["djouallah", "savoy9", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed9e2517b883ee0ab3da8b17d846de26c15e437025bf0f22c0623c09c6475520/djouallah/dax-sql"
---

# dax-sql

Compiles a DAX or SQL query over a semantic model to one SQL `SELECT` for DuckDB, Polars, T-SQL (Fabric) or Spark SQL (LakeSail Sail). No dependencies. `npm install dax-sql`; API, example and everything it does in [DESIGN.md](https://github.com/djouallah/dax-sql/blob/HEAD/DESIGN.md); anything not there is not implemented.

## Compiler behavior

Each expression follows its own language, even in a mixed model. Adding a DAX measure does not change how an Ossie SQL field is evaluated.

- **Ossie SQL expressions** follow Ossie SQL semantics: `NULL - 1` is `NULL`.
- **DAX expressions** follow Power BI semantics: `BLANK() - 1` is `-1`, blank × 2 = blank, blank = 0 is true.
- **Surrounding SQL queries** use SQL conventions: `GROUPING()` returns `0` for detail rows and `1` when the column is rolled up.
