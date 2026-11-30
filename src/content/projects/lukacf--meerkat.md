---
repo: "lukacf/meerkat"
name: "meerkat"
description: "Meerkat - an operational agent platform."
readmeQualityOk: true
url: "https://github.com/lukacf/meerkat"
language: "Rust"
languages: ["Rust", "TLA"]
languagePcts: [55, 26]
topics: ["agentic", "ai", "ai-agents", "claude", "claude-code", "cli", "codex", "codex-cli", "gemini", "gemini-cli"]
stars: 25
forks: 8
openIssues: 103
closedIssues: 185
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-01-22T12:38:43Z"
lastCommitAt: "2026-11-30T18:41:58Z"
lastReleaseAt: "2026-03-15T14:50:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 53
maintainers: ["lukacf"]
openGraphImageUrl: "https://opengraph.githubassets.com/f52d53bcda2d07d846b1e4139a18507d8e8ee017e60ca82d30bfbef21a382610/lukacf/meerkat"
---

Meerkat is an open-source, provider-agnostic platform for AI agents. Run an
agent from the command line, embed agents in your application, or operate a
coordinated system of agents that works over time. One Rust runtime owns agent
execution, typed events, providers, tools, persistence, runtime control and
multi-agent orchestration, and every surface and product builds on its
contracts.

This repository holds the whole platform in one Cargo workspace: the Core
runtime and the products built around it. Core, Meta and Connect release
together under one Meerkat version, each through its own release path. Meta
Forge keeps a version line of its own. See [Releases](#releases).
