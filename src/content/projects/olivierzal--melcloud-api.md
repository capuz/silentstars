---
repo: "OlivierZal/melcloud-api"
name: "melcloud-api"
description: "MELCloud API for Node.js"
readmeQualityOk: true
url: "https://github.com/OlivierZal/melcloud-api"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["api", "melcloud", "nodejs"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-04-29T11:09:24Z"
lastCommitAt: "2026-12-21T19:48:53Z"
lastReleaseAt: "2026-04-20T21:12:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 73
maintainers: ["OlivierZal", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/816f3fd553455f8f9edef846a4890ea40f459d11a8b47a2b6d040ed3421e2fd7/OlivierZal/melcloud-api"
discussionCount: 0
---

# @olivierzal/melcloud-api

A typed Node.js client for the [MELCloud](https://app.melcloud.com/) and [MELCloud Home](https://melcloudhome.com/) APIs, providing access to Mitsubishi Electric air-to-air (Ata), air-to-water (Atw) and energy recovery ventilation (Erv) devices.

## Features

- **Two APIs, one package**: `ClassicAPI` for MELCloud Classic, Mitsubishi Electric's original MELCloud service, and `HomeAPI` for MELCloud Home.
- **Three kinds of units**: air-to-air and air-to-water on both APIs, energy recovery ventilation on MELCloud Classic only.
- **Read and control**: one unit, or a whole building at once (a floor or an area too on MELCloud Classic).
- **One vocabulary**: frost protection, holiday mode, error log, charts, air-to-air groups and air-to-water state have the same shape on both APIs.
- **Charts and energy**: energy, temperatures, operation modes and Wi-Fi signal as chart data, and hourly energy in kWh on MELCloud Home.
- **Session handling**: the session is renewed before it expires and restored after a restart when you provide a store.
- **Failure handling**: a read returns a `Result` to branch on, a write throws a typed error.
