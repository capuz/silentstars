---
repo: "CoreyKaylor/diffbandit.nvim"
name: "diffbandit.nvim"
description: "A Neovim diff viewer that preserves each document’s natural shape and line numbers, using connector gutters to map changes without inline diff noise."
readmeQualityOk: true
url: "https://github.com/CoreyKaylor/diffbandit.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
stars: 387
forks: 14
openIssues: 0
closedIssues: 42
watchers: 1
contributors: 9
recentReleases: 4
createdAt: "2026-06-15T20:25:56Z"
lastCommitAt: "2026-12-28T13:34:01Z"
lastReleaseAt: "2026-12-27T19:37:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 30
maintainers: ["CoreyKaylor", "mawkler", "ranjithshegde"]
openGraphImageUrl: "https://opengraph.githubassets.com/02fe28e3144581b108a0e5b0061649738edf95f5610c46a5a05032509e9e7604/CoreyKaylor/diffbandit.nvim"
---

DiffBandit is a Neovim diff viewer built around a more natural comparison
model: the source document keeps its original shape and line numbers, the
destination document keeps its own shape and line numbers, and a compact
connector gutter draws the relationship between them.

Instead of inserting visual diff noise into either document or stretching rows
to force alignment, DiffBandit preserves each side as the editor would normally
show it. The middle gutter carries the explanation: additions, deletions,
changes, scroll-clipped regions, and merge relationships are routed between the
documents without distorting either one.
