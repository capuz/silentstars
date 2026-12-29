---
repo: "L4Ph/Novelty"
name: "Novelty"
description: "A simple web novel reader"
originalDescription: "シンプルなWeb小説リーダー"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/L4Ph/Novelty"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [59, 36]
topics: ["android", "kakuyomu", "narou", "novel", "nsh", "web-novel"]
stars: 34
forks: 7
openIssues: 1
closedIssues: 79
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-07-01T03:56:58Z"
lastCommitAt: "2026-12-29T17:48:03Z"
lastReleaseAt: "2025-07-08T13:26:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 60
maintainers: ["L4Ph"]
openGraphImageUrl: "https://opengraph.githubassets.com/d985d360463f9cb85b4fa150b454aa37c6cd8db938e36bb703c516563a716a13/L4Ph/Novelty"
fundingLinks: ["GITHUB:https://github.com/L4Ph"]
---

# Novelty

A vertical-text novel viewer designed from scratch for "小説家になろう" (Let's Become a Novelist) and "カクヨム" (Kakuyomu).

Offline-first, with vertical writing, advanced search, rankings and backups.

A [Native Shell](https://nsh.dev/) (NSH) app of TSX and Rust, for Android and iOS.

## Features

- **Vertical / horizontal reading**: vertical typesetting tuned for Japanese novels. Adjust font, line height and text size.
- **Offline reading**: downloaded works stay readable without a network connection.
- **Discovery**: switch between narou and kakuyomu rankings, and search with detailed filters.
- **Data management**: export and restore library and reading history backups.

## Supported sites

小説家になろう / カクヨム (abstracted through `NovelSource` so new sites can be added).

## Development

```bash
mise install
npm install
mise exec -- hk install --mise   # the hooks
mise run run      # run the app (nsh run)
mise run check    # rustfmt/clippy + oxfmt/oxlint (run `nsh check` separately)
mise run lint     # oxlint + nsh-oxlint-config tests
mise run fmt-ts   # oxfmt for TS/TSX/JS/JSON
mise run test     # cargo test for every crate
mise run lean     # build the Lean specification
```
