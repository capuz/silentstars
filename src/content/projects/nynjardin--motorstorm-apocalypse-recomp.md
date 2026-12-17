---
repo: "nynjardin/motorstorm-apocalypse-recomp"
name: "motorstorm-apocalypse-recomp"
description: "Native PC port of MotorStorm: Apocalypse (PS3) by static recompilation with ps3recomp. No game or firmware files in the repository."
readmeQualityOk: true
url: "https://github.com/nynjardin/motorstorm-apocalypse-recomp"
language: "C"
languages: ["C", "Python"]
languagePcts: [47, 30]
stars: 26
forks: 0
openIssues: 7
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-11-25T02:54:34Z"
lastCommitAt: "2026-12-17T22:58:34Z"
lastReleaseAt: "2026-12-02T10:52:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 31
maintainers: ["nynjardin"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a0b4f0541980e46c4e5d17daf0e3ef936576a1fd1b5f299e8d67ca5fe1102d7/nynjardin/motorstorm-apocalypse-recomp"
---

# MotorStorm: Apocalypse on PC, by static recompilation

A native Windows port of **MotorStorm: Apocalypse** (PS3, BCES00484, with its 1.06 update). The
game's PowerPC and SPU code is translated to C++ with [ps3recomp](https://github.com/sp00nznet/ps3recomp),
then compiled with a runtime that stands in for the console (Direct3D 12, sound, controller, local
network).

**This repository contains neither the game nor the firmware.** It only holds our own work: the
port's sources, the launcher, the scripts and our changes to ps3recomp. You need your own disc of
the game and the firmware of your own console to use it.

## Status (18 December 2026)

The game is playable from start to finish: menus, every race of the 1.06 update, photo mode,
multiplayer on a local network.
