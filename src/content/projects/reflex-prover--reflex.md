---
repo: "reflex-prover/reflex"
name: "reflex"
description: "Formally verify real-world distributed systems in Rust without rewriting them. AI agents write the proofs; Verus checks them."
readmeQualityOk: true
url: "https://github.com/reflex-prover/reflex"
homepage: "https://reflex-prover.github.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["ai-agents", "distributed-systems", "formal-verification", "raft", "refinement", "rust", "tla-plus", "verus"]
stars: 25
forks: 5
openIssues: 2
closedIssues: 11
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-01-13T02:53:24Z"
lastCommitAt: "2026-12-12T21:26:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 60
maintainers: ["ZhangZihao270", "tianyin"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d4b807780ea7360041e422ecf1be35885f4470a688e49bcfa44c61c99512462/reflex-prover/reflex"
---

ReFlex lets AI agents formally prove that the systems you already run are correct, 
  without rewriting them.
* ReFlex makes formal proofs **auditable**. Only 2.2% of the proof needs a human to review (thanks to the refinement structure). 
* ReFlex is **efficient**. Verifying real-world systems takes a few hours with one Claude subscription.

We used ReFlex to verify nine open-source projects (see [Verified Systems](#verified-systems)).
For the six evaluated in our paper:
* Bugs found: 48 (34 were unknown)
* Token cost: one person with one Claude subscription, 8 to 42 hours per system
* Human effort: Review 2.2% of the proof

We keep a [list of verified systems](https://github.com/reflex-prover/reflex/blob/HEAD/docs/verified-systems.md), together
with the bugs ReFlex found.

If you use ReFlex to verify your systems, let us know, or send a pull request that
[adds your system to the list](https://github.com/reflex-prover/reflex/blob/HEAD/docs/verified-systems.md#add-your-system)!
We would love to help and hear your experience!
