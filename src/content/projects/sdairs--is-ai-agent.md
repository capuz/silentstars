---
repo: "sdairs/is-ai-agent"
name: "is-ai-agent"
description: "Detect whether a CLI is being invoked by an AI coding agent, and identify which one."
readmeQualityOk: true
url: "https://github.com/sdairs/is-ai-agent"
homepage: "https://crates.io/crates/is-ai-agent"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [55, 39]
stars: 6
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-05-04T15:53:36Z"
lastCommitAt: "2026-12-08T13:41:52Z"
lastReleaseAt: "2026-12-08T13:44:28Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 74
maintainers: ["sdairs", "github-actions[bot]", "iloveitaly"]
openGraphImageUrl: "https://opengraph.githubassets.com/67063b894a137a7dae4e75d7998c90cc010e0bba66d384815676b2fc3ffcc50d/sdairs/is-ai-agent"
---

# is-ai-agent

Detect whether a CLI is being invoked by an AI coding agent, and identify which one.

Follows the [`AI_AGENT` environment variable proposal](https://github.com/agentsmd/agents.md/issues/136) (originally `AGENT`, which it keeps as a legacy fallback). Lets your CLI adapt its output — structured errors, more verbose tracebacks, no interactive prompts — when it's running under an agent rather than a human.

Detection provides cooperative attribution from environment variables and a small filesystem check. Inherited markers do not prove that a model initiated this particular command, and no match does not prove a human caller. It identifies the harness, not the model selected inside it.

## Install

```toml
[dependencies]
is-ai-agent = "0.8"
```

## Command-line tool

The crate also ships an `is-ai-agent` binary. Prebuilt binaries for Linux
(musl, x86_64/aarch64), macOS (x86_64/aarch64) and Windows (x86_64/aarch64)
are attached to each [GitHub release](https://github.com/sdairs/is-ai-agent/releases).

```sh
mise use -g github:sdairs/is-ai-agent   # or: cargo binstall is-ai-agent / cargo install is-ai-agent
```
