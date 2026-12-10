---
repo: "Producdevity/sbc-port-overlay"
name: "sbc-port-overlay"
description: "it overlays numbers and graphs in your port/app/game for development purposes. Or for those who like numbers and graphs."
readmeQualityOk: true
url: "https://github.com/Producdevity/sbc-port-overlay"
language: "C"
languages: ["C"]
languagePcts: [89]
topics: ["arkos", "darkos", "handheld-linux", "knulli", "linux-arm", "linux-arm64", "muos", "portmaster", "r36s", "rocknix"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-13T19:47:58Z"
lastCommitAt: "2026-12-10T15:50:48Z"
lastReleaseAt: "2026-12-08T14:43:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 55
maintainers: ["Producdevity"]
openGraphImageUrl: "https://opengraph.githubassets.com/3dee43fa594a9d59a2e88236580e020d7d9595fd579843c124ea5319edd232ef/Producdevity/sbc-port-overlay"
---

# sbc-port-overlay

Settings menu and performance overlay for Linux ports on ARM handhelds
(muOS, KNULLI, ROCKNIX, Spruce, AmberELEC).

- Tap Menu to open it. Menu+button firmware hotkeys keep working.
- The menu has tabs: Overlay, Show, one per port page and About. L1 and R1
  switch tabs, and the menu saves when it closes.
- Every value is its own toggle: FPS, frame time, 1% low, frame graph, CPU and
  GPU load, clocks, temperature, RAM, the game's memory, battery and charging,
  and each port counter and indicator. Presets (Off, FPS, Basic, Graph, Full)
  set the toggles; the preset reads Custom when they match none.
- Rows and colours follow MangoHud: FPS is red below 30, yellow below 60 and
  green from there, and CPU and GPU load turn yellow at 60% and red at 90%. A
  colour change shows after it has held for a second.
- Ports can add their own settings pages and counters. Settings are saved per
  port.
- SDL's face buttons are positional inside the port: label-based mappings the
  overlay recognises (R36S on AmberELEC and PortMaster, muOS' retro layout,
  KNULLI's "SWITCH A/B and X/Y", ROCKNIX's default PortMaster layout) are
  rewritten at startup.
