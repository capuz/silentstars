---
repo: "DanimanX/Taitof3Decomp"
name: "Taitof3Decomp"
description: "Reverse Engineering & Decompilation Framework for Taito F3 Arcade System (Motorola MC68EC020)"
readmeQualityOk: true
url: "https://github.com/DanimanX/Taitof3Decomp"
language: "C"
languages: ["C"]
languagePcts: [98]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-21T12:35:17Z"
lastCommitAt: "2026-12-18T05:46:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 45
maintainers: ["DanimanX", "olivergrosche"]
openGraphImageUrl: "https://opengraph.githubassets.com/81d0061adc004c10d28b67aa32d3e22785ad0fc3e97fbbbcd5654cf061e5ebec/DanimanX/Taitof3Decomp"
---

# Taitof3Decomp — Taito F3 Arcade Decompilation Project

---

## Overview

**Taitof3Decomp** is a structured decompilation and reverse engineering framework targeting arcade games built on the **Taito F3 System** motherboard (1992–1998). Powered by a 32-bit **Motorola MC68EC020 @ 16 MHz** CPU, this hardware platform hosted some of the most influential titles of the 90s arcade era, including:

- 🚀 *Darius Gaiden*
- 🏢 *Elevator Action Returns*
- 🔮 *Puzzle Bobble 2 / 3 / 4* & *Bubble Bobble II*
- ⚡ *RayForce / Gunlock*
- 💎 *Cleopatra Fortune*
- 🥊 *Kaiser Knuckle*

The framework implements a closed-loop verification pipeline connecting **static binary analysis in Ghidra 12.1.4** with **dynamic emulation in MAME** via the Model Context Protocol (MCP), utilizing `astrobleem/mame-mcp` and `clearbluejar/pyghidra-mcp`.

---

## Progress

### Decompilation progress — Darius Gaiden (`dariusg`)

**100.0% decompiled · 0.0% remaining**  
`████████████████████████████████████████`
