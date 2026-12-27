---
repo: "BeatSkip/ShelfKit"
name: "ShelfKit"
description: "The main project gathering together all my work on Ses imagotag vusion tags with an AX8052 MCU"
readmeQualityOk: true
url: "https://github.com/BeatSkip/ShelfKit"
homepage: "https://beatskip.github.io/ShelfKit/"
language: "C"
languages: ["C", "Python"]
languagePcts: [65, 21]
stars: 10
forks: 5
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 7
createdAt: "2026-10-04T21:49:59Z"
lastCommitAt: "2026-12-27T15:42:40Z"
lastReleaseAt: "2026-12-27T15:42:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 56
maintainers: ["BeatSkip", "sagacis"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4ad23fa51d3c7e88e5a47b8ac4c4b0cca2dda279b77d344e9e2a549d1d96458/BeatSkip/ShelfKit"
---

# ShelfKit

**Supermarket shelf labels, repurposed into little e-paper screens you own.** ShelfKit turns
SES-imagotag / Vusion price tags — **Europa** (2.6" 152×296 BWR, AX8052F143 868 MHz, CR2450), its
US sibling **Callisto** (2.2" 104×212 BWR, 915 MHz, 2× CR2450; port by Mark Arvidson)
and **Ganymede** (7.4" 800×480 4-colour BWRY, EFR32FG22 2.4 GHz IEEE 802.15.4, 4× CR2450) — into a
fleet you drive from your own computer: custom firmware for the tags and USB hubs (**Galileo** and
**Juno**), and a local web app that pushes images and runs small apps on them.

No vendor cloud, no gateway subscription, nothing phoning home. Everything is built from source with
SDCC, Arm GNU Toolchain (`arm-none-eabi-gcc`), and Python's standard library.

*The Fleet screen: every tag that checked in, at true panel size on its shelf, with its state,
battery and the exact frame it is showing.*

**Try it:** the [demo in your browser](https://beatskip.github.io/ShelfKit/), with simulated tags
([how it works](https://github.com/BeatSkip/ShelfKit/blob/HEAD/Demo/README.md)).
