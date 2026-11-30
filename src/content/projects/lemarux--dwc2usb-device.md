---
repo: "LemaruX/dwc2usb.device"
name: "dwc2usb.device"
description: "PiStorm Emu68 USB driver for the Raspberry Pi 3 (A/A+/B/B+) and Zero 2 W"
readmeQualityOk: true
url: "https://github.com/LemaruX/dwc2usb.device"
language: "C"
languages: ["C"]
languagePcts: [98]
stars: 15
forks: 2
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-09-27T14:40:33Z"
lastCommitAt: "2026-11-30T19:32:23Z"
lastReleaseAt: "2026-10-29T15:31:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 84
undervaluedScore: 36
maintainers: ["LemaruX"]
openGraphImageUrl: "https://opengraph.githubassets.com/0528a0f6f9fb46ea4cd9a4efd33b4fac51ddf36d2360827dde36779db7ce146d/LemaruX/dwc2usb.device"
fundingLinks: ["KO_FI:https://ko-fi.com/lemaru"]
---

# dwc2usb.device

A USB host controller driver for **Poseidon** (and **Neptune**), for Amigas
accelerated by a **PiStorm running Emu68** on a **Raspberry Pi 3-family**
board (Pi Zero 2 W, Pi 3A+, Pi 3B). It drives the Pi's own USB controller, the
Synopsys DWC2, so the USB stack can use keyboards, mice, hubs, mass storage,
USB audio and more through it.

**Version 0.12, build 1636. This is a test release.** It works well on the
machines it has been tested on, but it has not seen many setups yet. Reports
are welcome: see [Reporting a problem](#reporting-a-problem).

Pi 4 / CM4 users do not need this: use the Emu68 xHCI driver instead.
