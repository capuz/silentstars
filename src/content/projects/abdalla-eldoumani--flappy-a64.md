---
repo: "Abdalla-Eldoumani/flappy-a64"
name: "flappy-a64"
description: "Flappy Bird's gameplay in AArch64 assembly, played in a terminal with half blocks and 24-bit colour"
readmeQualityOk: true
url: "https://github.com/Abdalla-Eldoumani/flappy-a64"
homepage: "https://aarch64-playground.com/playground?example=flappy"
language: "Assembly"
languages: ["Assembly"]
languagePcts: [74]
topics: ["aarch64", "assembly", "game", "terminal"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-01T00:26:58Z"
lastCommitAt: "2026-12-27T17:41:50Z"
lastReleaseAt: "2026-12-27T18:24:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 58
maintainers: ["Abdalla-Eldoumani"]
openGraphImageUrl: "https://opengraph.githubassets.com/157ac94c139929840b5c1aea21239a25be482c2a12d430568b0f3142d8bc7b16/Abdalla-Eldoumani/flappy-a64"
---

# flappy-a64

Flappy Bird's gameplay, written in AArch64 assembly and played in a terminal. The physics, the
layout, the timing and the flow follow the original game. The art is mine. I drew the bird,
the pipes, the city, the font and the medals for this.

[Play it in your browser](https://aarch64-playground.com/playground?example=flappy). Press run,
then space. It runs in an ARM emulator I wrote, one instruction at a time. If you already had a
program open there, it moves to the recent menu.

It draws with half blocks and 24-bit colour at up to 60 frames a second. Each terminal cell
holds two pixels, and each frame sends only the cells that changed since the one before.

## Run it

The window has to be at least 36 columns by 32 rows. In Windows Terminal, press Ctrl and minus
until the game appears.

On Windows, inside WSL (Ubuntu or Debian):

```
sudo apt install make m4 gcc-aarch64-linux-gnu libc6-dev-arm64-cross qemu-user
git clone https://github.com/Abdalla-Eldoumani/flappy-a64
cd flappy-a64
make play
```
