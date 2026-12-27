---
repo: "reflex-prover/reflex"
name: "reflex"
description: "Verify real-world distributed systems, fast and cheap"
readmeQualityOk: true
url: "https://github.com/reflex-prover/reflex"
homepage: "https://reflex-prover.github.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["ai-agents", "distributed-systems", "formal-verification", "raft", "refinement", "rust", "tla-plus", "verus"]
stars: 139
forks: 16
openIssues: 1
closedIssues: 16
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-01-13T02:53:24Z"
lastCommitAt: "2026-12-27T15:43:35Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 43
maintainers: ["ZhangZihao270", "shuaimu", "tianyin"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec39c302ea7fb3ec54efdf072680ff4d27a1aeb10bc35fd37834d66fc5193e18/reflex-prover/reflex"
---

ReFlex defines a flexible refinement structure that connects real-world distributed systems code
to a formal spec. With it, AI agents can formally prove that the systems you already run
are correct, without rewriting them.
* ReFlex makes formal proofs **auditable**. Only 2.2% of the proof needs a human to review (thanks to the refinement structure). 
* ReFlex is **efficient**. Verifying real-world systems takes a few hours with one Claude subscription.

The original nine projects in the [list of verified systems](https://github.com/reflex-prover/reflex/blob/HEAD/docs/verified-systems.md) had these results.
* Bugs found: 72 (53 were unknown)
* Token cost: one person with one Claude subscription, 8 to 42 hours per system
* Human effort: Review 2.2% of the proof

We keep a [list of verified systems](https://github.com/reflex-prover/reflex/blob/HEAD/docs/verified-systems.md), together
with the bugs ReFlex found.

If you use ReFlex to verify your systems, let us know, or send a pull request that
[adds your system to the list](https://github.com/reflex-prover/reflex/blob/HEAD/docs/verified-systems.md#add-your-system)!
We would love to help and hear your experience!
