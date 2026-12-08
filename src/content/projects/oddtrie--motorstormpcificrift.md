---
repo: "OddTrie/MotorstormPCificRift"
name: "MotorstormPCificRift"
description: "Static recompilation of MotorStorm: Pacific Rift (PS3) for PC. No game files included."
readmeQualityOk: true
url: "https://github.com/OddTrie/MotorstormPCificRift"
language: "C"
languages: ["C", "Python"]
languagePcts: [55, 30]
stars: 66
forks: 2
openIssues: 7
closedIssues: 6
watchers: 2
contributors: 2
recentReleases: 7
createdAt: "2026-11-01T22:08:52Z"
lastCommitAt: "2026-12-08T17:59:34Z"
lastReleaseAt: "2026-12-08T18:01:34Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 77
undervaluedScore: 28
maintainers: ["OddTrie"]
openGraphImageUrl: "https://opengraph.githubassets.com/70a37b9765212706477ef21a9cb7c85742a2db948e273e15f7d0b948163787b5/OddTrie/MotorstormPCificRift"
---

# MotorStorm: PCific Rift

**Mud. Volcanoes. Native x64.**

A static recompilation of *MotorStorm: Pacific Rift* (PS3, 2008) into a native Windows
executable. No emulator, no JIT: the game's PowerPC and SPU code is translated ahead of
time into C/C++, compiled with clang, and run on a D3D12 renderer that speaks RSX.

Built on [ps3recomp](https://github.com/sp00nznet/ps3recomp).

**[Download v0.1.6](https://github.com/OddTrie/MotorstormPCificRift/releases/tag/v0.1.6)**
for Windows and Linux / Steam Deck. You need your own copy of the game (see
[Install](#install)).

## Status

It boots, it loads races, and you can drive a full race at a steady 30 fps.
