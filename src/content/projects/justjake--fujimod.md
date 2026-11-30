---
repo: "justjake/fujimod"
name: "fujimod"
description: "Fujifilm camera modification tools. DO NOT FLASH CUSTOM FIRMWARE TO YOUR CAMERA WITHOUT DUAL BOOTING FIRST"
readmeQualityOk: true
url: "https://github.com/justjake/fujimod"
homepage: "https://fujimod.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["emulator", "fujifilm", "usb", "ai-slop"]
stars: 356
forks: 92
openIssues: 113
closedIssues: 25
watchers: 5
contributors: 56
recentReleases: 6
createdAt: "2026-10-15T16:34:15Z"
lastCommitAt: "2026-11-30T18:31:25Z"
lastReleaseAt: "2026-11-28T02:10:59Z"
status: "newborn"
tags: ["funded", "release_machine"]
healthScore: 80
undervaluedScore: 27
maintainers: ["justjake", "claude", "pif0"]
openGraphImageUrl: "https://opengraph.githubassets.com/061bceba1b8e67a6ec2f0195df6bf94999c73ce1fdd803b35c4c2ec1c0e110a1/justjake/fujimod"
fundingLinks: ["GITHUB:https://github.com/justjake", "BUY_ME_A_COFFEE:https://buymeacoffee.com/jitl"]
---

# FujiMod

This repo contains open source tooling that can help developers access camera
internals and work on mods. We’re gathering on the
[FujiHack.org Discord](https://discord.gg/UZXDktvAZP) to collaborate.

The FujiMod firmware modification itself is not yet open source, but we’re
working on it!

If you want to help by testing FujiMod firmware on your camera,
[head to fujimod.com](https://fujimod.com/). Due to copyright, we can’t distribute
ready-made builds of FujiMod since it’s based on the official firmware. Use the
search box on the site to find the download link from Fujifilm for your camera.
Then open it on fujimod.com, which builds the mod for your camera in your
browser. The firmware file stays on your computer and is never uploaded.

Camera tools, emulation and firmware mods. The browser application lives in
[apps/web](https://github.com/justjake/fujimod/blob/HEAD/apps/web/README.md), including its body definitions, patch
interpreter, runtime adapter and browser checks. The shared
[emulator UI](https://github.com/justjake/fujimod/blob/HEAD/packages/emulator-ui/README.md) lives in `packages/emulator-ui/`.

Use `mise install`, then work in `apps/web`:
