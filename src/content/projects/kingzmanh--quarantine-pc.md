---
repo: "kingzmanh/quarantine-pc"
name: "quarantine-pc"
description: "Quarantine (GameTek 1994, DOS) as a native Windows port: recompiled game code, real 2x/4x 3D, CD music, xBR/FXAA, installer from your CD image"
readmeQualityOk: true
url: "https://github.com/kingzmanh/quarantine-pc"
language: "C"
languages: ["C", "Python"]
languagePcts: [75, 23]
stars: 5
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-11-10T12:29:46Z"
lastCommitAt: "2026-12-22T12:55:11Z"
lastReleaseAt: "2026-12-22T12:55:48Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 74
undervaluedScore: 31
maintainers: ["kingzmanh"]
openGraphImageUrl: "https://opengraph.githubassets.com/785d4d6e6e3caaecb06297f1fa193d5f9d2710df24504aea310ca4c4ab721e21/kingzmanh/quarantine-pc"
---

# Quarantine — PC Native

A native Windows port of **Quarantine** (GameTek / Imagexcel, 1994, DOS CD) — the
cyberpunk taxi-combat game in walled-off Kemo City.

The DOS game's own x86 code has been converted to C (static recompilation) and runs on a
small PC runtime that replaces DOS, the DOS/4GW extender, VGA Mode X, the HMI sound
system and the CD drive with PC code. No DOSBox, no emulator.

**You need your own copy of the game** (the CD image). This repository contains no game
files — the installer takes everything from your disc image.

**Supported versions:** the English CD and the French CD. The installer accepts both and
the game detects which one is installed; the French CD plays in French.
