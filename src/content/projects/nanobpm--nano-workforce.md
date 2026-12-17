---
repo: "nanobpm/nano-workforce"
name: "nano-workforce"
description: "An opinionated agentic SDLC orchestration application written using the Urban framework, for Nano BPM"
readmeQualityOk: true
url: "https://github.com/nanobpm/nano-workforce"
homepage: "https://nanobpm.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 5
forks: 4
openIssues: 143
closedIssues: 481
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-27T19:27:52Z"
lastCommitAt: "2026-12-17T05:16:57Z"
lastReleaseAt: "2026-08-05T04:35:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 69
maintainers: ["jwulf", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e0f8118d9a9d3d62ab12406a391f689a38ac27b41142aba3108b8ba5ccf48cc/nanobpm/nano-workforce"
---

# Nano Workforce

**Agent Graph Orchestration for Agentic SDLC.** Nano Workforce turns a fleet of
AI coding agents into a durable, self-driving software-delivery workforce: hand it
an issue and it plans the work, fans a graph of agents out to implement it, drives
every resulting pull request to **review convergence** against an automated
reviewer, and **merges** it — escalating to a human only when an agent is stuck or
a round cap is hit.

It is a [Nano](https://nanobpm.io) **Urban app**: a set of durable
BPMN processes (`resources/processes/*.bpmn`) executed by the Nano engine, with the
orchestration graph — planning, implementation, review, and merge — modelled
explicitly so the whole lifecycle survives restarts, latency, and failure.

- **Plan → implement** — a planning agent decomposes an issue into levelized tasks;
  a parallel fan-out drives one implementation agent per task, one PR each.
- **Review convergence** — each PR runs a durable multi-round loop against an
  automated reviewer until it converges (or escalates).
- **Merge** — a converged PR flows into a merge loop that clears dependencies,
  auto-fixes failing CI, and merges (queue-aware), escalating conflicts.
