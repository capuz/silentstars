---
repo: "forge-ci/soldr"
name: "soldr"
description: "Soldr makes Rust Tools appear instantly, caching makes build finish instantly. Powered by crgx and zccache"
readmeQualityOk: true
url: "https://github.com/forge-ci/soldr"
homepage: "https://forge-ci.github.io/soldr/"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["build-cache", "cargo", "ci", "compiler-cache", "rust", "toolchain", "zccache"]
stars: 19
forks: 5
openIssues: 234
closedIssues: 2026
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-04-13T01:24:52Z"
lastCommitAt: "2026-12-29T00:16:15Z"
lastReleaseAt: "2026-04-19T22:30:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 57
maintainers: ["zackees"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b862cbcf500f2003cb2ebe69013afc01fe98854a333f5d1c7881613fe86ad1b/forge-ci/soldr"
---

# Soldr / Rust

*Beta software, please pin*

*A tool to download rust tool sets and aggressive cache your build. **2× faster cross-PR builds** via content-addressed caching that swatinem's per-key cache cannot share. GH and local builds. Just add soldr before all your build commands.*

## Performance

*[performance details](https://zackees.github.io/soldr/)*

Cold builds are a wash; clean-target reconstruction from a warm compiler cache and cross-worktree sharing are where soldr's wrapper architecture pays off. The worktree/parent-child share bar is a sibling checkout with an external target dir. Published runs before soldr#4919 recompiled 4 of 35 Rust units (5 of 43 with C) because generated `OUT_DIR` sources were not remapped ([forge-ci/zccache#2359](https://github.com/forge-ci/zccache/issues/2359)); since then the cell is gated to hit every unit. See [PERF.md](https://github.com/forge-ci/soldr/blob/HEAD/PERF.md#scenarios). The README chart's clean-target row intentionally deletes `target/`; it does not claim Cargo's intact-target freshness fast path. Full historical trend + interactive view: [zackees.github.io/soldr](https://zackees.github.io/soldr/).
