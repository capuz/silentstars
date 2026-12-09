---
repo: "cosmonic-labs/agent-sdk"
name: "agent-sdk"
description: "The Cosmonic Agent SDK: open interfaces for building sandboxed agents and tools, and a reference agent harness"
readmeQualityOk: true
url: "https://github.com/cosmonic-labs/agent-sdk"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [70, 28]
stars: 6
forks: 1
openIssues: 7
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-10T04:03:10Z"
lastCommitAt: "2026-12-09T17:13:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 40
maintainers: ["ericgregory", "vados-cosmonic"]
openGraphImageUrl: "https://opengraph.githubassets.com/724b0b864be28a057f2beabddd1db75ffe971ae34085de70c580a855c886b90a/cosmonic-labs/agent-sdk"
---

# Cosmonic Agent SDK

The Cosmonic Agent SDK is a set of open interfaces for building agents whose every part runs in its own sandbox. The agent harness (the loop that decides what to do next) and each tool are WebAssembly components that start with no files, no network and no credentials, and get only what they are granted. The host makes the model calls, keeps the conversation and holds the keys.

This repository is the canonical source for:

| Path | What it is | Published as |
| --- | --- | --- |
| [`wit/cosmonic-agent`](https://github.com/cosmonic-labs/agent-sdk/blob/HEAD/wit/cosmonic-agent) | `cosmonic:agent`, the WIT package agents, tools and hosts are built against | `ghcr.io/cosmonic-labs/cosmonic/agent` |
| [`components/minimal-agent`](https://github.com/cosmonic-labs/agent-sdk/blob/HEAD/components/minimal-agent) | A small reference agent harness in Rust | `ghcr.io/cosmonic-labs/components/minimal-agent` and `minimal-agent-small` |
| [`components/units-tool`](https://github.com/cosmonic-labs/agent-sdk/blob/HEAD/components/units-tool) | A small typed tool in Rust, the one [Write a typed tool](https://cosmonic.com/docs/agent-sdk/write-a-typed-tool/) builds | Source only |…
