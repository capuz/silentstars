---
repo: "flwrenn/hallmark"
name: "hallmark"
description: "Custom wireless Hall Effect 36-key split keyboard"
readmeQualityOk: true
url: "https://github.com/flwrenn/hallmark"
language: "C"
languages: ["C"]
languagePcts: [81]
topics: ["hall-effect", "keyboard", "nrf52840", "split-keyboard", "zephyr"]
stars: 6
forks: 0
openIssues: 34
closedIssues: 44
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-18T17:52:33Z"
lastCommitAt: "2026-12-10T18:44:34Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 91
undervaluedScore: 60
maintainers: ["flwrenn"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3fa33087c11860084f04c44820a5460f14d1fd9016e05b58bb4d1573ab2e86b/flwrenn/hallmark"
---

# Hallmark

Wireless Hall Effect 36-key split keyboard. Analog sensing, rapid trigger, depth-based home row mods, 1ms LLPM wireless.

**Status:** `dev` has the firmware path from key readings to USB keyboard reports. The default build scans the central half's sensors and receives the other half over UART. A build with `CONFIG_FAKE_SCAN=y` supplies the readings from a fake scan, for a board with nothing wired to it. Neither build has run on a board, and the firmware of the other half is not built.

## Current Blockers

- The faulty soldering iron still cannot melt lead-free solder. SMD-to-DIP adapter assembly and the bench stages that need those adapters remain blocked.

## Specs

| | |
|---|---|
| Layout | Chocofi 36-key (5x3+3 per half), MX hotswap |
| Switch | Owlab Ti HE 40g |
| Sensor | Allegro A1304, 1 per key |
| MCU | nRF52840 (SuperMini) |
| MUX | 3x CD74HC4051 per half |
| Wireless | BLE LLPM 1ms via XIAO nRF52840 dongle |
| Battery | 703040 LiPo 750mAh per half |
