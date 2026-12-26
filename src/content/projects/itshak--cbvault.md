---
repo: "itshak/cbvault"
name: "cbvault"
description: "Native Rust library and CLI for ChessBase CBH/2CBH databases, CTG opening books, CBV/CBZ archives, search and PGN export. MIT."
readmeQualityOk: true
url: "https://github.com/itshak/cbvault"
homepage: "https://forceply.com/libraries/cbvault"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["cbh", "cbv", "chess", "chess-database", "chessbase", "converter", "high-performance", "pgn", "rust", "cbz"]
stars: 8
forks: 2
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-09-27T14:41:18Z"
lastCommitAt: "2026-12-26T20:15:11Z"
lastReleaseAt: "2026-11-17T00:28:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 57
maintainers: ["itshak", "tuliovianna-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/b686c8f85e139411f5d9dcab0fc800b2c67b58f311cfac530fa8a5d49ee88a94/itshak/cbvault"
---

Native, read-only .cbh, .2cbh and .ctg · search · PGN export · parallel conversion · .cbv/.cbz extraction.

---

**Read native ChessBase databases and opening books without converting them.** cbvault is designed for chess software, opening explorers, research tools, batch-processing pipelines and anyone who needs to work with large ChessBase collections **without ChessBase itself**. It is an independent MIT-licensed project, not affiliated with ChessBase.

## Why cbvault?

| What you need | What cbvault provides |
|---|---|
| **Read existing databases** | Open classic **`.cbh`** and modern **`.2cbh`** file sets *in place*. Keep stable source game IDs; no imported copy or proprietary runtime required. |
| **Explore opening books** | Open **`.ctg`** books directly, probe positions and legal moves, inspect game/result/rating statistics and annotations, and verify complete books. |
