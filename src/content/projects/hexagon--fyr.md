---
repo: "Hexagon/fyr"
name: "fyr"
description: "Rugged off-grid companion: offline knowledge, maps, and communication."
readmeQualityOk: true
url: "https://github.com/Hexagon/fyr"
homepage: "https://fyr.guide"
language: "Rust"
languages: ["Rust", "JavaScript", "Vue"]
languagePcts: [56, 22, 22]
topics: ["ai-chat", "assistant", "kiwix", "knowledge", "maps", "off-grid", "offline", "survival", "wikipedia"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 26
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-07-17T20:28:27Z"
lastCommitAt: "2026-12-05T12:27:13Z"
lastReleaseAt: "2026-11-28T22:50:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 37
maintainers: ["Hexagon", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/04389f71383ab22330f2163958962a9e51d46ff442c051f6c422dc294890309f/Hexagon/fyr"
---

# Fyr

Fyr is an offline-first content platform for maps, books, and knowledge archives.
It runs as a local web server and works without internet once content is present.

> **Project status:** Fyr 1.0 is in **beta** (`1.0.0-beta.2`). Interfaces and workflows may still change before 1.0.0.

## Features

- Single-service deployment — no external database, cache server, or sidecar services required
- Offline maps with PMTiles and MBTiles
- Library with EPUB, PDF, Markdown, and ZIM reading
- Native Fyr ZIM reader service with server-side archive access
- Local AI assistant for GGUF models
- Download queue and local content management for maps, books, models, POI, and misc files
- Messages: a public board (with info/need/offer/alert posts, locations and pinned notices) plus end-to-end encrypted passphrase channels — no accounts, works on plain-HTTP hotspots
- Backup & restore of settings, POIs and messages from Settings (admin), plus device-to-device export of encrypted channel keys and reading progress
- Tools: unit converters and encryption/ciphering utilities (AES, Base64, ROT13, hashing) — fully offline on your local Fyr deployment
