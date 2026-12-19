---
repo: "Rioh1118/obs-shogi"
name: "obs-shogi"
description: "A shogi GUI that makes your folder of game records the place you study in. Supports KIF / KI2 / CSA, with analysis using USI engines. Windows / macOS / Linux"
originalDescription: "棋譜のフォルダを、そのまま研究の場所にする将棋 GUI。KIF / KI2 / CSA 対応、USI エンジンで検討。Windows / macOS / Linux"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/Rioh1118/obs-shogi"
homepage: "https://obs-shogi.com/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [58, 29]
topics: ["csa", "desktop-app", "kif", "kifu", "shogi", "tauri", "usi", "yaneuraou", "shogi-gui"]
stars: 8
forks: 0
openIssues: 113
closedIssues: 450
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-05-24T00:50:13Z"
lastCommitAt: "2026-12-19T16:24:54Z"
lastReleaseAt: "2026-09-12T11:35:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 75
maintainers: ["Rioh1118", "riohatta-lgtm"]
openGraphImageUrl: "https://opengraph.githubassets.com/be2ad3bec1275c25df8f6c9bd5ca0d771c696db8295f73145253642dbd013f5f/Rioh1118/obs-shogi"
discussionCount: 0
---

# ObsShogi

**A shogi GUI that makes your folder of game records the place you study in**

Windows / macOS / Linux

**[Official site](https://obs-shogi.com/)** ・ **[User guide](https://obs-shogi.com/guide/)** ・ [Download](https://obs-shogi.com/download/) ・ [FAQ](https://obs-shogi.com/faq/)

Select one folder, and all the game records under it are listed in a tree.
Move between folders organized by opening type or by tournament, open records, study them, and add to them.
Records are plain files, so they work with editors, Git, and sync services too.

For detailed instructions on installation and use, see the [guide](https://obs-shogi.com/guide/) on the official site.

> **Note**
>
> This is a Beta version. It rewrites record files directly, so back up important records before using it.

## Features

### Manage records by folder

Create, rename, move, and delete records and folders from the tree.
Even when files are added or moved outside the app, the tree and the search index catch up.

Supported read/write formats are KIF / KI2 / CSA / JKF. You can also start a new record from SFEN or from a position set up on the board.
