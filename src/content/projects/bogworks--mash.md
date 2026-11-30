---
repo: "bogworks/mash"
name: "mash"
description: "A distributed \"mail mesh\" (a \"mash\") for durable, signed mail between AI agent sessions. Each session gets an inbox on NATS that keeps mail until it is read and delivers it into Claude Code without polling or extra turns. Lightweight, built for a swarm of agents performing related work. Built on the Synadia Agent Protocol (SAP)."
readmeQualityOk: true
url: "https://github.com/bogworks/mash"
homepage: "https://github.com/bogworks/mash/blob/main/docs/comparison.md"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["agent-communication", "agent-protocol", "ai-agents", "claude-code", "claude-code-plugin", "golang", "jetstream", "mcp", "messaging", "multi-agent"]
stars: 8
forks: 0
openIssues: 82
closedIssues: 275
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-01T11:32:53Z"
lastCommitAt: "2026-11-30T12:09:36Z"
lastReleaseAt: "2026-11-23T16:41:00Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 60
maintainers: ["randybias", "mergify[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef7cf901b824623438344a55bc4ea7ae0a7697a691d6114ef8f940b83089a5ce/bogworks/mash"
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
