---
repo: "madhukartemba/RD-03E"
name: "RD-03E"
description: "RD-03E Radar Sensor Library"
readmeQualityOk: true
url: "https://github.com/madhukartemba/RD-03E"
language: "C++"
languages: ["C++"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2025-01-10T16:26:07Z"
lastCommitAt: "2026-12-08T13:45:30Z"
lastReleaseAt: "2026-12-08T13:45:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["madhukartemba"]
openGraphImageUrl: "https://opengraph.githubassets.com/c47e7505f10c2f8b85443693015ab558df2d73775790e0dfaae9b93cb6b0d182/madhukartemba/RD-03E"
---

# RD-03E

Arduino / PlatformIO driver for the **Ai-Thinker [RD-03E](https://docs.ai-thinker.com/en/Rd-03E/index.html)**
24 GHz mmWave radar (ranging firmware). It reads presence and distance, filters out
small movements in software, and sets the module's detection sensitivity over UART.

## Features

- **Presence and distance.** Absent / moving / stationary status and target distance, with a robust frame parser (no dropped frames, always uses the newest report).
- **Reduced-motion / night mode.** A distance-based filter that ignores small movements, such as turning over in bed, and reports only *significant motion*, such as getting up and walking away.
- **Hardware sensitivity.** Sets the radar's detection thresholds with a single percentage, or reads back all module parameters.
- **Non-intrusive.** No dynamic allocation and no background tasks; call `run()` from your loop.

## Installation

**PlatformIO** (`platformio.ini`):

```ini
lib_deps = https://github.com/madhukartemba/RD-03E.git
```

**Arduino IDE**: *Sketch → Include Library → Add .ZIP Library…* and select a ZIP of this repository.
