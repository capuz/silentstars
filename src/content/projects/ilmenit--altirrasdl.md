---
repo: "ilmenit/AltirraSDL"
name: "AltirraSDL"
description: "Portable version of Altirra - 8bit Atari emulator by Avery Lee"
readmeQualityOk: true
url: "https://github.com/ilmenit/AltirraSDL"
language: "C++"
languages: ["C++"]
languagePcts: [73]
stars: 79
forks: 26
openIssues: 0
closedIssues: 24
watchers: 7
contributors: 13
recentReleases: 0
createdAt: "2026-03-31T21:55:27Z"
lastCommitAt: "2026-12-27T10:39:35Z"
lastReleaseAt: "2026-06-24T14:36:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 42
maintainers: ["ilmenit", "slaapliedje"]
openGraphImageUrl: "https://opengraph.githubassets.com/619932e1e2a9e17dcbb28261920ecbcd8bd2c944eb8ce0a71f378a3600ba9fd5/ilmenit/AltirraSDL"
---

# AltirraSDL

AltirraSDL is an independent fork of [Altirra](https://www.virtualdub.org/altirra.html),
Avery Lee’s cycle-accurate emulator for Atari 8-bit computers and the 5200.
It uses SDL3 and Dear ImGui for desktop, handheld and browser interfaces.
The upstream author does not maintain or support this fork.

## Downloads

These rolling **nightly prereleases** are built from `main`.

| Package | Platforms and files |
| --- | --- |
| [AltirraSDL](https://github.com/ilmenit/AltirraSDL/releases/tag/nightly) | Linux AppImage (x86-64 or ARM64), Windows ZIP (x86-64), macOS DMG or ZIP (Apple silicon), Android APK (ARM64 or ARMv7), experimental WebAssembly ZIP |
| [AltirraBridge](https://github.com/ilmenit/AltirraSDL/releases/tag/nightly-bridge) | Headless server and scripting SDKs for Linux, macOS and Windows |
| [Libretro core](https://github.com/ilmenit/AltirraSDL/releases/tag/nightly-libretro) | RetroArch core for Linux, macOS, Windows and Android |

For a first game, open AltirraSDL, choose the built-in AltirraOS and
keep **Standard** timing. You can [adjust latency and performance](#timing-presets)
later. The `.update.txt` files are for the built-in updater.
