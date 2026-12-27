---
repo: "nasa-runtime/naway"
name: "naway"
description: "A high-performance, resource-bounded Rust traffic and business gateway, with native gRPC edge fan-out and cluster communication via Relay, Redis Pub/Sub, and Redis Stream."
originalDescription: "高性能、资源有界的 Rust 流量与业务网关，支持原生 gRPC 边缘散出，以及 Relay、Redis Pub/Sub 和 Redis Stream 集群通信。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/nasa-runtime/naway"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-05T08:15:50Z"
lastCommitAt: "2026-12-27T15:28:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 47
maintainers: ["Nasa666999"]
openGraphImageUrl: "https://opengraph.githubassets.com/570017926d35b4b807763d90fb0adff99a8e11490190aedf94ffbae8f04efec8/nasa-runtime/naway"
---

# Naway

**Naway** is a resource-bounded Rust **traffic gateway + business gateway**. A single process serves HTTP, gRPC, WebSocket, and L4 forwarding. An independent management port provides YAML editing, CAS publishing, cluster convergence, and configuration rollback. The gRPC edge capability fans out opaque business messages according to subscription interest. The optional AI capability brings models, MCP tools, and A2A tasks under the same authentication, fixed-target, budget, and revocation boundaries. The all-in-one mode can start without connecting to external runtime-state services.
