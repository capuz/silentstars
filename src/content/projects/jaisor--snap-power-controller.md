---
repo: "jaisor/SNAP_Power_Controller"
name: "SNAP_Power_Controller"
description: "KiCad 10 solar 1S LiPo charger: CN3791 MPPT, up to 4x 5V panels, INA219 I2C power monitor"
readmeQualityOk: true
url: "https://github.com/jaisor/SNAP_Power_Controller"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [65, 35]
stars: 11
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-10-28T20:00:48Z"
lastCommitAt: "2026-12-13T19:20:59Z"
lastReleaseAt: "2026-11-21T00:40:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 56
maintainers: ["jaisor", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/fab202dcbcb8dc648f81be992a4b6a2ca30f4f7579a07a3f512839b46920381e/jaisor/SNAP_Power_Controller"
---

# SNAP Power Controller

A small solar charger board for a single-cell (1S) Li-ion/LiPo battery, built for solar-powered LoRa mesh nodes such as [SNAP v1.2](https://makerworld.com/en/models/3360988-snap-v1-2-solar-node-adaptable-platform-2x200ma). Up to four 6V panels feed a CN3791 MPPT buck charger. A switched output powers the node, and an INA3221 reports the battery's and the panels' voltage and current over I2C.

Designed in KiCad 10.

> **Status:** the schematic is complete and passes ERC. The PCB is a new, smaller layout (36.4 × 23.6 mm, 1mm corner chamfers, four M2 mounting holes, two layers), **placed by hand and routed**, with no DRC errors. Boards made from the [v1.1 release](https://github.com/jaisor/SNAP_Power_Controller/releases/tag/v1.1) files have been built. They pass bench tests without sun (battery alone, battery and load, and battery, load and panels) and charge in sun, with up to 190–200mA from two 5V 200mA panels in a SNAP enclosure. Two v1.1 boards have been in a field test since Dec.
