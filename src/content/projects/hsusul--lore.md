---
repo: "hsusul/lore"
name: "lore"
description: "Local archive of your Claude Code and Codex sessions, plus reviewed long-term memory for coding agents and a doctor for their skill folders. Runs offline; no accounts."
readmeQualityOk: true
url: "https://github.com/hsusul/lore"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 107
forks: 28
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-08-10T22:07:29Z"
lastCommitAt: "2026-12-02T00:01:13Z"
lastReleaseAt: "2026-11-09T03:54:24Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["hsusul"]
openGraphImageUrl: "https://opengraph.githubassets.com/999df58ceea67bc685c05eccc186133b29184a0cb632d26ee036e44788fe90b6/hsusul/lore"
---

Long-term memory for your coding agents, built from the corrections you already gave them.

Lore gives Claude Code and Codex a searchable local archive of past sessions and a shared vault of Markdown notes. If you tell one agent “use pnpm in this repository,” Lore can bring that instruction back when either agent next works there. Notes can point to lines of code. On recall, Lore checks whether those lines still match.

## Get started

### Install the released CLI

[v0.2.6](https://github.com/hsusul/lore/releases/tag/v0.2.6) ships the CLI as `lorectl`. Choose the target for your machine and run the following in an empty directory.

| Platform | Target |
| --- | --- |
| macOS, Apple Silicon | `aarch64-apple-darwin` |
| macOS, Intel | `x86_64-apple-darwin` |
| Linux, x86-64 | `x86_64-unknown-linux-gnu` |
