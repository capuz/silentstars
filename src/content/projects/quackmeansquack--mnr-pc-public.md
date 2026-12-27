---
repo: "quackmeansquack/mnr-pc-public"
name: "mnr-pc-public"
description: "ModNation Racers (PS3) as a native PC game for Windows and Linux, built on your PC from your own copy of the game"
readmeQualityOk: true
url: "https://github.com/quackmeansquack/mnr-pc-public"
homepage: "https://mnr.quackcraft.net"
language: "C"
languages: ["C", "C#"]
languagePcts: [64, 25]
stars: 40
forks: 1
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-02T06:57:42Z"
lastCommitAt: "2026-12-27T07:43:46Z"
lastReleaseAt: "2026-11-05T21:10:11Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 46
maintainers: ["noreply"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d7171bd82055fdbb7d492105fe9928066b05ecc9d02bb7d6fb74fe387c15e4b/quackmeansquack/mnr-pc-public"
---

# ModNation Racers PC

A native PC version of ModNation Racers (PS3, version 1.11) for **Windows and Linux**, made from your own copy of
the game. **Experimental:** ARM64 Linux (handhelds, Raspberry Pi 5 class boards) and macOS (Apple Silicon and Intel).

**Website:** [mnr.quackcraft.net](https://mnr.quackcraft.net): server status, who's playing, leaderboards, and every
creation on the server to browse and download.

**Community:** join the [Discord](https://discord.gg/CkDggKNHsM) to find races, share creations, get help
with setup and report bugs.

This repository holds no game files and no game code. The launcher builds the PC version on your PC, once, from
the copy you own: it translates the game's own executable to C and compiles it. That takes about 10 to 30
minutes and about 20 GB of free space. The last step prepares the game's shaders, so that the first races don't stutter
while they are made.
