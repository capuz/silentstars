---
repo: "Skysbed/ps4-windows-games"
name: "ps4-windows-games"
description: "Run PC (Windows) games on a jailbroken PS4 — Wine, ported to OrbisOS"
readmeQualityOk: true
url: "https://github.com/Skysbed/ps4-windows-games"
language: "C"
languages: ["C"]
languagePcts: [88]
topics: ["dxvk", "freebsd", "goldhen", "homebrew", "mesa", "playstation", "ps4", "reverse-engineering", "vulkan", "wine"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-10-29T12:25:17Z"
lastCommitAt: "2026-11-30T19:28:02Z"
lastReleaseAt: "2026-11-30T19:21:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 41
maintainers: ["Skysbed"]
openGraphImageUrl: "https://opengraph.githubassets.com/71dc2efa590f14d0ae09344ec65fa81a8446573ab071105d6b0f8e0f5f9bad77/Skysbed/ps4-windows-games"
discussionCount: 0
---

# PCPS4: Windows games on your PS4

**Run PC (Windows) games on a jailbroken PS4.**

> ### 🎄 An early Christmas present
> I thought a handful of people would ever see this. Hundreds of you downloaded it.
> So this is for you: a completely new launcher, and our official logo. Thank you, and merry Christmas.

**New in the launcher** (coming in v0.2.0; the source is here now)

- A new look with its own opening, smooth animation and sound.
- **Drop a game in:** copy a game's folder to `/data/pcps4/games` over FTP and it shows up by itself. No setup file needed.
- **Logos by themselves:** each game's logo is read from its own `.exe`. Put a `cover.png` in the folder to use your own.
- It tells you when a game is still copying, is 32-bit (not supported yet) or is missing its program.
- It warns you before starting anything that could lock up the console.

PCPS4 is Wine, ported to the PS4's Orbis OS. Orbis is built on FreeBSD 9, so Wine's
FreeBSD side runs nearly unmodified: the loader, ntdll, win32u, and an in-process
wineserver all live inside one PS4 app, talking to the console's GNM GPU through
RADV (Mesa's AMD Vulkan driver) behind a minimal native layer.
