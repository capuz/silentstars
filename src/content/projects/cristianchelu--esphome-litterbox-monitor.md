---
repo: "cristianchelu/esphome-litterbox-monitor"
name: "esphome-litterbox-monitor"
description: "A smart litterbox monitor powered by ESPHome and an ESP32. With PoopSense."
readmeQualityOk: true
url: "https://github.com/cristianchelu/esphome-litterbox-monitor"
language: "C++"
languages: ["C++"]
languagePcts: [100]
stars: 21
forks: 2
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-05-12T18:40:03Z"
lastCommitAt: "2026-12-27T15:42:49Z"
status: "thriving"
tags: []
healthScore: 68
undervaluedScore: 29
maintainers: ["cristianchelu", "BrianOslinker"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fef8fb4e2ce1519740326e61804a43aedadbde7e0646e11be1a2cab689c89df/cristianchelu/esphome-litterbox-monitor"
---

# ESPHome Litterbox Monitor

A DIY smart litterbox: four load cells under the box, an HX711, and an
ESP32 running ESPHome. A state analyzer on the chip turns the raw 10 Hz
weight signal into everything listed below — no camera, no cloud, no
external compute — and surfaces it in Home Assistant as native sensors,
buttons, and actions.

## Features

- **Knows which cat is which.** Identifies visiting cats by weight (up to 5)
  and tracks each cat's weight over time — no collars, no cameras.
- **Logs every visit.** Per-cat daily counts of visits, pees, and poops,
  plus visit duration and total visits since the last scoop.
- ***PoopSense.*** Tells #1 from #2 using nothing but the weight signal.
  [How it works ->](https://github.com/cristianchelu/esphome-litterbox-monitor/blob/HEAD/docs/POOPSENSE.md)
- **Tells you when to scoop.** Tracks how much waste has piled up since the
  last clean — and detects the clean itself, so the counters reset on their
  own when you scoop.
- **Tells you when to deep clean, and notices when you do.** Configurable
  reminder for full litter changes; put the washed box back empty and the
  timer restarts on its own.
