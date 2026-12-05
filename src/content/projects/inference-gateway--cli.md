---
repo: "inference-gateway/cli"
name: "cli"
description: "A Git-first CLI coding agent that turns ideas, issues, and tasks into real code changes. It can run remotely from your mobile phone or automate your computer."
readmeQualityOk: true
url: "https://github.com/inference-gateway/cli"
homepage: "https://docs.inference-gateway.com/cli"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["cli", "inference-gateway", "llms", "coder", "coding", "coding-tools", "computer-use", "telegrambot", "memory", "raspberry-pi"]
stars: 9
forks: 4
openIssues: 5
closedIssues: 723
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-08-08T21:57:04Z"
lastCommitAt: "2026-12-05T12:22:27Z"
lastReleaseAt: "2025-08-10T03:08:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 84
maintainers: ["edenreich", "inference-gateway-maintainer[bot]", "inference-gateway-releaser[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e41ba39e1fdc92d1819406e6ffd6ac3801cc77344f9a9c065af88bda8c1a5225/inference-gateway/cli"
---

# Inference Gateway CLI

An agentic command-line assistant that writes code, understands project context, and uses tools to perform real tasks.

[📖 Documentation](https://docs.inference-gateway.com/cli) · [🚀 Quick Start](#quick-start) · [🧭 Features](#features) · [💬 Discussions](https://github.com/orgs/inference-gateway/discussions)

*Plan mode fanning out 5 subagents, each live transcript one keypress away - [Subagents](https://github.com/inference-gateway/cli/blob/HEAD/docs/subagents.md)*

> **Early development stage**: breaking changes are expected until the project reaches a stable version.
> Always pin a specific version tag when downloading binaries or using install scripts.

## Installation

The recommended install is npm/npx - the matching native binary is fetched and cached on first use:

```bash
npx @inference-gateway/cli@latest chat
```

See **[Installation](https://github.com/inference-gateway/cli/blob/HEAD/docs/installation.md)** for production and CI installs, and **[Binary Verification](https://github.com/inference-gateway/cli/blob/HEAD/docs/binary-verification.md)** to verify a download.

## Quick Start

1. **Initialize the userspace baseline**:
