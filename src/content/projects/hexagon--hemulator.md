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
openIssues: 23
closedIssues: 207
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-18T01:07:01Z"
lastCommitAt: "2026-12-27T16:46:21Z"
lastReleaseAt: "2026-01-18T22:38:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 76
maintainers: ["Hexagon", "Oliodh", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/72d5ee6b992eb8860bdb2bde757f167c48da93f06a82cb2c58a95cde96b38690/Hexagon/hemulator"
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
