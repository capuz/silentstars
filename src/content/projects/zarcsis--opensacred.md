---
repo: "zarcsis/OpenSacred"
name: "OpenSacred"
description: "Open source game engine for Sacred Gold"
readmeQualityOk: true
url: "https://github.com/zarcsis/OpenSacred"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 33
forks: 4
openIssues: 60
closedIssues: 3229
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-17T20:49:07Z"
lastCommitAt: "2026-12-24T12:32:17Z"
lastReleaseAt: "2026-10-18T06:54:15Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["zarcsis", "opensacred-deps[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/094fc64ee6021a6ec37bd5412eb1cdc834689fe82a7aa9a08ad5d8f1a946b95f/zarcsis/OpenSacred"
discussionCount: 3
---

# OpenSacred

An open-source engine for **Sacred Gold** (Sacred and its expansion Underworld, the GOG or Steam release 2.28), written in Rust on [Bevy](https://bevyengine.org/).
The goal is to play Sacred and Underworld comfortably on modern hardware: Windows 11 x64 at 4K first, later Linux, macOS on Apple silicon, Android and the browser (WebAssembly + WebGPU).

OpenSacred contains none of the game's files.
You need your own copy of Sacred Gold from GOG or Steam: the game reads it once, at its first start, and makes its own assets from it in open formats.

It is a version before 1.0, and you will meet bugs.

## Playing

Take `OpenSacred-vX.Y.Z-windows-x64.7z` from the [Releases](https://github.com/zarcsis/OpenSacred/releases) page, unpack it into a folder of its own and run `opensacred-game.exe`.
[Playing OpenSacred](https://github.com/zarcsis/OpenSacred/blob/HEAD/docs/14-playing.md) tells the rest: what it needs, what to expect before version 1.0, and the unofficial builds from source on Linux and macOS.
