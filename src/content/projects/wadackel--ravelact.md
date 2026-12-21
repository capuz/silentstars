---
repo: "wadackel/ravelact"
name: "ravelact"
description: "ravelact is a standalone GitHub Actions estate-analysis CLI for reading, tracing, and untangling complex workflow graphs."
readmeQualityOk: true
url: "https://github.com/wadackel/ravelact"
homepage: "https://crates.io/crates/ravelact"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["analyzer", "cli", "github-actions", "refactoring"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 50
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-08T15:42:05Z"
lastCommitAt: "2026-12-21T11:01:05Z"
lastReleaseAt: "2026-05-31T06:21:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 46
maintainers: ["wadackel"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4c1f065e40e792c60ffccd0d90bb882f6f9d714a1d0b6c184325748dda24575/wadackel/ravelact"
fundingLinks: ["GITHUB:https://github.com/wadackel"]
---

# ravelact

`ravelact` is a standalone GitHub Actions estate-analysis CLI for reading, tracing, and untangling complex workflow graphs. The name combines `ravel` (to follow and untangle a complicated structure) with `act` (the GitHub Actions domain).

It builds an IR from `.github/workflows/*.{yml,yaml}` and any `action.{yml,yaml}` in the repository, then turns that map into practical answers: what runs from a trigger, who calls a reusable workflow or local action, what a PR diff impacts, which declarations are orphaned, and where wiring, permissions, secrets, or refactor opportunities need attention.

> **Note**
>
> `ravelact` runs offline against the local repository — no GitHub API calls and no token is required. Local-action discovery prunes derived / VCS-internal directories at any depth: `.git`, `target`, `node_modules`.
