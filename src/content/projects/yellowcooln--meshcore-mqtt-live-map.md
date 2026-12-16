---
repo: "yellowcooln/meshcore-mqtt-live-map"
name: "meshcore-mqtt-live-map"
description: "A self-hosted, real-time map for MeshCore networks. Visualize nodes, animated packet routes, network activity, and RF coverage using MQTT data."
readmeQualityOk: true
url: "https://github.com/yellowcooln/meshcore-mqtt-live-map"
homepage: "https://map.newenglandme.sh/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [60, 32]
topics: ["heatmap", "live-map", "lora", "mesh-network", "meshcore", "mqtt", "network-visualization", "packet-tracker", "rf-planning", "self-hosted"]
stars: 91
forks: 22
openIssues: 0
closedIssues: 35
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2025-12-24T04:31:18Z"
lastCommitAt: "2026-12-16T16:24:18Z"
lastReleaseAt: "2026-03-24T19:42:25Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 49
maintainers: ["yellowcooln", "dependabot[bot]", "tmcgee"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d39d50f9f726d65833f832df602669d54fadf5536767c64c902e2a2712a2953/yellowcooln/meshcore-mqtt-live-map"
fundingLinks: ["GITHUB:https://github.com/yellowcooln", "KO_FI:https://ko-fi.com/yellowcooln"]
---

Watch your MeshCore network in real time.<br />
  Self-hosted nodes, routes, activity, and radio-planning tools powered by MQTT.

## Features

- Live node markers, explicit device roles, node search, and MQTT presence indicators.
- Animated routes with 1-, 2-, and 3-byte hop prefixes, path filters, and packet details.
- Activity heatmaps, optional trails, retained route history, and incoming/outgoing peer statistics.
- Line-of-sight profiles and propagation tools for exploring terrain and antenna placement.
- Optional MeshMapper or legacy coverage layers, plus radar and wind overlays.
- Light, dark, topo, and satellite maps, shareable views, contact QR codes, and installable PWA support.
- Persistent state, optional automatic backups, customizable site metadata, and subpath hosting.

Routes come from decoded packet paths, not a survey of every possible RF link. Missing coordinates, missing hops, and ambiguous short prefixes can prevent lines from being drawn. Planning tools provide estimates, not guaranteed radio coverage.
