---
repo: "keesmod/ha-eufy-cam"
name: "ha-eufy-cam"
description: "Browse and play existing Eufy HomeBase recordings in Home Assistant. Events timeline, snapshots and on-demand WebRTC video/audio. HACS integration + local bridge."
readmeQualityOk: true
url: "https://github.com/keesmod/ha-eufy-cam"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [59, 26]
topics: ["camera", "eufy", "hacs", "home-assistant", "lovelace", "homebase", "recordings", "webrtc", "homebase3"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 106
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-09-05T21:40:42Z"
lastCommitAt: "2026-12-28T13:53:10Z"
lastReleaseAt: "2026-09-09T09:16:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 45
maintainers: ["keesmod", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac63ec24fbbf09e11d8f8cac6571d29cebfa1dbbd283e35efc760f8bf6c05cc0/keesmod/ha-eufy-cam"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/keesmod"]
---

# Eufy Security Viewer

View snapshots, watch live video with optional sound, and browse existing
HomeBase recordings in Home Assistant, for Eufy cameras connected to a
HomeBase 3 (T8030). This is an independent project, not affiliated with Eufy or
Anker.

[Install](#installation) · [Upgrade](#upgrading) · [Compatibility and help](#compatibility-and-help)

## What you get

- A camera entity for each supported Eufy camera, showing the latest received
  snapshot. The integration never wakes a camera by itself to refresh it. Its
  **Refresh snapshot** button wakes the camera for a new snapshot when you
  press it.
- Live video after a tap on the **Eufy Security Viewer** card, through WebRTC
  with optional sound. When WebRTC is unavailable or fails, the card shows JPEG
  video without sound.
- The **Eufy Events** card to browse and play existing HomeBase recordings
  across your cameras.
- Camera event entities, battery sensors, and HomeBase alarm and Guard Mode
  entities for automations. See [events and notifications](https://github.com/keesmod/ha-eufy-cam/blob/HEAD/docs/NOTIFICATIONS.md).
