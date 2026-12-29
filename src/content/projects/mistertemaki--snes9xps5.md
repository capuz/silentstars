---
repo: "MisterTemaki/snes9xPS5"
name: "snes9xPS5"
description: "Port of Snes9x 1.63 for PS5"
readmeQualityOk: true
url: "https://github.com/MisterTemaki/snes9xPS5"
homepage: "https://github.com/snes9xgit/snes9x"
language: "C++"
languages: ["C++"]
languagePcts: [67]
topics: ["emulator", "homebrew", "ps5", "snes", "snes9x"]
stars: 73
forks: 4
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-03T21:41:41Z"
lastCommitAt: "2026-12-29T15:22:48Z"
lastReleaseAt: "2026-10-31T13:38:26Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 42
maintainers: ["MisterTemaki", "claude", "thatboialex"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6f9269d6f0cb4349cda0d247fc60b54d51b427322b21e95b4c0cdb64c3e6d85/MisterTemaki/snes9xPS5"
---

# Snes9x PS5

**Inside the emulator, to access the main menu press L3 + R3.**

> **The title ID is now PPSA99922** (it was PPSA99009 up to 2.5, which ProsperoLichess uses too). From 2.6 on the app installs in `/data/homebrew/PPSA99922/`; our old version under `/data/homebrew/PPSA99009/` stays as a separate icon until you delete it (check that the folder is ours first), and your games, saves and settings are kept. Replace the old ELF in your autoload. See [New title ID](#new-title-id-ppsa99922).

Snes9x 1.63, the Super Nintendo emulator, running on a jailbroken PS5 as a **native home-screen app** with its
own icon and background. The PS5 layer follows the layout of PS5SX2 (the PCSX2 port):

- `ps5/coreorbis` holds `main-boot.cpp`, the `orbis-shims/` and `include-orbis/`;
- `ps5/frontend` holds the user interface and the 3D game shelf;
- `ps5/proto/native` builds and signs `eboot.bin`;
- `ps5/installer` is the installer and helper payload.
