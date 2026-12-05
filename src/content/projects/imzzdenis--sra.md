---
repo: "imzzdenis/sra"
name: "sra"
description: "Software-based Real-time Arranger"
readmeQualityOk: true
url: "https://github.com/imzzdenis/sra"
language: "C"
languages: ["C"]
languagePcts: [99]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-06-26T13:27:32Z"
lastCommitAt: "2026-12-05T12:22:34Z"
lastReleaseAt: "2026-12-03T11:31:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 20
maintainers: ["imzzdenis"]
openGraphImageUrl: "https://opengraph.githubassets.com/34ed7eb58621a057233e389fe28648595e93d1adc5ad27ec9f5a400cfd07b03d/imzzdenis/sra"
---

# Software-based Real-time Arranger — Version 4.20

**12-05-2026 · ZZ-Denis @ NazoMusic**

---

## Copyright Notice

All source code in this project is licensed under the **AGPLv3**
(GNU Affero General Public License, Version 3).

---

## System Requirements

1. Windows or Linux operating system
2. A MIDI IN/OUT device
3. A MIDI keyboard or MIDI controller

---

## Overview

1. **Full 18-section style playback & control.** Supports all four variations each of **Intro**, **Main**, **Fill-In**, and **Ending** (`A/B/C/D`), plus **Break**, with automatic section fallback and external command control.
2. **Headless / unattended operation.** Supports automatic startup via `sra.ini` (Linux) / `srawin.ini` (Windows), including true terminal-free background execution on Linux.
3. **Dedicated MIDI CTRL input & `ctrl.cfg` mapping.** Supports an optional second MIDI input device (`MIDI CTRL`) dedicated solely to triggering SRA commands without emitting notes, configurable via `ctrl.cfg`.
4. Provides real-time intelligent auto-accompaniment (simulates a live arranger keyboard).
5. Splits the keyboard into two zones: **Lower Channel** and **Upper Channel**.
6.
