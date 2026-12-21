---
repo: "a209m/Tovmek"
name: "Tovmek"
description: "Fast, zero-LLM, deterministic structural diff analyzer"
readmeQualityOk: true
url: "https://github.com/a209m/Tovmek"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["cli", "code-review", "diff", "git", "rust", "tree-sitter", "tui"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-12-19T09:55:42Z"
lastCommitAt: "2026-12-21T11:01:49Z"
lastReleaseAt: "2026-12-21T08:59:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["a209m"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad3b976ad9be1a0b3a8f16b9fd9e1f65f94cbe7eb4760df7c3c3a058b81e80ac/a209m/Tovmek"
---

> **Public Beta (`0.x`):** Early trial release — rules, CLI flags, and output formats may change before `v1.0`. False positives or rough edges? [Open an issue](https://github.com/a209m/Tovmek/issues).

`tovmek` is a fast, zero-LLM local diff checker for catching regressions in large git diffs — especially multi-file branches from coding agents — before they get committed or merged. Run it as a `pre-commit` gate (`tovmek check --staged`), pipe compact findings back into an agent (`tovmek --format prompt`), or browse hunks interactively with the optional `tovmek tui`.

It parses both sides of a diff with tree-sitter, collapses mechanical noise like lockfiles and docs, and flags diff-delta regressions that single-file linters miss: deleted test assertions, newly skipped tests, empty catch blocks, removed guards and auth decorators, added lint suppressions, production stubs, TLS/auth/CORS bypasses, SQL/command injection, CI gate weakening, and destructive SQL migrations.

Everything runs offline against your local `git` repo. There is no LLM, no background daemon, and no network call.
