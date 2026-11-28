---
repo: "djouallah/dax-sql"
name: "dax-sql"
description: "A DAX to SQL compiler for Tabular (TMSL) semantic models"
readmeQualityOk: true
url: "https://github.com/djouallah/dax-sql"
homepage: "https://djouallah.github.io/dax-sql/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
stars: 7
forks: 0
openIssues: 0
closedIssues: 38
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-10-09T08:41:17Z"
lastCommitAt: "2026-11-28T12:13:05Z"
lastReleaseAt: "2026-11-28T10:43:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 60
maintainers: ["djouallah", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2cbf67f968b46f3c95e5b91b6ea72a184be26f66e978a88f9c644198ec6bbdd0/djouallah/dax-sql"
---

# dax-sql

Initially written by [N.S. Devaraj](https://github.com/nsdevaraj).

Compiles a DAX or SQL query over a semantic model to one DuckDB SQL `SELECT`. No dependencies. `npm install dax-sql`; API, example and everything it does in [DESIGN.md](https://github.com/djouallah/dax-sql/blob/HEAD/DESIGN.md); anything not there is not implemented.

DAX is tested against Power BI's answers ([conformance/](https://github.com/djouallah/dax-sql/blob/HEAD/conformance/README.md)), SQL too, Apache Ossie's compliance cases among it; blanks are DAX's in SQL too (`NULL + 1` is 1, a NULL key meets a NULL key), as Power BI answers. Errors: `SYNTAX`, `SEMANTIC`, `UNSUPPORTED`, `INPUT`; `CATALOG` for semantic views. The API is a strict [contract](https://github.com/djouallah/dax-sql/blob/HEAD/DESIGN.md#contract); the SQL it writes is not, and keeps getting better.
