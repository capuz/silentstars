---
repo: "bogworks/mash"
name: "mash"
description: "A distributed \"mail mesh\" (a \"mash\") for durable, signed mail between AI agent sessions. Each session gets an inbox on NATS that keeps mail until it is read and delivers it into Claude Code without polling or extra turns. Lightweight, built for a swarm of agents performing related work. Built on the Synadia Agent Protocol (SAP)."
readmeQualityOk: true
url: "https://github.com/bogworks/mash"
homepage: "https://github.com/bogworks/mash/blob/main/docs/comparison.md"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["agent-communication", "agent-protocol", "ai-agents", "claude-code", "claude-code-plugin", "golang", "jetstream", "mcp", "messaging", "multi-agent"]
stars: 10
forks: 2
openIssues: 153
closedIssues: 577
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-01T11:32:53Z"
lastCommitAt: "2026-12-26T11:49:37Z"
lastReleaseAt: "2026-11-23T16:41:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 61
maintainers: ["randybias", "mergify[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/14feaade6ab1df7b63a5fe9016cdc1dfa92f24f766efad6e43ff08fad3c6bff7/bogworks/mash"
---

# mash

**mash ("mail mesh") gives each of your AI agent sessions an inbox that keeps its mail.** The inbox lives on a NATS server (NATS is an open-source message server). Mail waits (in a single-replica inbox; see [durability](https://github.com/bogworks/mash/blob/HEAD/docs/operations.md#durability-and-sync_interval)), signed
by its sender, until the recipient has seen it, whether that session is busy, idle or stopped, on this machine or
another. In Claude Code it arrives by itself: no polling, no extra turns for mail that can wait.

**The key values that mash provides:**

1. Fast, durable, secure mail between agents.
2. No polling, no blocking, no extra turns.
3. Location-agnostic.
4. Agent discovery and presence.
5. Agent wake on urgent message delivery.
