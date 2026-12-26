---
repo: "b5635/pst-ee-forever"
name: "pst-ee-forever"
description: "BG3-style turn-based combat, updated UI, dynamic lighting and shadows, and engine level support for 8-member party and dice rolls in dialogue, traps, and locks. Only works with the GOG/Steam windows version 3.2.2.0, 64-bit."
readmeQualityOk: true
url: "https://github.com/b5635/pst-ee-forever"
homepage: "https://b5635.github.io/pst-ee-forever/"
language: "C++"
languages: ["C++"]
languagePcts: [66]
stars: 24
forks: 0
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-22T01:11:30Z"
lastCommitAt: "2026-12-26T20:47:20Z"
lastReleaseAt: "2026-12-22T08:01:02Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["b5635", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a797d591aa934e509b599b0638bc662cc366a065fbae169c620aaaa9ab75e24/b5635/pst-ee-forever"
---

# Planescape Torment Forever

**Turn-based combat, real lighting, dice rolls and a bigger party for _Planescape: Torment: Enhanced Edition_.**

-8A6D3F)

Torment has one of the best stories in any cRPG but after playing a lot of modern games and Baldur's Gate 3 I found the game to be very... clunky. Which is why I made this: fights become turn-based, the Hive gets torch light and
night shadows, and the stat checks hidden in dialogue become dice you can roll.

NOTE: This is entirely vibe-coded with Opus 5.5.

This is a small native plugin that hooks into the original `Torment.exe` and
uses the engine's own rules for everything: the same THAC0, the same saves, the same scripts, the same
dialogue.

---

## What you get

### Turn-based combat

When a fight starts, the world pauses and everyone rolls initiative. Each character gets a turn with
one action and 31 ft of movement, BG3-style.
