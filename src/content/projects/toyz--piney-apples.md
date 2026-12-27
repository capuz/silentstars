---
repo: "Toyz/piney_apples"
name: "piney_apples"
description: "A native port of the .hack engine (Infection, Mutation, Outbreak, Quarantine) in Rust, from reverse engineering. Bring your own discs."
readmeQualityOk: true
url: "https://github.com/Toyz/piney_apples"
homepage: "https://toyz.github.io/piney_apples/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 53
forks: 9
openIssues: 10
closedIssues: 97
watchers: 4
contributors: 2
recentReleases: 10
createdAt: "2026-09-28T07:31:12Z"
lastCommitAt: "2026-12-27T13:09:56Z"
lastReleaseAt: "2026-12-06T18:59:03Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 45
maintainers: ["Toyz", "danielfiring"]
openGraphImageUrl: "https://opengraph.githubassets.com/e886410ec36c2c49dcecbebe332d7a2baccc500eeda8fe7e1ae7da766c7be04a/Toyz/piney_apples"
---

# piney apples

A native port of the four .hack games for the PlayStation 2 (CyberConnect2 /
Bandai, 2002-2003): .hack//Infection, .hack//Mutation, .hack//Outbreak and
.hack//Quarantine. It is the games' engine rewritten in Rust, and it is made
on your computer from your own discs. Nothing from the games ships with it.

It is not a recompilation, and not an emulator. A recompilation puts a game's
own program through a translator and runs what comes out. Here the engine was
written anew, from what reverse engineering found out about the old one: none of
the games' program code is in it. What it reads from your discs is their data.

| | |
| --- | --- |
|  |  |
|  |  |

## Download

From [the Releases page](https://github.com/Toyz/piney_apples/releases), take
the file for your system (all 64-bit):

- **Windows 10 or 11**: `piney-apples-VERSION-windows-x86_64.zip`
- **Linux and the Steam Deck**: `piney-apples-VERSION-x86_64.AppImage`
- **Linux, as a plain program**: `piney-apples-VERSION-linux-x86_64.tar.gz`

macOS has no download yet; it builds from source
([below](#building-from-source)).
