---
repo: "bytebase/omni"
name: "omni"
description: "SQL language infrastructure for multiple database engines"
readmeQualityOk: true
url: "https://github.com/bytebase/omni"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 22
forks: 12
openIssues: 17
closedIssues: 8
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-03-13T02:59:55Z"
lastCommitAt: "2026-12-29T12:02:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 52
maintainers: ["rebelice", "d-bytebase", "tianzhou"]
openGraphImageUrl: "https://opengraph.githubassets.com/13f041e71c510682f0580006711e242c89f82675bdeaf68d882505dc01a74ca6/bytebase/omni"
---

# Omni

SQL toolchain for multiple database engines. Each engine provides a parser, AST, and additional components such as catalog simulation and semantic analysis -- all in pure Go with zero dependencies.

## Features

- **Zero dependencies** -- pure Go, no CGo, no generated code at runtime
- **Full AST** -- every parsed statement produces a complete abstract syntax tree
- **Position tracking** -- every AST node carries byte-offset location info
- **Beyond parsing** -- catalog simulation, DDL semantic analysis, and more per engine

## Engines

Every engine lives in its own top-level directory and follows the same shape: `ast/` holds the node types, `parser/` the hand-written recursive descent parser, and further packages add capabilities on top. ClickHouse keeps its node types in `parser/`. The table lists the packages each engine ships today.
