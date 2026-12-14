---
repo: "jontntam-creator/energy-hub-card"
name: "energy-hub-card"
description: "Energy distribution card for Home Assistant"
readmeQualityOk: true
url: "https://github.com/jontntam-creator/energy-hub-card"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["energy-monitoring", "homeassistant", "lovelace"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-12T10:35:48Z"
lastCommitAt: "2026-12-14T19:50:34Z"
lastReleaseAt: "2026-12-14T09:58:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 21
maintainers: ["jontntam-creator"]
openGraphImageUrl: "https://opengraph.githubassets.com/329bf7266ecccc6e5ffb6cb0630ca7aa713178861cfce26b6a0f1d022942112d/jontntam-creator/energy-hub-card"
---

# Energy Hub Card

A Home Assistant Lovelace card that shows your whole house as a hub with every load around it, and animated pulses
running along each wire at a speed that follows the power flowing.

Without `solar_battery` the layout puts the car charger above the pylon and the battery at the bottom:

- Pylon for the grid, tall battery graphic (fill follows state of charge, purple shimmer while charging, outline glows
  green to red as discharge approaches the inverter limit)
- Optional solar panel icon: the sun, rays and panel cells light up in proportion to total output, with a cable to the house and (optionally) one straight to the battery, each with its own reading
- Grid-fed loads such as an EV charger sit above the pylon, fed from the grid rather than the battery
- Up to 19 loads in two rings around the house; outer connectors fork into two curves as the count grows
- Ring loads auto-hide when idle; each device keeps its colour; glow grows with power
