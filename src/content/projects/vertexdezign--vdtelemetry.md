---
repo: "VertexDezign/VDTelemetry"
name: "VDTelemetry"
description: "Export game state and visulize with custom Terminal Application"
readmeQualityOk: true
url: "https://github.com/VertexDezign/VDTelemetry"
homepage: "https://vertexdezign.github.io/VDTelemetry/"
language: "Kotlin"
languages: ["Kotlin", "Lua"]
languagePcts: [62, 38]
topics: ["fs25", "ls25", "gameglass"]
stars: 12
forks: 0
openIssues: 14
closedIssues: 64
watchers: 3
contributors: 2
recentReleases: 3
createdAt: "2024-11-19T17:22:08Z"
lastCommitAt: "2026-12-22T10:37:06Z"
lastReleaseAt: "2026-12-08T21:03:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 76
maintainers: ["Grisu118", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/30ff4a1a678e268422e1bb10d272cda06ae412a10c5ca468336d37836e110007/VertexDezign/VDTelemetry"
---

# VDTelemetry

**Just want to run it?** → [Project page](https://vertexdezign.github.io/VDTelemetry/) ·
[Setup guide (English)](https://github.com/VertexDezign/VDTelemetry/blob/HEAD/docs/setup.en.md) ·
[Anleitung (Deutsch)](https://github.com/VertexDezign/VDTelemetry/blob/HEAD/docs/setup.de.md) · [Downloads](https://github.com/VertexDezign/VDTelemetry/releases)

A telemetry pipeline for **Farming Simulator 25**, in two parts:

- **[`vdTelemetry/`](https://github.com/VertexDezign/VDTelemetry/blob/HEAD/vdTelemetry/Readme.md)** — the in-game mod (Lua) that exports live game
  state to `vdTelemetry.json` and a set of sibling channel files, and takes commands back through a
  command channel.
- **[`VDTerminal/`](https://github.com/VertexDezign/VDTelemetry/blob/HEAD/VDTerminal/README.md)** — a Kotlin Multiplatform app that watches those files
  and renders a live web dashboard, on this machine or on a tablet or phone on the LAN.

The shared Kotlin model (`VDTerminal/shared/.../model/`) plus the `examples/json/` fixtures are
the contract between the two: changing the data shape means changing the Lua collectors and the
Kotlin model together, and refreshing the fixtures.
