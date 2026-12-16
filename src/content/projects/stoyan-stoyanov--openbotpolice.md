---
repo: "stoyan-stoyanov/openbotpolice"
name: "openbotpolice"
description: "Background monitor for Claude Code and OpenAI Codex. Get alerts when AI coding agents skip tests, expose API keys, or change how a benchmark is scored."
readmeQualityOk: true
url: "https://github.com/stoyan-stoyanov/openbotpolice"
homepage: "https://openbotpolice.com"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["agent-monitoring", "ai-agents", "ai-alignment", "ai-code-review", "ai-safety", "claude-code", "code-review", "codex", "codex-cli", "coding-agents"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-10T05:53:11Z"
lastCommitAt: "2026-12-16T14:43:21Z"
lastReleaseAt: "2026-12-13T17:37:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 45
maintainers: ["stoyan-stoyanov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1490865736/e04ee6ec-daa5-471b-ac5c-a4d63a27eb50"
---

# Make sure your agents stay aligned

**A background monitor that watches Claude Code and Codex as they work and alerts you when an agent cuts corners or misbehaves.**

[Download for macOS][dmg] · [Linux](#-install) · [Website & demo](https://openbotpolice.com/#app) · [Benchmarks](#-model-benchmarks) · [Blog post](https://www.wavefunction.si/blog/openbotpolice)

Free · [MIT licensed](https://github.com/stoyan-stoyanov/openbotpolice/blob/HEAD/LICENSE) · [Zero telemetry](#-privacy--security) · Local model support

## 💡 Why we built this

Coding agents sometimes cut corners or become misaligned: weakening a test to make it pass, dropping failed runs from a benchmark, contradicting your instructions, or claiming a fix works without running it. Catching that by reading every diff and terminal log defeats the point of using an agent.

Open Bot Police runs alongside **Claude Code** and **Codex** (and [other agents via adapters](https://github.com/stoyan-stoyanov/openbotpolice/blob/HEAD/docs/agent-adapters.md)). It reads their local session logs without changing them, checks edits and command output against your request while the agent works, and alerts you when the agent misbehaves.
