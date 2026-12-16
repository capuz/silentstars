---
repo: "Kpa-clawbot/CoreScope"
name: "CoreScope"
description: "MeshCore mesh network analyzer — live packet visualization, VCR replay, channel decryption, node health, analytics"
readmeQualityOk: true
url: "https://github.com/Kpa-clawbot/CoreScope"
language: "JavaScript"
languages: ["JavaScript", "Go"]
languagePcts: [49, 46]
stars: 237
forks: 89
openIssues: 48
closedIssues: 1178
watchers: 6
contributors: 48
recentReleases: 0
createdAt: "2026-03-18T19:27:06Z"
lastCommitAt: "2026-12-16T09:09:37Z"
lastReleaseAt: "2026-03-22T08:38:43Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 35
maintainers: ["efiten", "n30nex", "anieto"]
openGraphImageUrl: "https://opengraph.githubassets.com/92fe3c5a9f5986b8a70c704159acf309a7a803c8c606a056f92bab9e7a3f47c7/Kpa-clawbot/CoreScope"
---

# CoreScope

> High-performance mesh network analyzer powered by Go. Sub-millisecond packet queries, ~300 MB memory for 56K+ packets, real-time WebSocket broadcast, full channel decryption.

Self-hosted, open-source MeshCore packet analyzer. Collects MeshCore packets via MQTT, decodes them in real time, and presents a full web UI with live packet feed, interactive maps, channel chat, packet tracing, and per-node analytics.

## ⚡ Performance

The Go backend serves its packet and analytics API from an in-memory packet store with 7 indexes (hash, txID, obsID, observer, node, path hop, payload type). SQLite is for persistence only — reads never touch disk.
