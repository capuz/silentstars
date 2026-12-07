---
repo: "KureIchiro/ESP32-FabGL-MSX2Emulator"
name: "ESP32-FabGL-MSX2Emulator"
description: "MSX1/2 emulator running at 60 FPS using ESP32 and the FabGL library"
originalDescription: "MSX1/2 emulator running at 60 FPS using ESP32 and the FabGL library"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/KureIchiro/ESP32-FabGL-MSX2Emulator"
language: "C"
languages: ["C"]
languagePcts: [92]
topics: ["emulator", "esp32", "fabgl", "msx", "msx2", "retropc", "ttgo", "vga32"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-10T12:37:50Z"
lastCommitAt: "2026-12-07T12:29:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 67
undervaluedScore: 38
maintainers: ["KureIchiro"]
openGraphImageUrl: "https://opengraph.githubassets.com/d839d31f465bf71758b3d58224ddb27e79690b7ed28a27d4160ec836ef1f5056/KureIchiro/ESP32-FabGL-MSX2Emulator"
discussionCount: 0
---

## Demonstration

*Watch GRADIUS running on the MSX1 emulator (with SCC sound) on YouTube.*

[Japanese](#japanese) / [English](#english)

---

# Japanese

An MSX emulator using an ESP32 and the FabGL library. Technical details (slot configuration, screen settings, joystick communication, keyboard mapping) are in `TECHNICAL.md`.

| Sketch | Model | Screen |
|---|---|---|
| `MSX/MSX.ino` | MSX1 (TMS9918A) | 320×200 |
| `MSX2/MSX2.ino` | MSX2+ (equivalent to Sony HB-F1XDJ, V9958) | 512×212 |

> **Notes on development and licensing**
>
> - Most of the source code was generated with AI, and the author assembled it by cutting and pasting. The author does not fully understand every part of the code, so we cannot answer detailed questions about the specific specifications or logic of the source code.
> - Regarding licensing, please read the text at the beginning of each .ino file and use this software only after agreeing to it.
