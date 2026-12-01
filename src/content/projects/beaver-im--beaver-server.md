---
repo: "beaver-im/beaver-server"
name: "beaver-server"
description: "Beaver IM (海狸 IM)｜Cross-platform, feature-complete, easy to customize, and a one-stop self-hosted instant messaging & real-time audio/video solution"
originalDescription: "海狸 IM (Beaver)｜全平台、功能齐全、易二开，一站式私有化即时通讯 & 实时音视频方案"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/beaver-im/beaver-server"
homepage: "https://beaver-im.github.io/beaver-docs/"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["go-zero", "golang", "microservice", "im", "chat", "chatbot", "chat-application", "chatapp", "beaverim"]
stars: 243
forks: 79
openIssues: 2
closedIssues: 4
watchers: 5
contributors: 4
recentReleases: 0
createdAt: "2025-01-03T17:00:06Z"
lastCommitAt: "2026-12-01T09:07:12Z"
lastReleaseAt: "2026-08-23T15:58:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 41
maintainers: ["wsrh8888"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d20d1d0c4c5d4a1a83d4f2ad27d5f017a8e6550db6b959795196862ec94fd34/beaver-im/beaver-server"
---

# Beaver IM

> For development and AI collaboration, please read the [Chinese engineering manual](https://github.com/beaver-im/beaver-server/blob/HEAD/docs/README.md) first: for go-zero, write `.api` / `.proto` files first, then use goctl to generate the wiring. Old versions and directory examples should be verified against the current source code and the manual.

Beaver IM core backend service. Built on the go-zero microservice architecture, it provides instant messaging backend services (REST / WebSocket / gRPC) for the Flutter mobile client and the Electron desktop client. `beaver-server` can run the core IM loop on its own. `beaver-server-package/` and `beaver-desktop-package/` are independent, optional value-added service/capability packages. Not deploying them does not affect normal use of core IM.

**Current version: [3.0.4](https://github.com/beaver-im/beaver-server/blob/HEAD/VERSION)** (the repository root [`VERSION`](https://github.com/beaver-im/beaver-server/blob/HEAD/VERSION) file is authoritative)

[English](https://github.com/beaver-im/beaver-server/blob/HEAD/README_EN.md) | [Chinese](https://github.com/beaver-im/beaver-server/blob/HEAD/README.md)

---
