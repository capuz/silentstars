---
repo: "2AMLogic/loom"
name: "loom"
description: "Agent Orchestration"
readmeQualityOk: true
url: "https://github.com/2AMLogic/loom"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [76, 23]
stars: 14
forks: 8
openIssues: 189
closedIssues: 7570
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2025-10-11T00:47:32Z"
lastCommitAt: "2026-11-30T19:19:58Z"
lastReleaseAt: "2026-04-21T10:40:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 77
maintainers: ["loom-fleet-dispatch[bot]", "rjwalters", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/479c7922da7ed129405c61c77f5953995f09bf3e56414096c37e273018de9dfd/2AMLogic/loom"
discussionCount: 4
---

# Loom

**AI-powered development orchestration using your forge as the coordination layer.**

Loom spawns AI agents that claim issues, implement features, review PRs, and merge code -- all coordinated through labels. Your only job: write issues, review PRs, merge what you like.

> **What Loom optimizes for — and when it's the wrong tool.** Loom is tuned for
> *unattended correctness over long horizons*: code you can leave running overnight and
> still trust in the morning. Its gates (Curator, Judge, Doctor, merge-risk holds,
> `buildGate`) buy that guarantee at the cost of latency.
>
> **If you need to ship in hours with a human watching continuously, Loom is the wrong
> tool.** Work in live agent sessions instead of dispatching sweeps, write fewer tests,
> merge without a review round-trip, and patch symptoms rather than root causes. See
> [Latency vs. Reliability](https://github.com/2AMLogic/loom/blob/HEAD/docs/philosophy/latency-vs-reliability.md) for why that
> recipe is right there and wrong everywhere else.
