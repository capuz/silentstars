---
repo: "naczo5/white-album2-web"
name: "white-album2-web"
description: "Fan-made WHITE ALBUM 2 Extended Edition web port & browser visual novel engine with an interactive flowchart and original PC save importer."
readmeQualityOk: true
url: "https://github.com/naczo5/white-album2-web"
homepage: "https://setsuna.rocks/"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [62, 32]
topics: ["aquaplus", "asset-extractor", "byoa", "flowchart", "game-engine", "leaf", "python", "reader", "reverse-engineering", "typescript"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-10-06T18:48:32Z"
lastCommitAt: "2026-12-29T17:04:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["naczo5"]
openGraphImageUrl: "https://opengraph.githubassets.com/a39c4a8ae64b827fe37c33c3bb26149b34a03b86c5ca7a547de84d06bf0d943a/naczo5/white-album2-web"
---

# white-album2-web

**English** · [日本語](https://github.com/naczo5/white-album2-web/blob/HEAD/README.ja.md) · [简体中文](https://github.com/naczo5/white-album2-web/blob/HEAD/README.zh-CN.md)

A fan-made browser engine and asset pipeline for **WHITE ALBUM 2 Extended Edition**.

No game files or translations are included in this repository. You supply your own copy of the game (built and tested against the Extended Edition + tokuten disc) and build the playable files locally.

## Quickstart

```sh
cd wa2-web
./play.sh --game-dir /path/to/game
# or from disc images:
./play.sh --image disc1.iso --image disc2.iso --i-own-the-game
```

This extracts assets, builds the scenario data, and starts a local web server. See [ONECLICK.md](https://github.com/naczo5/white-album2-web/blob/HEAD/wa2-web/docs/ONECLICK.md) for options, or [wa2-web/README.md](https://github.com/naczo5/white-album2-web/blob/HEAD/wa2-web/README.md) for the manual pipeline.
