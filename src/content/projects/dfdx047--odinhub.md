---
repo: "dfdx047/OdinHub"
name: "OdinHub"
description: "Console-style performance hub for the AYN Odin 3 (Snapdragon 8 Elite): per-game TDP & clock profiles, thermal limit, color calibration, M1/M2 macros and Home button gestures. No root needed."
readmeQualityOk: true
url: "https://github.com/dfdx047/OdinHub"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [96]
stars: 23
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 9
createdAt: "2026-09-17T06:02:16Z"
lastCommitAt: "2026-12-20T09:37:57Z"
lastReleaseAt: "2026-12-20T09:38:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 36
maintainers: ["dfdx047", "claude", "SullyvanMoura"]
openGraphImageUrl: "https://opengraph.githubassets.com/12ca1ebabc2f3c7a8779146f9d9c4a1ed9e0772c5b604c9a41cc0161839f95bb/dfdx047/OdinHub"
---

A console-style hardware and performance control center for the <b>AYN Odin 3</b> and <b>AYN Odin 2 Mini</b>.<br>
  Built by <b>dfdx047</b>.

---

## What this is

The Odin 3 ships with a Snapdragon 8 Elite that is far more powerful than most Android games and emulators need. Left alone, it runs hot, drains the battery fast, and throttles — all to render a PS2 game that would have been happy with a third of that power.

Odin Hub is the layer that sits between you and that silicon. It lets you decide, **per game**, how much of the device to actually spend:

- Cap the CPU/GPU to a target power draw and hold it there.
- Or pin exact clock frequencies per CPU cluster when you want deterministic behaviour.
- Set the fan and display calibration to match.
- Save it all as a rule for that specific game — and have it applied automatically the moment the game opens, and reverted the moment you leave.

The goal is that you configure a game **once** and never think about it again.

## The core idea: per-game profiles

This is the feature everything else exists to serve.
