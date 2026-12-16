---
repo: "fernandogarzaaa/AXIOM-AETHER"
name: "AXIOM-AETHER"
description: "A research project for new AI tech"
readmeQualityOk: true
url: "https://github.com/fernandogarzaaa/AXIOM-AETHER"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 6
forks: 1
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-18T08:53:40Z"
lastCommitAt: "2026-12-16T16:19:40Z"
lastReleaseAt: "2026-07-03T15:33:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 53
maintainers: ["fernandogarzaaa", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2848a4518f8d3e5211ee34ea9ddbc65c29d9d33bf643c45135e4d944719e8c3/fernandogarzaaa/AXIOM-AETHER"
---

# AXIOM-AETHER

Axiom is a local-first Rust research runtime for online Test-Time Training (TTT),
context compression, grounding checks, and self-healing execution loops.

The core idea is simple: Axiom keeps per-session fast weights, called
`W_tilde`, and updates them while processing context. Those updates are used by
the local runtime to compress large inputs, measure drift, preserve session
state, and feed bounded automation loops.

This README has been rewritten from a line-by-line audit of the previous page,
the Rust source, the workflow files, the release assets, and the current docs.
It separates shipped surfaces from experimental research and avoids AGI, SGI, or
general answer-quality claims that are not proven by the repository.
