---
repo: "metalsharp/MetalSharp-Wine"
name: "MetalSharp-Wine"
description: "Arm64 / Arm64EC Wine 12.0 with FEX, and Wine 12.0  x86_64 for MacOS Silicon 15+"
readmeQualityOk: true
url: "https://github.com/metalsharp/MetalSharp-Wine"
language: "C"
languages: ["C", "Shell"]
languagePcts: [55, 37]
topics: ["fex", "macos", "metal", "silicon", "translation", "wine", "arm64", "arm64ec"]
stars: 64
forks: 10
openIssues: 4
closedIssues: 17
watchers: 2
contributors: 10
recentReleases: 9
createdAt: "2026-07-24T21:36:47Z"
lastCommitAt: "2026-12-13T19:21:40Z"
lastReleaseAt: "2026-11-18T03:23:43Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 40
maintainers: ["aaf2tbz", "catalinb13"]
openGraphImageUrl: "https://opengraph.githubassets.com/feb34cf14c93d2cafc80b069149669a3ffe1553d202bf0b650a8b24b58685042/metalsharp/MetalSharp-Wine"
discussionCount: 0
---

# MetalSharp Wine

**Run Windows games and programs on Apple silicon Macs.**

The open-source Wine behind [MetalSharp](https://github.com/metalsharp/MetalSharp).

---

## What it is

MetalSharp Wine is [Wine 12.0-rc1](https://www.winehq.org/) built as a native macOS app for Apple silicon. It runs Windows programs directly, with their graphics drawn through Apple's Metal.

- **64-bit and 32-bit Windows programs.** In the main (arm64) app, ARM64 programs run natively and x86 ones are translated by [FEX](https://github.com/FEX-Emu/FEX), natively on Apple silicon.
- **Direct3D 3 to 12 and OpenGL up to 4.6**, on Metal.
- **Upscaling and DLSS:** MetalFX upscaling on every graphics backend, and DLSS in games that ship it, run on MetalFX.
- **Ready to play:** .NET (Wine Mono), the core fonts and the Visual C++ runtime installers come with it. Steam, Epic, EA, Ubisoft, Battle.net and Rockstar launchers have fixes built in.

> **Early access.** It is improving quickly, and bug reports and contributions are welcome.

## Requirements

- A Mac with Apple silicon (M1 or later)
- **macOS 27** or later for Wine with FEX
- **macOS 15** or later for Wine x86_64
