---
repo: "lqs/retrotick"
name: "retrotick"
description: "💾 Run .exe in browser — x86/ARM emulator with reimplemented Win32/WinCE/Win16/DOS APIs in pure TypeScript"
readmeQualityOk: true
url: "https://github.com/lqs/retrotick"
homepage: "https://retrotick.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["emulator", "win16", "win32", "wince"]
stars: 316
forks: 28
openIssues: 8
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-02-26T11:05:54Z"
lastCommitAt: "2026-12-29T11:59:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 12
maintainers: ["lqs", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d86bcc91e8cfea0da7fcdcde06596124d169f541cc9507e1322bba96b1644079/lqs/retrotick"
---

# RetroTick

**Run classic Windows and DOS executables directly in your browser.** No OS emulation. Just an x86 CPU emulator with reimplemented Windows/DOS APIs. Drag an `.exe` into the page and see what happens.

### [Try it now → retrotick.com](https://retrotick.com/)

RetroTick is an x86/ARM CPU emulator and Windows/DOS API compatibility layer built from scratch in TypeScript. Rather than emulating an entire operating system, it emulates the processor and reimplements OS APIs directly. It parses PE (Win32/WinCE), NE (Win16), and MZ (DOS) binaries, executes x86 and ARM machine code instruction by instruction, and provides partial Win32, Win16, and DOS APIs, allowing some classic Windows-era `.exe` files to run and render their GUIs in the browser.

## What Runs

| Category | Programs |
|----------|----------|
| Games | FreeCell, Solitaire, Minesweeper, SkiFree, Prince of Persia (DOS), Chinese Paladin (DOS), Moktar (DOS) |
| Programs | Calculator, Clock, Command Prompt, Task Manager, Sound Recorder, Notepad (Win 3.1x), QBasic, GLX Gears |
| Screen Savers | 3D Maze (OpenGL), 3D Pipes (OpenGL), Mystify, Starfield, Bezier, Flower Box, Marquee |
