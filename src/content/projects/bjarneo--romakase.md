---
repo: "bjarneo/romakase"
name: "romakase"
description: "An immutable, console-style retro gaming OS for x86_64 UEFI PCs, built from Arch Linux."
readmeQualityOk: true
url: "https://github.com/bjarneo/romakase"
homepage: "https://bjarneo.github.io/romakase/"
language: "C++"
languages: ["C++", "Lua"]
languagePcts: [49, 20]
topics: ["arch-linux", "emulation", "immutable-os", "retro-gaming"]
stars: 56
forks: 6
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-21T07:26:52Z"
lastCommitAt: "2026-12-26T20:49:16Z"
lastReleaseAt: "2026-12-22T16:16:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 67
undervaluedScore: 34
maintainers: ["bjarneo"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf09d40b82c5f6a3f18c2dedf5d72cec9f4d7a47adc72fdbe74bcad956f33a11/bjarneo/romakase"
---

RomakaseOS turns PCs and handhelds into games consoles. The PC build needs
an x86_64 computer with UEFI firmware. The
[Anbernic H700 build](https://github.com/bjarneo/romakase/blob/HEAD/docs/anbernic-h700.md) supports the RG35XX Pro and
other listed handhelds. Both builds use Arch Linux packages and boot
straight into `romakase-ui`, a native C++20 SDL2 and OpenGL game browser
paired with `romakase-play`, the built-in libretro game runner.
There is no desktop. A short introduction runs at the first start.

The system is immutable. This means the operating system files are read-only
and the same on every boot. Your games, saves and settings live on a separate
partition that the system never replaces.

RomakaseOS follows the "omakase" idea from [Omarchy](https://omarchy.org):
the project picks good defaults for shaders, scaling, hotkeys and theme, so
you do not have to. You can still change every default in one text file.

## Screenshots

Both images are captures from `romakase-ui`.
