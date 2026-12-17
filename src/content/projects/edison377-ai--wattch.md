---
repo: "Edison377-ai/Wattch"
name: "Wattch"
description: "A tiny macOS menu bar battery wattage meter — real-time power draw, charge limit (80-100%), one-click Low Power Mode. Native Swift, no network, no telemetry."
originalDescription: "A tiny macOS menu bar battery wattage meter — real-time power draw, charge limit (80-100%), one-click Low Power Mode. Native Swift, no network, no telemetry."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Edison377-ai/Wattch"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
topics: ["battery", "charge-limit", "iokit", "macos", "menu-bar", "swift", "swiftui", "utility"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-07T06:51:22Z"
lastCommitAt: "2026-12-17T10:25:28Z"
lastReleaseAt: "2026-12-17T10:25:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 23
maintainers: ["Edison377-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/89f68ac3b83ecd6ed848733e8aeae7417ac17fae3b10ec2547f8dc7c8aef1dd0/Edison377-ai/Wattch"
---

# Wattch

> **watt + watch** — a battery wattage meter for macOS that lives in the menu bar.

It's more than "X% remaining": Wattch shows how many watts the battery is actually delivering or receiving right now, how many watts the adapter is feeding in, and how many watts the system is consuming, and puts the **charge limit** and **Low Power Mode** within a single click.

## Features

- **Real-time power**: battery charge/discharge wattage, adapter input power, system load, and the current actual power source: adapter power, battery power, or "adapter underpowered, battery topping up". All three power readings come from fast SMC sampling and refresh every second.
- **Resident in the menu bar**: three icon styles (number inside battery / battery icon + percentage / number only). "Number inside battery" is drawn like the native system battery: no outline, a translucent track underneath with a solid charge level on top, and the number and lightning bolt cut out from both layers.
