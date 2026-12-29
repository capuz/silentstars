---
repo: "DoganM95/SJ1-Touch-Module"
name: "SJ1-Touch-Module"
description: "An add-on pcb module to add touch control to the awgem sj1 soldering iron."
readmeQualityOk: true
url: "https://github.com/DoganM95/SJ1-Touch-Module"
language: "C"
languages: ["C"]
languagePcts: [100]
topics: ["pcb"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-02-15T18:25:56Z"
lastCommitAt: "2026-12-29T15:42:13Z"
lastReleaseAt: "2026-12-29T15:42:18Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 35
maintainers: ["DoganM95"]
openGraphImageUrl: "https://opengraph.githubassets.com/972837126ce2a72f8353a20d053f1d3911eeaba034d4a1a244d5f49a4b877741/DoganM95/SJ1-Touch-Module"
---

# Intro

This module adds touch based control to the awgem sj1 soldering iron. The tip only heats to the target temperature, while being held by hand, see demo below.

## Shop

The assembled pcb can be bought [here](https://www.etsy.com/de-en/listing/1868701344/touch-mod-for-sj1-soldering-iron?ref=listings_manager_grid)
 
## Visual Overview

## Key Features

- **Add-on**: The PCB is made to overlay on the original one and mounted by solder spots, together with their connections.
- **Direct connections**: The pins on the pcb directly connect to the function points that it needs to function properly.
- **Minimal modification**: The iron's pcb needs minimal modification, like removal of a mosfet
- **Programmable touch IC (since v2.0)**: An ATtiny10 replaces the TTP223-BA6, with adjustable sensitivity and a safety cutoff, see [Firmware](#firmware)
