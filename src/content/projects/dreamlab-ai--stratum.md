---
repo: "DreamLab-AI/stratum"
name: "stratum"
description: "A multi-tenant sovereign node in Rust: member-owned Solid pods, did:nostr identity, owner-signed grants, and approved applications run as isolated jobs on a rootless daemon. Pre-release (0.1.0-alpha.4, loopback only). Sibling of Agentbox in the VisionFlow estate."
readmeQualityOk: true
url: "https://github.com/DreamLab-AI/stratum"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["agents", "did-nostr", "multi-tenant", "nostr", "pre-release", "rust", "self-hosted", "solid"]
stars: 9
forks: 0
openIssues: 5
closedIssues: 33
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-03T17:19:57Z"
lastCommitAt: "2026-12-28T13:52:04Z"
lastReleaseAt: "2026-12-14T20:54:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 57
maintainers: ["jjohare", "claude", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ed26576fad2632edc028c4e151d6a202620ee82f2cc7db191445ad81311da4b/DreamLab-AI/stratum"
---

# Stratum

### One machine. Many people. Everyone keeps their own data.

**A shared Linux node for private AI coding workspaces, member-owned Solid pods, sealed scheduled jobs and federated collaboration.**

**Rust** (`unsafe` forbidden) · **AGPL-3.0-only** · [`v0.1.0-alpha.31`](https://github.com/DreamLab-AI/stratum/releases/tag/v0.1.0-alpha.31) · **64 optional skills (17 modules)** · [Host results](#maturity)

[Try the animation](#see-it-in-your-terminal) · [At a glance](#at-a-glance) · [Operator TUI](#operator-tui) · [Capabilities](#capabilities-tour) · [VisionFlow](#where-stratum-sits-in-visionflow) · [Get started](#get-started) · [Trust model](#who-you-trust)

Stratum turns a single Linux host into a sovereign multi-tenant node. Attach from a laptop, leave a build or agent session running, and pick it up from another terminal. Each member brings a `did:nostr` key, owns a personal [Solid pod](https://solidproject.org/), and signs grants that decide which approved applications may read or write specific folders. The operator runs the host, invites members and approves software — with every administrative action recorded in a hash-chained audit log.
