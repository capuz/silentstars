---
repo: "yunkya2/x68kzremotedrv"
name: "x68kzremotedrv"
description: "X68000Z Remote Drive service with Raspberry Pi Pico W"
originalDescription: "X68000Z Remote Drive service with Raspberry Pi Pico W"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/yunkya2/x68kzremotedrv"
language: "C"
languages: ["C"]
languagePcts: [95]
topics: ["raspberrypipicow", "x68000", "x68000z"]
stars: 22
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-08-04T14:19:29Z"
lastCommitAt: "2026-12-18T15:08:28Z"
lastReleaseAt: "2023-11-05T14:51:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 40
maintainers: ["yunkya2", "j3tm0t0"]
openGraphImageUrl: "https://opengraph.githubassets.com/d51a124b2fc36f2c11f65b2a5d270bfcde597431140f0d3c508fb636e2fb1c52/yunkya2/x68kzremotedrv"
---

# x68kzremotedrv - X68000Z Remote Drive service with Raspberry Pi Pico W

※ As a successor application, we have published [めもりんく君Z](https://github.com/yunkya2/x68kzmemolink).
It adds support for network connection using the Pico W, Mimic X-app integration, and other features.

## Overview

Using the Pseudo SCSI feature supported in the ver.1.3.1 emulator of [X68000Z](https://www.zuiki.co.jp/x68000z/), this makes files on Windows PCs on the network available as SCSI disk images or remote drives.

The X68000Z has no network functionality, but the single-board computer [Raspberry Pi Pico W](https://www.raspberrypi.com/documentation/microcontrollers/raspberry-pi-pico.html), which has a wireless LAN, presents network-shared files to the X68000Z as HDS files on a USB memory device. This allows the X68000Z to indirectly use resources on the network.
