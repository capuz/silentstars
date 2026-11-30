---
repo: "argumentcomputer/LSpec"
name: "LSpec"
description: "A Testing Framework for Lean"
readmeQualityOk: true
url: "https://github.com/argumentcomputer/LSpec"
language: "Lean"
languages: ["Lean"]
languagePcts: [97]
stars: 86
forks: 18
openIssues: 1
closedIssues: 17
watchers: 6
contributors: 17
recentReleases: 0
createdAt: "2022-05-12T20:09:28Z"
lastCommitAt: "2026-11-30T15:19:51Z"
lastReleaseAt: "2024-10-10T12:16:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 30
maintainers: ["samuelburnham", "argument-ci-bot[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d882065d5ea2591d13fb0dc3e6a52681a2df6f0b2d1cad8bcdaee847f85afd6f/argumentcomputer/LSpec"
---

# LSpec

A lightweight, **Bool-based**, **parallel-first**, **formally verified** testing framework for Lean 4 with zero external dependencies.

LSpec combines ideas from:
- **[Hspec](https://hspec.github.io/)**: ergonomic `SpecM` `do`-block DSL (`describe`, `context`, `it`, `prop`, `shouldBe`, `beforeAll`, `parallel`, `sequential`, `xit`/`pending`)
- **[nest-core](https://github.com/hargoniX/nest-core)**: `TestTree` IR, extensible `IsTest` typeclass, pluggable `TestProcessor`s, and scoped resources
- **[nest-unit](https://github.com/hargoniX/nest-unit)**: `AssertM` monad with compile-time source locations (`file:line:col`) via `pos%`
- **[nest-slimcheck](https://github.com/hargoniX/nest-slimcheck)**: per-test deterministic seeds always printed for reproducible property-test failures
