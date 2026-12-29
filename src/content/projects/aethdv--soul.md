---
repo: "Aethdv/Soul"
name: "Soul"
description: "α/β HCE chess engine"
readmeQualityOk: true
url: "https://github.com/Aethdv/Soul"
homepage: "https://aethdv.com/projects/soul/source/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 12
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-09-06T15:43:41Z"
lastCommitAt: "2026-12-29T11:09:40Z"
lastReleaseAt: "2026-06-18T12:40:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 76
maintainers: ["Aethdv"]
openGraphImageUrl: "https://opengraph.githubassets.com/b47ec29108d84699a7f351f8a237de428d07e8af44804ebca6a091850c1fbdde/Aethdv/Soul"
postedAt: "2026-12-28T12:27:54.276Z"
---

Soul

Soul is a contemporary alpha-beta chess engine written in Rust with a hand-crafted evaluation (HCE),
and the first engine built on [RowBoard](https://github.com/Aethdv/Soul/blob/HEAD/<https://aethdv.com/posts/rowboard/>).
It supports both the UCI and XBoard/CECP protocols, including full Chess960 (Fischer Random).

Instead of relying on NNUE, Soul pushes classical evaluation as far as it can go using SIMD accumulators
and a custom tuning framework built from scratch.

## Rating

Official ratings from [COPE Chess](https://github.com/Aethdv/Soul/blob/HEAD/<https://cope-chess.live/engines/soul>).\
Ranks shift over time and reflect the lists at the time of writing.\
Self-estimated ratings are calibrated via head-to-head matches against [Stash](https://github.com/Aethdv/Soul/blob/HEAD/<https://gitlab.com/mhouppin/stash-bot>).
