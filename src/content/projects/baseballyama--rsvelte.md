---
repo: "baseballyama/rsvelte"
name: "rsvelte"
description: "Rust-powered Svelte ecosystem"
readmeQualityOk: true
url: "https://github.com/baseballyama/rsvelte"
homepage: "https://baseballyama.github.io/rsvelte/"
language: "Rust"
languages: ["Rust", "Svelte"]
languagePcts: [45, 32]
topics: ["compiler", "formatter", "language-server", "linter", "svelte", "svelte3", "svelte5", "sveltejs"]
stars: 344
forks: 23
openIssues: 23
closedIssues: 1648
watchers: 2
contributors: 15
recentReleases: 0
createdAt: "2026-01-04T00:35:25Z"
lastCommitAt: "2026-12-29T17:00:40Z"
lastReleaseAt: "2026-05-30T11:18:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 38
maintainers: ["baseballyama", "renovate[bot]", "rsvelte-site-updater[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bfbcef938d11b4fac6ae077a48bc7cc46146a73c70d191c54c687a2c2ad44f2e/baseballyama/rsvelte"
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
