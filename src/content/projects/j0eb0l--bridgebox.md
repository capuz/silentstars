---
repo: "J0eB0l/BridgeBox"
name: "BridgeBox"
description: "A small board that connects a stock Bambu AMS to your Klipper printer through AFC-Klipper-Add-On. No modifications to the AMS required."
readmeQualityOk: true
url: "https://github.com/J0eB0l/BridgeBox"
language: "HTML"
languages: ["HTML"]
languagePcts: [100]
stars: 9
forks: 1
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-10-22T11:13:21Z"
lastCommitAt: "2026-12-28T13:34:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 35
maintainers: ["J0eB0l"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2c026eacd4309988e88050a777f4900efabe8f05b4094b25ca0f31216cb01cf/J0eB0l/BridgeBox"
---

# BridgeBox

BridgeBox connects a stock Bambu AMS to a Klipper printer through AFC-Klipper-Add-On (AFC). No need to Open<sup>the</sup>AMS, replace its board, or change its firmware.

Running on hardware: AMS 1, AMS 2 Pro, AMS HT, AMS Lite, BMCU, and Bambu's filament switch.

The full page: **[bridgebox.dev](https://bridgebox.dev/)**

Setting it up with AFC: **[bridgebox.dev/docs](https://bridgebox.dev/docs/)**

## BridgeBox overview

## Why BridgeBox?

Bambu makes useful AMS hardware, but normally you need a Bambu printer to use it. You can't just plug an AMS into a Klipper machine and expect it to work.

BridgeBox gives Klipper users another option. Whether you're running a Voron, a custom build, or another AFC-compatible printer, you can use an AMS without swapping its electronics.

## How it works

BridgeBox plugs into the four-pin connector on the filament buffer, where a Bambu printer would normally connect. It communicates with the AMS over its existing connection while AFC handles everything from Klipper.
