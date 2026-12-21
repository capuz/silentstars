---
repo: "dividebysandwich/rust-dos"
name: "rust-dos"
description: "A fast DOS and Windows 9x Emulator with VR support, comprehensive sound (SB16, GUS, MT32 etc), graphics (Hercules/CGA/EGA/VGA/SVGA/S3/Voodoo etc.) and networking support, written in Rust."
readmeQualityOk: true
url: "https://github.com/dividebysandwich/rust-dos"
homepage: "https://rust-dos.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["adlib", "dos", "dos-emulation", "dos-emulator", "dos-games", "emulator", "gravis-ultrasound", "rust-lang", "soundblaster", "486"]
stars: 126
forks: 13
openIssues: 1819
closedIssues: 1087
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2025-12-22T22:06:54Z"
lastCommitAt: "2026-12-21T19:20:06Z"
lastReleaseAt: "2026-09-27T22:15:21Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 87
undervaluedScore: 45
maintainers: ["kibertoad"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e0a592e2213b8f3eaf56e41063ce1c63d6df961cae70a0bc6bc073308b222ac/dividebysandwich/rust-dos"
discussionCount: 6
---

**Trusted by GOG!** Rust-DOS powers classic DOS games in the GOG
Preservation Program, which keeps great old games playable on today's PCs.
[See it in action on GOG.com](https://www.gog.com/en/game/prehistorik_12).

## Introduction

Rust-DOS is an emulator for PC games, from the early DOS days to the
Windows 95 and 98 years.

* **DOS games** run on its built-in DOS. No copy of MS-DOS is needed.
* **Windows 95 and 98 games** run one of two ways:
  * on its built-in Windows, with no Windows image needed
    ([Windows games](https://github.com/dividebysandwich/rust-dos/blob/HEAD/CONFIGURATION.md#windows-games)). This is the
    recommended way, for Windows 3.1 programs too.
  * in a real copy of Windows, booted from a disk image
    ([docs/win9x-howto.md](https://github.com/dividebysandwich/rust-dos/blob/HEAD/docs/win9x-howto.md)), for a game that needs
    a real Windows driver or a part of Windows the built-in one doesn't
    have.

Rust-DOS as a whole is a work in progress, and some games and programs
may not run yet.

*Rust-DOS is looking for contributors!*
