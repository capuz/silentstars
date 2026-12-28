---
repo: "metascriptlang/compiler"
name: "compiler"
description: "Self-hosted compiler for MetaScript: TypeScript-shaped syntax, native C and JavaScript backends, deterministic reference-counted memory"
readmeQualityOk: true
url: "https://github.com/metascriptlang/compiler"
homepage: "https://metascriptlang.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["actor-model", "c", "compiler", "javascript", "programming-language", "reference-counting", "self-hosted", "systems-programming", "typescript", "webassembly"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-07T15:50:28Z"
lastCommitAt: "2026-12-28T13:14:11Z"
lastReleaseAt: "2026-04-21T17:36:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 71
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/5cad1b047a1bca639ce652f298b0efc510d3877cd47f721f8d6513b68c571b5d/metascriptlang/compiler"
---

# MetaScript

**TypeScript-shaped syntax. Native binaries. Deterministic memory.**

MetaScript is a statically typed language that compiles to C, and secondarily to JavaScript. It is built for systems work: servers, game logic, tooling, wasm. Memory is reference-counted with a cycle collector, and the retain/release points are decided at compile time by a lifecycle analysis, so there is no garbage collector and no pause.

This repository is the self-hosted compiler. The compiler, its test runner, its formatter, its language server and its package manager are written in MetaScript, and each build of `msc` is produced by the previous release.
