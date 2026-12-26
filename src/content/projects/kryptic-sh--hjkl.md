---
repo: "kryptic-sh/hjkl"
name: "hjkl"
description: "Vim engine, rope buffer and modal editor in Rust. The base for vim-modal terminal apps."
readmeQualityOk: true
url: "https://github.com/kryptic-sh/hjkl"
homepage: "https://hjkl.kryptic.sh/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 9
forks: 0
openIssues: 14
closedIssues: 252
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-04-25T16:05:01Z"
lastCommitAt: "2026-12-26T12:02:16Z"
lastReleaseAt: "2026-05-02T22:30:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 96
undervaluedScore: 60
maintainers: ["mxaddict", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc951e9f6263203be7606f001ac112feefa1baa6e315930641bdd7b1ef65b121/kryptic-sh/hjkl"
fundingLinks: ["GITHUB:https://github.com/mxaddict", "KO_FI:https://ko-fi.com/mxaddict"]
---

# hjkl

Vim engine, rope buffer, and modal editor primitives for building vim-modal
terminal apps in Rust.

Extracted from [sqeel](https://github.com/kryptic-sh/sqeel) for reuse across the
kryptic-sh stack and the standalone [`hjkl`](https://github.com/kryptic-sh/hjkl/blob/HEAD/apps/hjkl) binary. Crates published
from this workspace are consumed by
[sqeel](https://github.com/kryptic-sh/sqeel),
[buffr](https://github.com/kryptic-sh/buffr),
[inbx](https://github.com/kryptic-sh/inbx),
[hodl](https://github.com/kryptic-sh/hodl),
[hrdr](https://github.com/kryptic-sh/hrdr),
[tikr](https://github.com/kryptic-sh/tikr),
[gpur](https://github.com/kryptic-sh/gpur), and
[pikr](https://github.com/kryptic-sh/pikr).

## Status

Pre-1.0 and moving. Working today: full LSP client (diagnostics, goto, hover,
completion, code actions, rename, format), window splits, tabs, multi-buffer
editing, fuzzy file/buffer/grep pickers, tree-sitter highlighting, folds,
tmux-navigator handoff, mouse scroll, line numbers, and a consumer-agnostic
picker `PreviewHighlighter` trait.
