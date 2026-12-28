---
repo: "WarRaft/wc3-run"
name: "wc3-run"
description: "Runs the original Warcraft III 1.26 in a Rust host, replacing it a function at a time"
readmeQualityOk: true
url: "https://github.com/WarRaft/wc3-run"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-30T02:40:47Z"
lastCommitAt: "2026-12-28T12:12:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["nazarpunk"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8446bce5f88a0a9332d3cd84c34f806dc64993b1aff8f4afd50d465d6c6f617/WarRaft/wc3-run"
---

# wc3-run

Runs the original Warcraft III 1.26a (`Game.dll`, 32-bit x86 Windows
code) in a Rust host — its own x86 emulator, PE loader and the Windows API
the game calls — and replaces it a function at a time until nothing of the
original is left (as OpenRCT2 went, but the host is ours from the start).
No Wine; macOS, Windows and Linux. The game's files come from the user's
install; nothing of Blizzard's is in this repository. wc3-launcher runs it
in its own window (macOS) or as a process.
