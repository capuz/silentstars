---
repo: "koxudaxi/heki"
name: "heki"
description: "A Python static checker for side effects, mutations, and the architecture rules you declare, across calls. Written in Rust."
readmeQualityOk: true
url: "https://github.com/koxudaxi/heki"
homepage: "https://heki.koxudaxi.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["checker", "cli", "lint", "linter", "lsp", "python", "semantic-analysis", "typing"]
stars: 7
forks: 0
openIssues: 247
closedIssues: 381
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T18:03:00Z"
lastCommitAt: "2026-12-05T19:38:48Z"
lastReleaseAt: "2026-11-23T23:52:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine", "under_pressure"]
healthScore: 92
undervaluedScore: 59
maintainers: ["koxudaxi", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/adb2b93e716be059aa2a88923778061f441249ce11b0d69c229fe7850bb8de6a/koxudaxi/heki"
fundingLinks: ["GITHUB:https://github.com/koxudaxi"]
---

# heki

heki (壁, Japanese for "wall") is a static checker for Python, written in Rust. It follows calls
across files to find shared state changed in place, database queries in loops, and blocking calls
in `async` code, and it enforces the boundaries your project declares. It runs alongside Ruff and
your type checker (mypy, Pyright, Pyrefly, or ty), and never runs your code. heki does not check types or style.

📚 [Documentation](https://heki.koxudaxi.dev/) · 🚀 [Getting started](https://heki.koxudaxi.dev/getting-started/) · 📏 [Rules](https://heki.koxudaxi.dev/rules/) · 📜 [Contracts](https://heki.koxudaxi.dev/configuration/#contracts) · 🤖 [Coding agents](https://heki.koxudaxi.dev/coding-agents/)
