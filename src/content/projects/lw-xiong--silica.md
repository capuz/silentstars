---
repo: "lw-xiong/Silica"
name: "Silica"
description: "Native Rust/GPUI knowledge base - migrateable from Obsidian"
readmeQualityOk: true
url: "https://github.com/lw-xiong/Silica"
homepage: "https://lw-xiong.github.io/Silica/"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 31
forks: 3
openIssues: 3
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-10-31T11:55:02Z"
lastCommitAt: "2026-12-18T05:45:50Z"
lastReleaseAt: "2026-11-28T18:33:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 48
maintainers: ["lw-xiong", "krishnadi-pangawira"]
openGraphImageUrl: "https://opengraph.githubassets.com/79a38c01c53a9c9837e10b3707f9142462816da40bafa0711bf340da985a50c4/lw-xiong/Silica"
---

Silica is a native desktop knowledge base written in Rust on GPUI. It opens an Obsidian vault exactly as it sits on disk: the same `.obsidian` configuration, the same Markdown dialect, the same `.canvas` and `.base` files. Nothing is imported or converted, and the vault folder is the only source of truth. Silica is an independent, clean-room implementation and is not affiliated with Obsidian.

## Status

Reader and writer are substantially complete. All five development phases have landed, including phase 5 (plugins). `silica-markdown` parses CommonMark (all 652 spec examples) plus the GitHub extensions Obsidian uses into a single spanned tree with byte spans, and renders reading-view HTML that matches Obsidian on 1,008 of 1,009 corpus notes.
