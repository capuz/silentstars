---
repo: "ARKHOST21/oscar"
name: "oscar"
description: "A personal AI agent in one signed binary: terminal, Telegram, Discord, Slack, Matrix, editors and an HTTP API, with a real approval check for what it runs."
readmeQualityOk: true
url: "https://github.com/ARKHOST21/oscar"
homepage: "https://oscar-agent.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai-agent", "cli", "discord-bot", "llm", "matrix", "mcp", "rust", "self-hosted", "slack-bot", "telegram-bot"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-01T18:54:34Z"
lastCommitAt: "2026-12-12T18:57:54Z"
lastReleaseAt: "2026-12-04T11:04:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["ARKHOST21", "RockyRoad226"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1479748485/1d2ba3c3-cd59-468b-88a6-9231a98993ca"
---

# Oscar Agent

A local AI agent in Rust, extensible in Lua: a terminal chat, one-shot
runs, and chat gateways (Matrix with end-to-end encryption, Telegram,
Discord and Slack, in one process or as a system service), with tools that
run in a sandbox behind an approval gate, durable sessions, long-term memory,
and skills that grow from the work you do.

**Status: `0.1.63`, an early release.** Expect breaking changes until 1.0; see [CHANGELOG.md](https://github.com/ARKHOST21/oscar/blob/HEAD/CHANGELOG.md).

Documentation: [`docs/`](https://github.com/ARKHOST21/oscar/blob/HEAD/docs/README.md) — start with
[getting started](https://github.com/ARKHOST21/oscar/blob/HEAD/docs/getting-started.md).

## Install

A signed, static binary for x86_64 and aarch64 Linux from the newest release:

```bash
curl -fsSLO https://oscar-agent.com/install.sh
sh install.sh              # → ~/.local/bin/oscar (--system: /usr/local/bin, --version TAG)
oscar update --check       # later: is there a newer release? `oscar update` installs it
```
