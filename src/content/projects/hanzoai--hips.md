---
repo: "hanzoai/hips"
name: "hips"
description: "Design proposals and specifications for the Hanzo AI platform (HIPs)."
readmeQualityOk: true
url: "https://github.com/hanzoai/hips"
homepage: "https://hips.hanzo.ai"
language: "Python"
languages: ["Python", "TeX"]
languagePcts: [75, 25]
stars: 5
forks: 7
openIssues: 26
closedIssues: 3
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-08-25T02:21:11Z"
lastCommitAt: "2026-12-15T10:07:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "fork_magnet"]
healthScore: 81
undervaluedScore: 61
maintainers: ["zeekay", "jamessburnss1313-dev", "zooqueen"]
openGraphImageUrl: "https://opengraph.githubassets.com/1eb1aabd07259990ebe0b93691a2f60e31ae5ecc041f71e508509da8c3ebe5b9/hanzoai/hips"
fundingLinks: ["GITHUB:https://github.com/hanzoai"]
---

# Hanzo Improvement Proposals (HIPs)

Hanzo Improvement Proposals (HIPs) are the primary mechanism for proposing new features, gathering community input, and documenting design decisions for the [Hanzo AI](https://hanzo.ai) ecosystem. This process ensures that changes to the Hanzo platform are transparently reviewed and achieve community consensus before implementation.

## Infrastructure coordination

[HIP-0125](https://github.com/hanzoai/hips/blob/HEAD/HIPs/hip-0125-consensus-plugin-placement-platform.md) defines **Hanzo HA** (`hanzoai/ha`, backed by **Lux Consensus** Quasar algorithms from `github.com/luxfi/consensus/protocol/quasar`) as the single coordination authority securing the cloud, network/ingress, data planes, and blockchain chains, with **Kine** (`hanzoai/kine`) retained as the Kubernetes compatibility adapter. [HIP-0520](https://github.com/hanzoai/hips/blob/HEAD/HIPs/hip-0520-serving-topology.md) defines the separate **Ingress** (canonical L4/L7 networking and consensus-backed failover plane; legacy `hanzo-ha-proxy` and embedded Rust HA proxy retired), **Gateway**, and **Cloud** serving planes.
