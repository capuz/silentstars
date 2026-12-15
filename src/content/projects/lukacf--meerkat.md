---
repo: "lukacf/meerkat"
name: "meerkat"
description: "Meerkat - an operational agent platform."
readmeQualityOk: true
url: "https://github.com/lukacf/meerkat"
language: "Rust"
languages: ["Rust", "TLA"]
languagePcts: [55, 28]
topics: ["agentic", "ai", "ai-agents", "claude", "claude-code", "cli", "codex", "codex-cli", "gemini", "gemini-cli"]
stars: 25
forks: 9
openIssues: 113
closedIssues: 187
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-01-22T12:38:43Z"
lastCommitAt: "2026-12-15T09:49:39Z"
lastReleaseAt: "2026-03-15T14:50:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 55
maintainers: ["meerkat-builder[bot]", "lukacf"]
openGraphImageUrl: "https://opengraph.githubassets.com/76be2a7f3183148af25b54ab8e66ab16e89286e921811c195faea650a7e61081/lukacf/meerkat"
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
