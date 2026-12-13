---
repo: "F1R3FLY-io/f1r3node-rust"
name: "f1r3node-rust"
description: "Monorepo for docker/node shard setups"
readmeQualityOk: true
url: "https://github.com/F1R3FLY-io/f1r3node-rust"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 5
forks: 21
openIssues: 58
closedIssues: 225
watchers: 0
contributors: 24
recentReleases: 0
createdAt: "2026-01-19T18:21:28Z"
lastCommitAt: "2026-12-13T18:12:43Z"
lastReleaseAt: "2026-08-27T17:49:13Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 95
undervaluedScore: 86
maintainers: ["jeffrey-l-turner", "mergify[bot]", "metaweta"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfda8af6f831debbcd84eaf45757e1eec9c51e951ee688fdad4cf431742cbaff/F1R3FLY-io/f1r3node-rust"
discussionCount: 2
---

# F1R3node Rust

F1R3node Rust is the pure Rust implementation of the F1R3FLY blockchain node.

This repository replaces the previous hybrid Scala and Rust `f1r3node` implementation. It is a standalone Cargo workspace. Local development uses standard Rust tooling and native system packages only.

## Soak Dashboard

The badges report shard results from sustained-load tests. They do not report build status.

- `soak · master` shows the release verdict from the latest weekend run.
- `soak · dev` shows the verdict from the latest daily run.
- `soak · ca-release` shows the verdict from the latest 60h gate soak of the cost accounting release train.
- `stability` shows the percentage of iterations that passed the complete lifecycle.
- `performance` shows finalization p95 and iteration throughput.

Open the [soak dashboard](https://f1r3fly-io.github.io/f1r3node-rust/) for trends, run details, the tested commit, and the node version.
Read the [soak benchmark guide](https://github.com/F1R3FLY-io/f1r3node-rust/blob/HEAD/docs/soak-benchmarks.md) for badge definitions, lifecycle terms, pass criteria, telemetry, and release-gate behavior.
