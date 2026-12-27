---
repo: "beaver-im/beaver-server"
name: "beaver-server"
description: "Beaver IM (Beaver)｜Full-platform, feature-complete, easy to customize, one-stop private instant messaging & real-time audio/video solution"
originalDescription: "海狸 IM (Beaver)｜全平台、功能齐全、易二开，一站式私有化即时通讯 & 实时音视频方案"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/beaver-im/beaver-server"
homepage: "https://beaver-im.github.io/beaver-docs/"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["go-zero", "golang", "microservice", "im", "chat", "chatbot", "chat-application", "chatapp", "beaverim"]
stars: 243
forks: 78
openIssues: 2
closedIssues: 4
watchers: 5
contributors: 4
recentReleases: 1
createdAt: "2025-01-03T17:00:06Z"
lastCommitAt: "2026-12-27T12:40:40Z"
lastReleaseAt: "2026-12-27T12:32:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 43
maintainers: ["wsrh8888"]
openGraphImageUrl: "https://opengraph.githubassets.com/c80e729e47c7632ff02fdada2638ea325137d810228597c1c36a4e25661c8e44/beaver-im/beaver-server"
---

# Beaver IM

> For development and AI collaboration, please read the [Chinese engineering manual](https://github.com/beaver-im/beaver-server/blob/HEAD/docs/README.md) first: with go-zero, write the `.api` / `.proto` files first, then use goctl to generate the wiring. For older versions and directory examples, the current source code and the manual's verification notes are authoritative.

The Beaver IM backend core service. Built on the go-zero microservice architecture, it provides the instant messaging backend (REST / WebSocket / gRPC) for the Flutter mobile client and the Electron desktop client. `beaver-server` can run the core IM loop on its own. `beaver-server-package/` and `beaver-desktop-package/` are independent, optional value-added service / capability packages. Deploying them is not required, and not deploying them does not affect normal use of core IM.

**Current version: [3.1.0](https://github.com/beaver-im/beaver-server/blob/HEAD/VERSION)** (the repository root [`VERSION`](https://github.com/beaver-im/beaver-server/blob/HEAD/VERSION) file is authoritative)
