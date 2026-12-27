---
repo: "42ch-dev/dsh-rust-sdk"
name: "dsh-rust-sdk"
description: "Rust SDK for DSH(Deepseek Harness)"
readmeQualityOk: true
url: "https://github.com/42ch-dev/dsh-rust-sdk"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["dsh", "dsh-plugin", "dsh-sdk"]
stars: 18
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2026-08-16T07:32:28Z"
lastCommitAt: "2026-12-27T10:39:09Z"
lastReleaseAt: "2026-12-21T13:20:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 46
maintainers: ["btspoony", "github-actions[bot]", "vecnode"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff8f0c1da8cf18cfb01fc01ddcab5b6b186823f1e674b8990d82b7c2abb077b1/42ch-dev/dsh-rust-sdk"
---

# deepseek-harness-sdk

English | [中文](https://github.com/42ch-dev/dsh-rust-sdk/blob/HEAD/README.zh.md)

See the [CHANGELOG](https://github.com/42ch-dev/dsh-rust-sdk/blob/HEAD/CHANGELOG.md) for the release history, and the
[architecture overview](https://github.com/42ch-dev/dsh-rust-sdk/blob/HEAD/.agents/specs/architecture/overview.md) for the current design and the
optional attach-to-a-running-web-DSH path.

Rust client SDK for the [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
(DSH) runtime. The runtime is the `dsh` CLI booted under a named profile —
this crate spawns it as a subprocess (`dsh --profile sdk`, the profile
default) and speaks its stdio JSON-RPC 2.0 protocol. One crate, two layers:
the high-level API (`DeepSeekHarness`, `Session` run/observe/wait, and
`RunResult`) and the low-level protocol client (`HarnessClient`).
