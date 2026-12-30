---
repo: "r1tec-store/PS5Launcher-PS4"
name: "PS5Launcher-PS4"
description: "PS5-style home screen for jailbroken PS4 (GoldHEN / nexHEN)"
readmeQualityOk: true
url: "https://github.com/r1tec-store/PS5Launcher-PS4"
language: "C++"
languages: ["C++", "C"]
languagePcts: [64, 32]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-28T13:58:05Z"
lastCommitAt: "2026-12-30T11:08:40Z"
lastReleaseAt: "2026-12-30T09:15:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 25
maintainers: ["r1tec-store"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b5eb5d9e9e6b2f3c352b7528bbd92714e9f637dca6418d75f03c7ac3cf09e96/r1tec-store/PS5Launcher-PS4"
---

# PS5Launcher

A PS5-style home screen for jailbroken PS4 consoles (GoldHEN or nexHEN).

**Download (always the newest version):**
https://github.com/r1tec-store/PS5Launcher-PS4/releases/latest/download/PS5Launcher.pkg

**VirusTotal scan of v1.04** (0/58, clean): https://www.virustotal.com/gui/file/9c8cc475ed6260638630ae369396bf71c76ee12240625e32b830a21d4b3016d0  
SHA-256: `9c8cc475ed6260638630ae369396bf71c76ee12240625e32b830a21d4b3016d0`

All versions and their notes: https://github.com/r1tec-store/PS5Launcher-PS4/releases

## Install

1. Enable GoldHEN (or nexHEN).
2. Install `PS5Launcher.pkg` (title ID `PSLR00001`) with the PS4's Package Installer or any PKG installer.
3. Open PS5Launcher once. It sets up everything else by itself:
   - **Autostart:** it opens by itself every time the HEN loads (`/data/payloads/ps5launcher.bin` in GoldHEN's AutoRun list, `ps5launcher.elf` for nexHEN).
   - **PS button:** a small helper (`PSLR00002`) brings PS5Launcher back whenever you press PS, also from inside a game. The game is suspended without the PS4 asking first.
