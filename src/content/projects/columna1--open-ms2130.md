---
repo: "columna1/open-ms2130"
name: "open-ms2130"
description: "Open source 8051 custom firmware for the MacroSilicon / UltraSemi MS2130."
readmeQualityOk: true
url: "https://github.com/columna1/open-ms2130"
language: "C"
languages: ["C"]
languagePcts: [89]
stars: 18
forks: 5
openIssues: 3
closedIssues: 14
watchers: 2
contributors: 5
recentReleases: 7
createdAt: "2026-12-08T04:08:37Z"
lastCommitAt: "2026-12-25T03:58:36Z"
lastReleaseAt: "2026-12-20T02:13:32Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 52
maintainers: ["MajorP93", "columna1", "nirbhayagga"]
openGraphImageUrl: "https://opengraph.githubassets.com/13b54ae91b2c305a603d5a6657e86e65d8a321eb83863a6dfebfcf816ed64a5e/columna1/open-ms2130"
---

# open-ms2130

Open-source 8051 C firmware and hardware register reference for MacroSilicon / UltraSemi **MS2130** USB 3.0 HDMI capture sticks, written from scratch with SDCC.

Also check out my related project [llmon!](https://github.com/columna1/llmon) It's a low latency preview/monitor for video devices like this. It even has special functionality to view stats and change settings for devices running open-ms2130. In combination with this project, you can get latency down to around 30ms @60fps (~3 frames). You even get extra latency benefits on stock ms2130 firmware

> **Warning**
>
> **Always back up your existing SPI flash before flashing:** `open-ms2130-flash -r backup.bin` (see [Build & Flash](#build--flash)).
> Flashing custom firmware is at your own risk. While `open-ms2130` initializes the USB HID flasher before video/HDMI so updates stay over USB 3.0, a bad or interrupted flash requires an external SPI programmer (e.g. CH341A + SOIC8 clip) to recover.
