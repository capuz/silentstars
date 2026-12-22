---
repo: "josemalm32/bmw-cic-androidauto"
name: "bmw-cic-androidauto"
description: "Implementation of Android Auto in the BMW CIC Navigation System (2009–2013)"
readmeQualityOk: true
url: "https://github.com/josemalm32/bmw-cic-androidauto"
language: "C"
languages: ["C", "Assembly"]
languagePcts: [52, 30]
stars: 342
forks: 96
openIssues: 93
closedIssues: 26
watchers: 16
contributors: 8
recentReleases: 4
createdAt: "2026-11-09T21:44:12Z"
lastCommitAt: "2026-12-21T21:23:29Z"
lastReleaseAt: "2026-12-02T13:45:45Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 77
undervaluedScore: 25
maintainers: ["josemalm32", "DutchE91", "K2xan"]
openGraphImageUrl: "https://opengraph.githubassets.com/49ff8b4d16e48de8de1ec7ba8e633df2fcda9114adcfd40b1b096babe52b2493/josemalm32/bmw-cic-androidauto"
---

# AAPlugin: Android Auto for BMW CIC HIGH

Native plugin that runs **wired Android Auto** on the screen of a BMW with a **CIC HIGH**
head unit (SH4, QNX 6.3.2). No extra hardware, no screen replacement: it uses the CIC's own
video DSP (TI DM642) to decode the picture, the car's audio path, the iDrive controller and
the steering-wheel buttons.

> [Versión en español](https://github.com/josemalm32/bmw-cic-androidauto/blob/HEAD/README.es.md)

## What you get

| | |
|---|---|
| **Video** | H.264 decoded on the CIC's DSP by our own decoder, straight to the display layer. **720p** on every supported DSP image, 25 fps with flow control. |
| **Audio** | AA music, navigation and assistant through the car speakers. Choose **AA Audio** (music over USB, on the CIC's music DSP) or **BT Audio** (music over the car's Bluetooth). |
| **Microphone** | Car microphone streamed to the phone: Google Assistant, voice search, replies. |
