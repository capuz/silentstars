---
repo: "p2HookedDev/Postal-2-Reimplemented"
name: "Postal-2-Reimplemented"
description: "Open source reimplementation of the Postal 2 engine using Rust and Bevy"
readmeQualityOk: true
url: "https://github.com/p2HookedDev/Postal-2-Reimplemented"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["bevy", "game", "game-development", "game-engine", "gamedev", "postal", "reimplementation", "rust"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-02T20:17:42Z"
lastCommitAt: "2026-11-30T12:40:47Z"
lastReleaseAt: "2026-11-12T12:53:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: ["p2HookedDev"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f3e7748d14a69c90eb0e0034902c5dfe1cc2bd9bdcc2d5e026e81c0e6c8e4d6/p2HookedDev/Postal-2-Reimplemented"
---

# P2Reimplemented

  An open reimplementation of the POSTAL 2 engine in Rust and Bevy.<br>
  It runs the original game from your own install, including its UnrealScript, on a new engine.

> **No game files are included.** You need your own copy of POSTAL 2 (Steam or GOG).
>
> The game starts and plays, but it is not finished. Expect bugs.

## Motivation

POSTAL 2 came out in 2003 on Unreal Engine 2 with Karma physics. It deserves to keep running well on modern machines.

This project keeps the game and replaces the engine under it: a new script VM, a new renderer and new physics. The aim
is the same game on a modern engine, not a copy of a 2003 one.

- **The shipped game defines what happens.** Rules, events and visible results should match it. A known difference is a bug.
- **How it happens is ours.** Internals are free to be faster and simpler, as long as scripts and players notice no loss.
- **Performance is a feature.** The engine should beat the original, then leave room for modern rendering.

## Features

The list below is implemented. Some of it still awaits a full check in the game.

**Game data**
