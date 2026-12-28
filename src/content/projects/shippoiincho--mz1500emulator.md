---
repo: "shippoiincho/mz1500emulator"
name: "mz1500emulator"
description: "SHARP MZ-1500 Emulator for Raspberry Pi Pico"
originalDescription: "SHARP MZ-1500 Emulator for Raspberry Pi Pico"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/shippoiincho/mz1500emulator"
language: "C"
languages: ["C", "C++"]
languagePcts: [77, 23]
topics: ["raspberry-pi-pico", "retrocomputing"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-08-29T00:41:47Z"
lastCommitAt: "2026-12-28T07:56:02Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 35
maintainers: ["shippoiincho"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6b7874274f135091a686ad879dc3b86b745859801ad4bf287ed3a0baa627e12/shippoiincho/mz1500emulator"
---

MZ-1500 Emulator for Raspberry Pi Pico
---

This is an emulator for the SHARP MZ-700/1500.
It implements the following features.

- Main RAM (64KB)
- VRAM
- PCG (MZ-1500)
- Tape
- QD (read only)
- FD (read only)
- Beep
- PSG
- RAM file (MZ-1R18)

The speed has not been tuned. The CPU is simply a few tens of percent faster than the real machine, and drawing is slightly slower, so the two should roughly balance out.

---
# Wiring, etc.

This is the same as the BML3 and FM-7 emulators.

- GPIO0 VGA: H-SYNC
- GPIO1 VGA: V-SYNC
- GPIO2 VGA: Blue
- GPIO3 VGA: Red
- GPIO4 VGA: Green
- GPIO6 Audio

Insert a resistor of about 220 to 270 ohm in series with each VGA RGB signal.
Connect the Pico's GND to the GND of the VGA and Audio connections.

---
# Keyboard

Connect a USB keyboard to the Pico's USB port via an OTG cable or similar.
Keys that do not exist on a USB keyboard are assigned as follows:

- 英数 (Eisu) → Tab
- カナ (Kana) → カタカナ・ひらがな (Katakana/Hiragana)
- GRAPH → ALT

Pressing F12 opens the menu screen.
From there you can operate QD images and MZT images.

---
