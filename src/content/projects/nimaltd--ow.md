---
repo: "nimaltd/ow"
name: "ow"
description: "Non-Blocking One-wire (1-Wire) Library for STM32"
readmeQualityOk: true
url: "https://github.com/nimaltd/ow"
homepage: "https://github.com/NimaLTD/ow"
language: "C"
languages: ["C"]
languagePcts: [100]
topics: ["1-wire", "1-wire-bus", "1-wire-master", "cubemx", "hal", "library", "one-wire", "one-wire-protocol", "pack", "stm32"]
stars: 41
forks: 4
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2025-08-23T09:19:05Z"
lastCommitAt: "2026-12-14T19:51:25Z"
lastReleaseAt: "2026-12-14T17:16:20Z"
status: "thriving"
tags: ["funded"]
healthScore: 80
undervaluedScore: 31
maintainers: ["nimaltd"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f2254b74fafe03674158bb35c8ea0e4ee71b4a6680446b6da1578b64b479d8f/nimaltd/ow"
fundingLinks: ["GITHUB:https://github.com/nimaltd", "KO_FI:https://ko-fi.com/nimaltd"]
---

# 🔗 ow

A 1-Wire bus master for any GPIO pin, written in C for the STM32 HAL.

Find the devices on the bus, then send them commands and read their answers, each with one call. A timer interrupt moves the bits, so your code is free while the bus works. It works on any STM32 family, bare metal or with FreeRTOS or ThreadX.

---

## ✨ What you get

- Any GPIO pin, or two of them for a bus behind an isolator
- `ow_search()` finds every device on the bus, any number of them, or only one
  family, and checks each ROM code by its CRC
- `ow_xfer()` sends a command to one device or to all of them, with as many bytes
  to write and to read as you like, straight from and into your own buffers
- Blocking or not, per call. `ow_xfer()` and `ow_search()` return once done.
  `ow_xfer_nb()` and `ow_search_nb()` return at once, and `ow_process()` tells you
  when the job has ended
- No configuration file.
