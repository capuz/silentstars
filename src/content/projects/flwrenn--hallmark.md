---
repo: "flwrenn/hallmark"
name: "hallmark"
description: "Custom wireless Hall Effect 36-key split keyboard"
readmeQualityOk: true
url: "https://github.com/flwrenn/hallmark"
language: "C"
languages: ["C"]
languagePcts: [80]
topics: ["hall-effect", "keyboard", "nrf52840", "split-keyboard", "zephyr"]
stars: 6
forks: 0
openIssues: 36
closedIssues: 47
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-18T17:52:33Z"
lastCommitAt: "2026-12-29T00:13:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 91
undervaluedScore: 62
maintainers: ["flwrenn"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dc2e8a33db3d7c19effd6c64e7dac55f7cce546fb0ff0828a19d055f06908b7/flwrenn/hallmark"
---

# Hallmark

Wireless Hall Effect 36-key split keyboard. Analog sensing, rapid trigger, depth-based home row mods, 1ms LLPM wireless.

**Status:** `dev` has the firmware of both halves for Phase 1. The default build is the central: it scans its own half's sensors, receives the other half over UART, and sends USB keyboard reports. A build with `CONFIG_ROLE_PERIPHERAL=y` is the other half: it scans its sensors and sends them over UART. A build with `CONFIG_FAKE_SCAN=y` supplies the readings from a fake scan, for a board with nothing wired to it. A build of both halves with `CONFIG_LINK_RADIO=y` replaces the UART with an encrypted Bluetooth link for Phase 2. Of these, only the Bluetooth link has run on boards. Two bare SuperMinis, with made-up keys in place of the sensors, typed over it on a Mac. On the bench, the [Stage 6](https://github.com/flwrenn/hallmark/blob/HEAD/prototyping/README.md#stage-6-llpm-wireless-parallel) app ran LLPM between two SuperMinis at a true 1 ms interval, but no placement held 99.9% packet delivery in every window.
