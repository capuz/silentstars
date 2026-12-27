---
repo: "SingularityX-Evolution/hybridbox"
name: "hybridbox"
description: "Self-hosted microVM sandboxes for AI coding agents: one control plane over your Linux (Firecracker) and Apple Silicon Mac (Lima/VZ) machines. MIT. Share one computer, use a whole cluster."
readmeQualityOk: true
url: "https://github.com/SingularityX-Evolution/hybridbox"
homepage: "https://hybridbox.singularity-x.ai"
language: "Go"
languages: ["Go"]
languagePcts: [68]
topics: ["ai-agents", "apple-virtualization", "distributed-computing", "firecracker", "golang", "microvm", "sandbox", "self-hosted", "claude-code", "coding-agents"]
stars: 26
forks: 5
openIssues: 10
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-21T09:35:45Z"
lastCommitAt: "2026-12-27T15:28:46Z"
lastReleaseAt: "2026-12-26T17:50:40Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["Airine", "wchwawa"]
openGraphImageUrl: "https://opengraph.githubassets.com/439748ef95eceedc8ffdfcdd77819c8fb8bcfa12c4c8c5422d55961ea2678571/SingularityX-Evolution/hybridbox"
discussionCount: 3
---

# Hybridbox

**Hybridbox is an MIT-licensed, self-hosted microVM sandbox platform for AI coding agents and developers.** One control plane and one `hbx` CLI pool the Linux machines (Firecracker v1.17.0 on KVM, `amd64`/`arm64`) and Apple Silicon Macs (Lima 2.2.1 with Apple Virtualization) that you or your team already own. Every sandbox is an isolated Linux microVM with its own kernel and `/workspace` disk, and no direct internet access by default. Run the whole stack yourself, or start with the hosted Beta console at [app.hybridbox.singularity-x.ai](https://app.hybridbox.singularity-x.ai/console/) (GitHub sign-in).

The vision is the project's headline: *share one computer, use a whole cluster*. Today that means your own and your team's machines. An open community compute pool (milestone **M3**, limited to `S0` public or sanitized workloads) and GPU passthrough with memory snapshots (milestone **M4**) are on the roadmap and are not available yet. Hybridbox is an independent open-source project, not an internal or proprietary component.
