---
repo: "ynishi/arch-lint"
name: "arch-lint"
description: "Architecture linter for Rust: TOML-declared layer, scope and dependency rules, enforced in cargo test and CI"
readmeQualityOk: true
url: "https://github.com/ynishi/arch-lint"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["architecture", "cargo-subcommand", "clean-architecture", "linter", "rust", "static-analysis", "syn", "tree-sitter"]
stars: 9
forks: 0
openIssues: 2
closedIssues: 38
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2025-12-14T06:56:45Z"
lastCommitAt: "2026-12-17T11:27:35Z"
lastReleaseAt: "2026-12-08T09:33:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 78
maintainers: ["ynishi", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/88c8888ed0f58434d171ec6470761a9e305dc7f6b2c2e55767d718992b422b18/ynishi/arch-lint"
---

# arch-lint

Architecture linter for Rust projects and cross-language layer enforcement.

Documentation site: [ynishi.github.io/arch-lint](https://ynishi.github.io/arch-lint/)
(guides, the rule reference, and search).

## What it is

arch-lint catches the architectural mistake a PR review already caught once,
every time it happens again. Declare layering, scope, and dependency rules
in `arch-lint.toml` — no Rust code required — or write a custom `Rule` when
TOML is not enough. Rules run inside `cargo test` via `arch_lint::check!()`,
from the `cargo arch-lint` CLI, or embedded through the `Session` SDK. A
dual engine covers Rust (`syn`) today and other languages (Tree-sitter,
Kotlin first) for cross-language layering.
