---
repo: "undergroundrap/hatchling"
name: "hatchling"
description: "Secure infrastructure for always-on AI agents you own, in kernel-isolated cells that never hold your keys."
readmeQualityOk: true
url: "https://github.com/undergroundrap/hatchling"
homepage: "https://oceanbennett.com/hatchling/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["ai-agents", "linux", "llm", "local-first", "privacy", "rust", "sandbox", "seccomp", "security", "self-hosted"]
stars: 6
forks: 3
openIssues: 142
closedIssues: 243
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-11T05:06:19Z"
lastCommitAt: "2026-12-15T22:41:44Z"
lastReleaseAt: "2026-11-08T00:32:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 92
undervaluedScore: 67
maintainers: ["undergroundrap"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1413949170/259c0bcf-c3a9-4dcf-aed3-c4f80035ce84"
discussionCount: 0
---

An always-on agent that lives on your machine, thinks with the model you choose, works while you're away — and is built so it **cannot** see your keys, read your files, or reach the internet unless you granted exactly that.

Hatchling is open source (AGPL-3.0-or-later), written in Rust, and pre-1.0.

**Try it:** [install it as a service](https://github.com/undergroundrap/hatchling/blob/HEAD/docs/install.md) in three commands, on Linux with systemd or WSL2, with a model on your machine (Ollama is the simplest). If anything's off, `sudo hatchling-broker doctor` says what, and how to fix it. Or run each piece by hand with the [quickstart](#quickstart).

---

## Why Hatchling

Always-on personal agents are arriving everywhere. Almost all of them run on someone else's servers: your prompts, your files and your credentials live under their terms, and the safety model is a policy you can't inspect.

Hatchling is the other option: **the agent runs on hardware you control, and the safety model is the architecture, not a promise.**
