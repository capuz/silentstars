---
repo: "romanrublev/turnrelay"
name: "turnrelay"
description: "Tunnel UDP through WebRTC TURN relays (VK Calls and others), disguised as call media, routed by sing-box"
readmeQualityOk: true
url: "https://github.com/romanrublev/turnrelay"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["censorship-circumvention", "go", "sing-box", "turn", "vk", "webrtc", "wireguard"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-09-14T15:41:25Z"
lastCommitAt: "2026-12-21T19:49:02Z"
lastReleaseAt: "2026-12-21T19:49:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 45
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/0fee3b63d64a3a8157a1c96d56fedd0b473ccd2d0c6bf9472fac2165b0a168f2/romanrublev/turnrelay"
---

[Русский](https://github.com/romanrublev/turnrelay/blob/HEAD/README.ru.md) · [Xray-core](https://github.com/romanrublev/turnrelay/blob/HEAD/xray/README.md) · [sing-box](https://github.com/romanrublev/turnrelay/blob/HEAD/singbox/README.md) · [Go API](https://github.com/romanrublev/turnrelay/blob/HEAD/docs/api-v1.md) · [Migration](https://github.com/romanrublev/turnrelay/blob/HEAD/docs/migration.md) · [Measurements](https://github.com/romanrublev/turnrelay/blob/HEAD/docs/benchmarks.md) · [Protocol](https://github.com/romanrublev/turnrelay/blob/HEAD/docs/protocol.md)

# TurnRelay Core

Embed a fixed-peer UDP session in a Go application. The host chooses the
peer and owns routing. TurnRelay manages TURN allocations, readiness, queueing,
network changes and shutdown. An independent session has one receiving queue.

**v1.0.0** · Go 1.27 · GPL-3.0 · [Roadmap](https://github.com/romanrublev/turnrelay/blob/HEAD/ROADMAP.md)

Use an authorized TURN server **and** a compatible remote node. The relay
forwards packets. The remote node understands TurnRelay's session framing.
A plain UDP service cannot serve as that node.
