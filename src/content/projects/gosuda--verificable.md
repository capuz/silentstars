---
repo: "gosuda/verificable"
name: "verificable"
description: "Zero-config Rust contract verification for AI agents, powered by Lean 4."
readmeQualityOk: true
url: "https://github.com/gosuda/verificable"
language: "Rust"
languages: ["Rust"]
languagePcts: [68]
stars: 5
forks: 0
openIssues: 8
closedIssues: 0
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2026-12-28T08:51:39Z"
lastCommitAt: "2026-12-29T05:35:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 38
maintainers: ["DPS0340"]
openGraphImageUrl: "https://opengraph.githubassets.com/63217b599cbec0892c2f5411bc94407cbd21b07d850d20f3b21ad4dd5bdb7e9a/gosuda/verificable"
---

# Verificable

**Write contracts in Rust. Check the proofs with Lean 4.**

Give your agent a Rust project or file. The agent scans individual files,
selects supported functions and methods, and checks panic freedom or the
contracts you write. Verificable reports the selected scope, Lean theorems,
goals, axioms and kernel replay results. Standalone checks need no handwritten
Lean or project settings.

## Why Verificable?

[`cargo hax into lean`](https://pereq.dev/hax/manual/lean/tutorial/panic-freedom/)
extracts Rust and its contracts into a Lean project with proof obligations.
You still need to prove them by hand or with automation.
Use hax directly for complex crates or custom proofs.

For a [supported file](#scope-and-trust), `cargo verificable packet.rs`
runs hax and Vermilion's `vrml`, audits the expected theorems and their
axioms, and reports success only after Lean's kernel replays the proofs.
Distinct exit codes let an agent tell open goals from invalid input, tool
failures and timeouts.
