---
repo: "kumagi/tinylamb"
name: "tinylamb"
description: "Sample implementation of RDBMS."
readmeQualityOk: true
url: "https://github.com/kumagi/tinylamb"
language: "Lean"
languages: ["Lean", "C++"]
languagePcts: [52, 46]
stars: 25
forks: 2
openIssues: 445
closedIssues: 57
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2019-10-02T14:24:27Z"
lastCommitAt: "2026-12-10T13:40:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 79
undervaluedScore: 50
maintainers: ["kumagi"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a3e4a1a3a4c5eed5aa5ffe376820ba7ed528ccdbad7e6e695f1cd0a64d675fc/kumagi/tinylamb"
---

tinylamb
===========

A simple implementation of an RDBMS.

SQL frontend
============

The `tinylamb` executable reads a SQL script from standard input. Statements
outside explicit transaction blocks run in one implicit transaction; scripts
that use explicit `BEGIN`/`COMMIT`/`ROLLBACK` run multiple transactions,
`ROLLBACK` discards buffered output from the rolled-back block, and an unclosed
`BEGIN` at EOF is rolled back with exit status 1. The pinned GoogleSQL parser
produces its parser AST, a visitor converts that tree directly to tinylamb
expressions and relational query nodes, and the resulting plan is executed by
tinylamb.

```console
cmake -S . -B build
cmake --build build -j
printf 'CREATE TABLE t (k INT64, v VARCHAR); INSERT INTO t VALUES (1, %s);\nSELECT * FROM t WHERE k = 1;\n' "'hello'" | ./build/tinylamb /tmp/demo.db
```

`tinylamb` creates the database file on first use; it bootstraps only the
catalog, so create your tables with DDL before querying.
