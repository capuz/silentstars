---
repo: "gominimal/minimal"
name: "minimal"
description: "Run your agent in a Minimal box. Ship and run software with isolation on your own computer."
readmeQualityOk: true
url: "https://github.com/gominimal/minimal"
homepage: "https://minimal.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["agent-isolation", "hermetic-builds", "package-manager", "agent-sandbox", "ai-agents", "ai-security", "claude-code", "cli", "codex", "coding-agent"]
stars: 255
forks: 18
openIssues: 267
closedIssues: 1623
watchers: 2
contributors: 15
recentReleases: 2
createdAt: "2025-08-13T18:52:15Z"
lastCommitAt: "2026-12-19T09:16:23Z"
lastReleaseAt: "2026-10-15T03:23:35Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 43
maintainers: ["minimal-foundry[bot]", "norrietaylor", "bryan-minimal"]
openGraphImageUrl: "https://opengraph.githubassets.com/05c3e1057a0ffb38539a897187950d60ed9726ff7dcb59a43d39016f6b7b4db4/gominimal/minimal"
discussionCount: 1
---

A box is an isolated environment on your computer that a coding agent works in. Minimal is the runtime that builds and runs boxes. A box holds a copy of your project, the packages that `minimal.toml` lists, and the network access and secrets that you grant. Minimal builds every package in its registry from source. A hash of a package's complete build specification identifies the package.

## Platforms

- macOS on arm64 (Apple Silicon)
- Linux on arm64 and x86_64, with kernel 5.10 or later and unprivileged user namespaces enabled. Ubuntu 24.04 and later restrict them by default. [Linux host setup](https://github.com/gominimal/minimal/blob/HEAD/docs/reference/linux-host-setup.md) has the fix.

GitHub access and secrets need macOS, or Linux where `/dev/kvm` opens for your user.

## Install

```shell
curl --proto "=https" --tlsv1.2 -fsSL 'https://go.minimal.dev/preview/gh' | sh
```

This installs from the `preview` channel, which has the newest release line. The `stable` channel has the line before it and gets only fixes. To install from `stable`, use `go.minimal.dev/stable/gh` in place of `go.minimal.dev/preview/gh`.
