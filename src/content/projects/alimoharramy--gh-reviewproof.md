---
repo: "AliMoharramy/gh-reviewproof"
name: "gh-reviewproof"
description: "Read-only GitHub CLI tool providing deterministic, verifiable structural evidence for pull request reviews, developers, and AI coding agents."
readmeQualityOk: true
url: "https://github.com/AliMoharramy/gh-reviewproof"
language: "Go"
languages: ["Go"]
languagePcts: [88]
topics: ["ai-agents", "cli", "code-review", "coding-agents", "developer-productivity", "developer-tools", "github-api", "github-cli", "github-cli-extension", "golang"]
stars: 6
forks: 0
openIssues: 20
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-26T14:12:29Z"
lastCommitAt: "2026-12-14T06:53:53Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 82
undervaluedScore: 40
maintainers: ["AliMoharramy"]
openGraphImageUrl: "https://opengraph.githubassets.com/a24d454ad61cae867a1516d6a0942998e272605f025e4988494e899bd0d2c9ec/AliMoharramy/gh-reviewproof"
---

# ReviewProof

**Traceable structural evidence for GitHub pull request reviews.**

ReviewProof is an open-source, read-only CLI written in Go for developers, maintainers, and AI coding agents. It correlates original pull request review anchors with changes between immutable Git commits and reports the structural facts, provenance, coverage, and uncertainty behind each observation.

> **Development preview.** The integrated CLI and its offline regression suite are implemented. Authenticated live validation has not yet passed; an offline-reproduced report-mapping defect has been corrected and is awaiting a live rerun. No installable release or verified extension installation is available. See [current project status](https://github.com/AliMoharramy/gh-reviewproof/blob/HEAD/docs/STATUS.md).

## Why ReviewProof?

A resolved review thread, an outdated comment, and a changed line are different facts. None proves that the underlying feedback was addressed. ReviewProof helps inspect these facts separately, using GitHub REST and GraphQL observations and locally verified immutable evidence instead of inferring correctness from thread state.
