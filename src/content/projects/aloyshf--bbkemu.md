---
repo: "AloysHF/BBKEmu"
name: "BBKEmu"
description: "Cross-platform BBK (步步高) electronic dictionary emulator in Rust — A-series .gam, 7980, 9588/9388; standard mode + libretro core mode"
readmeQualityOk: true
url: "https://github.com/AloysHF/BBKEmu"
homepage: "https://aloyshf.github.io/BBKEmu/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["bbk", "emulator", "retroarch-cores", "6502", "65c02", "cross-platform", "electronic-dictionary", "emscripten", "libretro", "mips32"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-07-04T11:57:26Z"
lastCommitAt: "2027-01-01T10:43:47Z"
lastReleaseAt: "2027-01-01T10:51:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 60
maintainers: ["AloysHF", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c151fe38a9ecf6e48da5c361f0b12d73cc3dd97122f271a4751c55fa73f5a514/AloysHF/BBKEmu"
---

# BBKEmu —— BBK Electronic Dictionary Game Emulator

BBK (步步高) electronic dictionary game emulator written in Rust. Plays `.gam` game files from BBK A4980, A4988 and 5980 dictionaries, boots the firmware of the BBK 7980 study machine, the A100 下载王 and the BBK 6988, 9188, 9288, 9288S, 9288T, 9688, 9588 and 9388 dictionaries, and runs the T800 and T900 point-reading pens.

## Features

- **Complete 6502 CPU emulation** — using the mos6502 crate for accurate instruction execution
- **Bank-switched memory** — full memory map with flash, RAM, and ROM support
- **LCD display** — 159×96 monochrome framebuffer with ghosting effects
- **Device display** — code-drawn A4980 shell with live LCD and clickable keys (`--lcd-only` shows the LCD alone)
- **Keyboard input** — model-specific keyboard matrices and front-panel buttons
- **Audio system** — [A-series dictionary recordings](https://github.com/AloysHF/BBKEmu/blob/HEAD/docs/9x88.md#a-series-speech), 7980 dual-channel PSG, S1C33 WAV decoding, 9188 dictionary PCM and JZ4740 AIC playback at 44.1 kHz, plus stereo PCM on T800 and T900
- **GAM file support** — loads BBK game files with automatic header parsing
- **Multiple models** — supports…
