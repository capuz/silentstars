---
repo: "PSPalatro/pspalatro"
name: "pspalatro"
description: "Balatro's game loop reimplemented in C for the PlayStation Portable — content-complete, release-incomplete. No game assets: supply your own copy."
readmeQualityOk: true
url: "https://github.com/PSPalatro/pspalatro"
language: "C"
languages: ["C"]
languagePcts: [68]
topics: ["balatro", "c", "game-development", "homebrew", "psp", "pspdev", "pspsdk"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-12T15:11:48Z"
lastCommitAt: "2026-12-29T17:37:56Z"
lastReleaseAt: "2026-12-24T22:25:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 54
maintainers: ["scotthawes"]
openGraphImageUrl: "https://opengraph.githubassets.com/f55e9d9c38cda4e9a2cc853fde9bdc8e16ed6d28fa5df8d1cfbe0404838a6348/PSPalatro/pspalatro"
---

# PSPalatro

**Balatro's game loop, reimplemented in C for the Sony PlayStation Portable.**

> **Content-complete, release-incomplete.** All 150 jokers, 22 tarots, 12 planets,
> 18 spectrals, 32 vouchers and 28 boss blinds are in (the tree defines 33 boss types —
> the reference's 28 plus five custom ante-8 bosses), the run loop closes, and the
> host suite passes with no failures. What is missing is release work, not content.

Not a wrapper and not an emulator: the Lua game logic rewritten natively against
PSPSDK, for a handheld with 24 MB of RAM, a 333 MHz CPU and no shader stage at
all — content-complete, release-incomplete, and no hardware pass yet.

*CI runs on pull requests (`.github/workflows/ci.yml`, five host jobs; Actions verified
enabled 2026-12-29). The local gates still run alongside it — `make edit-gate` after an
edit, and `make landing-gate` on handoff (`LANDING_GATE_ARGS=--no-pixels` is an explicit
skip when no emulator runtime is available).*

---

## One frame, start to finish

Everything the PSP does sixty times a second, in order. The right column is the
file that owns it.
