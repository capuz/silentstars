---
repo: "OrigamiDream/homebridge-coway"
name: "homebridge-coway"
description: "Homebridge plugin for Coway purifier devices"
readmeQualityOk: true
url: "https://github.com/OrigamiDream/homebridge-coway"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [63, 32]
stars: 5
forks: 3
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-05-26T13:34:29Z"
lastCommitAt: "2026-12-28T13:52:35Z"
lastReleaseAt: "2024-05-06T14:12:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 62
maintainers: ["OrigamiDream", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c953809ec2ade9cd24b4dfdf31628f7f97dbb1436c6742f7f8f13a0f3c47920e/OrigamiDream/homebridge-coway"
---

Homebridge Coway is a homebridge plugin to support Coway purifier products in Apple Home Ecosystem.
Features include water purifiers with locks and air purifiers with air quality, humidity, temperature, and more.

## Homebridge compatibility

The plugin supports Homebridge 1.x starting at 1.8.0 and Homebridge 2.x. It uses HomeKit (HAP) and keeps the existing `Coway` platform name and accessory IDs.

Use Node.js 22.12 or later in the 22.x line, 24.x, or 26.x. Choose a version supported by your Homebridge release too. [Homebridge 2.6.0](https://github.com/homebridge/homebridge/blob/v2.6.0/package.json) requires at least 22.20 on the 22.x line.

## Coway ID and IoCare+

The Korean IoCare+ integration selects an air or water purifier driver from the device family and category reported by Coway. Model names appear in HomeKit. Product codes are never required for discovery. Existing username/password configurations still select legacy sign-in. Coway ID never falls back to password sign-in.
