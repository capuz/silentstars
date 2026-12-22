---
repo: "hanzoai/hips"
name: "hips"
description: "Design proposals and specifications for the Hanzo AI platform (HIPs)."
readmeQualityOk: true
url: "https://github.com/hanzoai/hips"
homepage: "https://hips.hanzo.ai"
language: "Python"
languages: ["Python", "TeX"]
languagePcts: [76, 23]
stars: 7
forks: 8
openIssues: 19
closedIssues: 16
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-08-25T02:21:11Z"
lastCommitAt: "2026-12-22T20:22:37Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "fork_magnet"]
healthScore: 89
undervaluedScore: 64
maintainers: ["zeekay", "zooqueen"]
openGraphImageUrl: "https://opengraph.githubassets.com/15027518ed20eb66fbcf34b3cbf9712ae3773255f0dcc411930a33685b1f4df7/hanzoai/hips"
fundingLinks: ["GITHUB:https://github.com/hanzoai"]
---

# Hanzo Improvement Proposals (HIPs)

Hanzo Improvement Proposals (HIPs) are the primary mechanism for proposing new features, gathering community input, and documenting design decisions for the [Hanzo AI](https://hanzo.ai) ecosystem. This process ensures that changes to the Hanzo platform are transparently reviewed and achieve community consensus before implementation.

## Infrastructure coordination

[HIP-0125](https://github.com/hanzoai/hips/blob/HEAD/HIPs/hip-0125-consensus-plugin-placement-platform.md) defines **Hanzo HA** (`hanzoai/ha`, backed by **Lux Consensus** Quasar algorithms from `github.com/luxfi/consensus/protocol/quasar`) as the single coordination authority securing the cloud, network/ingress, data planes, and blockchain chains, with **Kine** (`hanzoai/kine`) retained as the Kubernetes compatibility adapter. [HIP-0520](https://github.com/hanzoai/hips/blob/HEAD/HIPs/hip-0520-serving-topology.md) defines the separate **Ingress** (canonical L4/L7 networking and consensus-backed failover plane; legacy `hanzo-ha-proxy` and embedded Rust HA proxy retired), **Gateway**, and **Cloud** serving planes.
