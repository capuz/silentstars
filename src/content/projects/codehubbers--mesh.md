---
repo: "codehubbers/mesh"
name: "mesh"
description: "An open, encrypted network protocol: private routing over the regular internet, Tor and I2P, with community-run naming. Early design stage."
readmeQualityOk: true
url: "https://github.com/codehubbers/mesh"
language: "Bluespec"
languages: ["Bluespec", "Rust"]
languagePcts: [58, 37]
stars: 9
forks: 9
openIssues: 7
closedIssues: 2
watchers: 0
contributors: 58
recentReleases: 0
createdAt: "2026-12-01T10:56:54Z"
lastCommitAt: "2026-12-28T14:31:16Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 74
undervaluedScore: 54
maintainers: ["d3vn0mi", "Ziqian-Huang0607", "dailker"]
openGraphImageUrl: "https://opengraph.githubassets.com/09d2e532d92fad39c34ecb7fac13ef595b62008e571992cbd1de3f1498d76736/codehubbers/mesh"
discussionCount: 15
---

# mesh

An open, encrypted network protocol, built in the open by [codehubbers](https://github.com/codehubbers).

> **Status: early design.** The protocol is still being decided in [GOALS](https://github.com/codehubbers/mesh/blob/HEAD/GOALS.md), [THREAT_MODEL](https://github.com/codehubbers/mesh/blob/HEAD/THREAT_MODEL.md), [WIRE_FORMAT](https://github.com/codehubbers/mesh/blob/HEAD/WIRE_FORMAT.md) and [SUITE_2](https://github.com/codehubbers/mesh/blob/HEAD/SUITE_2.md), so this is the best time to shape it. The code so far is [`mesh-wire`](https://github.com/codehubbers/mesh/blob/HEAD/crates/mesh-wire), a codec for the fixed-size cell format, and [`mesh-epoch`](https://github.com/codehubbers/mesh/blob/HEAD/crates/mesh-epoch), which seals and opens transport cells and handles replay and rekeying. There are no handshakes or networking yet.

## The idea

mesh is a network layer where every connection is encrypted end to end and nobody in the middle can read or tamper with the traffic. It should run over the regular internet and also reach anonymity networks such as Tor and I2P. Names should be resolved by a system the community runs, not a single company.
