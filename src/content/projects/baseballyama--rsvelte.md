---
repo: "baseballyama/rsvelte"
name: "rsvelte"
description: "Rust-powered Svelte ecosystem"
readmeQualityOk: true
url: "https://github.com/baseballyama/rsvelte"
homepage: "https://baseballyama.github.io/rsvelte/"
language: "Rust"
languages: ["Rust", "Svelte"]
languagePcts: [44, 33]
topics: ["compiler", "formatter", "language-server", "linter", "svelte", "svelte3", "svelte5", "sveltejs"]
stars: 340
forks: 21
openIssues: 46
closedIssues: 1564
watchers: 2
contributors: 15
recentReleases: 0
createdAt: "2026-01-04T00:35:25Z"
lastCommitAt: "2026-12-27T16:45:17Z"
lastReleaseAt: "2026-05-30T11:18:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 37
maintainers: ["baseballyama", "github-actions[bot]", "rsvelte-site-updater[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd1de3629d2a344c01c081105d7898cd7aba2af6b63de781238d354790cf2615/baseballyama/rsvelte"
---

# rsvelte (experimental)

A native toolchain for Svelte 5, written in Rust: compile, lint, format and type check. It reads each
file once and keeps immutable trees and a database of facts derived from them. A task computes
only what it needs, one file per thread.

## Speed

| Task         | Compared with                              | Their time | rsvelte |    Speed | Peak memory, theirs → rsvelte |
| ------------ | ------------------------------------------ | ---------: | ------: | -------: | ----------------------------: |
| Lint         | ESLint, 1 thread (its default)             |    22.81 s | 0.059 s | **390×** |                652 MB → 26 MB |
|              | ESLint, `--concurrency=auto`               |     7.05 s | 0.059 s | **120×** |               4.34 GB → 26 MB |
| Format check | prettier                                   |    11.53 s | 0.015 s | **770×** |                319 MB → 13 MB |
|              | oxfmt                                      |    0.061 s | 0.015 s | **4.1×** |                145 MB → 13 MB |
|              | tidy                                       |    0.021 s | 0.015 s | **1.4×** |                 17 MB → 13 MB |
