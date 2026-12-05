---
repo: "FootprintAI/Containarium"
name: "Containarium"
description: "Open-source agent runtime — SSH-native isolation, eBPF egress policy, Kubernetes + LXC backends, GPU passthrough, MCP-native CLI"
readmeQualityOk: true
url: "https://github.com/FootprintAI/Containarium"
homepage: "https://containarium.dev"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["lxc", "multi-tenant", "ssh", "agent-native", "agentic-ai", "agent-sandbox", "ai-agents", "claude", "code-sandbox", "cursor"]
stars: 321
forks: 61
openIssues: 209
closedIssues: 1096
watchers: 0
contributors: 33
recentReleases: 0
createdAt: "2025-12-28T23:58:47Z"
lastCommitAt: "2026-12-05T11:21:49Z"
lastReleaseAt: "2026-02-28T04:21:49Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 96
undervaluedScore: 37
maintainers: ["hsinatfootprintai", "dependabot[bot]", "NopeCharon"]
openGraphImageUrl: "https://opengraph.githubassets.com/abcd03a769cd9ea7d8d7878cb3067cdde10f91f10056ddeea689df29c2c3b1be/FootprintAI/Containarium"
---

# Containarium — Agent Runtime

> **Open-source agent runtime** · SSH-native isolation · eBPF egress policy · Kubernetes + LXC · MCP-native CLI · GPU passthrough

🌐 **Project site:** [containarium.dev](https://containarium.dev) · 🎬 **55s demo:** [youtu.be/IBDDD_tb8FY](https://youtu.be/IBDDD_tb8FY) · 🚀 **Live app:** [helloworld.demo.containarium.dev](https://helloworld.demo.containarium.dev)

**The open-source, self-hostable agent runtime for AI agents.**
Each agent gets a persistent, SSH-reachable box in an unprivileged container, with an opt-in per-tenant eBPF egress policy, audit-logged denials, and a model gateway that keeps provider API keys out of the box. What is on by default, and what each claim rests on, is in [`docs/security/CLAIMS.md`](https://github.com/FootprintAI/Containarium/blob/HEAD/docs/security/CLAIMS.md).

Bring your own agent — Cursor, Claude Code, OpenCode, your own MCP client.
We run the box.
