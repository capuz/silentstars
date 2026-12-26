---
repo: "lazy-fortran/fortfront"
name: "fortfront"
description: "Core analysis frontend for lazy fortran - lexer, parser, semantic analysis, AST operations"
readmeQualityOk: true
url: "https://github.com/lazy-fortran/fortfront"
language: "Fortran"
languages: ["Fortran"]
languagePcts: [88]
stars: 10
forks: 0
openIssues: 31
closedIssues: 1806
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2025-07-29T11:21:10Z"
lastCommitAt: "2026-12-26T11:59:54Z"
lastReleaseAt: "2026-11-14T15:42:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 99
undervaluedScore: 75
maintainers: ["krystophny"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8050b1320de24b400eea750834ddb79168630aaa6e9989fccdcbaeae973d07f/lazy-fortran/fortfront"
---

# FortFront

> **Note**: This project is experimental. The main implementation of a Fortran variant for "lazy" developers is now in [LFortran](https://github.com/lfortran/lfortran) via its interactive mode and planned `infer` mode.

A Fortran frontend that transforms Lazy Fortran to standard-conforming
Fortran and exposes AST/tooling APIs for downstream tools.

FortFront is not a complete compiler backend. It does not emit backend IR,
objects, or executables. Compiler work belongs in downstream drivers such as
[ffc](https://github.com/lazy-fortran/ffc), which consumes FortFront through
compiler-facing APIs and lowers the supported subset to native code.

## Features

- Pipeline of lexing, parsing, semantic analysis and standard Fortran emission
- Lazy Fortran to standard Fortran conversion with type inference
- Semantic checks such as duplicate local declarations, type/entity name
  collisions, assignments to named constants and mismatched closing construct
  names, while preserving legal shadowing
- CLI and library APIs for scripting, pipelines and embedding in other tools

Current limits:
