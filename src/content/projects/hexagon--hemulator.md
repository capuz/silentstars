---
repo: "Hexagon/hemulator"
name: "hemulator"
description: "Free multi-system emulator in Rust: NES, SNES, N64, Game Boy, GBA, PS1, Atari 5200, SC-3000 and a PC that runs DOS and Windows 95."
readmeQualityOk: true
url: "https://github.com/Hexagon/hemulator"
homepage: "http://hemulator.56k.guru/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["atari-2600", "atari-5200", "emulator", "n64", "pc-emulator", "ps1", "rust"]
stars: 8
forks: 0
openIssues: 42
closedIssues: 239
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-18T01:07:01Z"
lastCommitAt: "2026-12-29T22:49:26Z"
lastReleaseAt: "2026-01-18T22:38:08Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 97
undervaluedScore: 75
maintainers: ["Hexagon", "Oliodh", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/601e6657e75ebe4521509d812ac0383200e952810bf5b38fcb24e568b7b64550/Hexagon/hemulator"
---

# Hemulator — Multi-System Console Emulator

A cross-platform, multi-system console emulator written in Rust. **NES emulation is fully working** with ~90% game coverage. **GBA emulation is functional** with most games working. **PC emulation is functional**: MS-DOS, Windows 3.1 and Windows 95 run. 23 systems are supported in various stages of development — see [System Status](#system-status) below.

## Features

- 🎮 **Multiple Systems**: 23 emulated systems — see [System Status](#system-status) for details
- 💾 **Save States**: 5 slots per game on every system except the Nintendo DS (Ctrl+1-5 / Ctrl+Shift+1-5)
- 🕹️ **Gamepads**: Xbox, PlayStation, Switch and other SDL GameController pads for up to 4 players, analog sticks included; remap keys and buttons per system in View → Input Configuration
- ⚙️ **Persistent Settings**: Customizable controls, window scaling, and project files
- 🖥️ **Cross-Platform GUI**: Built with SDL2 for Windows, Linux, and macOS
- 🎨 **CRT Filters**: GPU shaders at the resolution of the window (scan lines, phosphor, afterglow, LCD)
- 🎵 **Audio Support**: Integrated audio playback via rodio
- 📁 **ROM Auto-Detection**: Automatically detects ROM formats…
