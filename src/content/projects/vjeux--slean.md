---
repo: "vjeux/slean"
name: "slean"
description: "A fast, Lean 4-compatible implementation in Rust (experimental)"
readmeQualityOk: true
url: "https://github.com/vjeux/slean"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 41
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-08T06:51:51Z"
lastCommitAt: "2026-12-11T19:58:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 33
maintainers: ["vjeux"]
openGraphImageUrl: "https://opengraph.githubassets.com/853afbbb1e4bd826998c1a153a397ff958f25b7fe88e1c5f85a43977adc4a591/vjeux/slean"
---

# slean

A fast implementation of [Lean 4](https://github.com/leanprover/lean4) in Rust, built to be compatible with the latest Lean release (currently v4.36.0).

**Status: started in December 2026. Nothing works yet, and anything can change at any time.**

## Why

Profiling real Lean projects shows that most build time goes to work that does not need to happen, and that every part of the pipeline has a lot of slack.

| Where the time goes in a 38,409-file formalization (85 CPU-hours) | Share |
|---|--:|
| Importing: mapping .olean files and rebuilding indexes, in every process | 42% |
| Type class resolution | 19.5% |
| Tactics | 11.5% |
| Writing .olean files | 8.5% |
| Interpreting library tactics | 6.6% |
