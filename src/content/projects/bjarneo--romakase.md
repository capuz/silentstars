---
repo: "bjarneo/romakase"
name: "romakase"
description: "An immutable, console-style retro gaming OS for x86_64 UEFI PCs, built from Arch Linux."
readmeQualityOk: true
url: "https://github.com/bjarneo/romakase"
homepage: "https://bjarneo.github.io/romakase/"
language: "C++"
languages: ["C++"]
languagePcts: [37]
topics: ["arch-linux", "emulation", "es-de", "immutable-os", "retro-gaming", "retroarch"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-21T07:26:52Z"
lastCommitAt: "2026-12-21T14:39:10Z"
lastReleaseAt: "2026-12-21T11:26:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["bjarneo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d55a29cea51bd0a22b3a76834726bcfe2f3b78498ea106fc6594e38f9b28083/bjarneo/romakase"
---

Romakase turns an x86_64 PC with UEFI firmware into a games console.
The [Anbernic H700 build](https://github.com/bjarneo/romakase/blob/HEAD/docs/anbernic-h700.md) supports the RG35XX Pro
and other listed handhelds. Both builds use Arch Linux packages and boot
straight into `romakase-ui`, a native SDL2 and OpenGL ES 3.0 game browser.
There is no desktop and no setup wizard.

The system is immutable. This means the operating system files are read-only
and the same on every boot. Your games, saves and settings live on a separate
partition that the system never replaces.

Romakase follows the "omakase" idea from [Omarchy](https://omarchy.org):
the project picks good defaults for shaders, scaling, hotkeys and theme, so
you do not have to. You can still change every default in one text file.

## Screenshots

Both images are real captures from Romakase running in QEMU.
