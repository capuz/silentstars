---
repo: "superlucky84/fp-pack"
name: "fp-pack"
description: "A functional toolkit focused on type-safe pipelines, not FP dogma, for JavaScript and TypeScript."
readmeQualityOk: true
url: "https://github.com/superlucky84/fp-pack"
homepage: "https://superlucky84.github.io/fp-pack/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["functional-programming", "pipe", "pipeline", "type-inference", "type-safety", "typescript", "utility-library", "fp-toolkit"]
stars: 114
forks: 9
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-16T16:43:30Z"
lastCommitAt: "2026-12-24T10:49:24Z"
lastReleaseAt: "2026-01-07T15:27:29Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 88
undervaluedScore: 44
maintainers: ["claude", "superlucky84"]
openGraphImageUrl: "https://opengraph.githubassets.com/f291f39db0df185e200ce598e585322ae2f50b8f8009d244d87ce9f228925f5f/superlucky84/fp-pack"
---

# fp-pack

  **Typed error pipelines for TypeScript, written as plain functions.**

A step returns its value, or `SideEffect.of(...)` when it fails. The pipe stops at the first
failure, and the result type lists every failure that can happen. A value that succeeds is
never wrapped.
