---
repo: "cfal/garcon"
name: "garcon"
description: "Self-hosted browser workspace to run coding agents in parallel, steer work as it runs, review diffs, and ship."
readmeQualityOk: true
url: "https://github.com/cfal/garcon"
homepage: "https://trygarcon.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [55, 38]
topics: ["claude-code", "codex", "opencode", "ampcode", "factory-ai", "pi-agent", "cursor-ai", "agent-harness", "agent-orchestration", "agentic-ai"]
stars: 112
forks: 19
openIssues: 37
closedIssues: 50
watchers: 0
contributors: 13
recentReleases: 3
createdAt: "2026-02-23T13:42:57Z"
lastCommitAt: "2026-12-29T11:59:22Z"
lastReleaseAt: "2026-11-22T11:03:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 44
maintainers: ["cfal", "yongkangc", "0xKarl98"]
openGraphImageUrl: "https://opengraph.githubassets.com/8498c9886360c79098eccc90eb1e6b36a48676a21967cb8fde3654015ca14062/cfal/garcon"
---

Garcon is a self-hosted workspace for coding agents. Ask Claude Code to trace a bug, <a href="https://docs.garconcode.com/switching-agents/">switch to Codex in the same chat</a> to fix it, then review the diff from your phone. Run agents on your laptop or a remote machine you control.

> **Warning**
>
> **Garcon is under heavy development.** Updates can change or break features, settings and saved data. Back up `~/.garcon` before you update, and update the controller and all connected machines together.

## Install

### Linux x86-64 and macOS on Apple Silicon

On Intel Macs, [build from source](#run-once). On Linux arm64, use [Docker](#docker) or [build from source](#run-once).

Install the latest stable release as your normal user. Replace `~/repos` with an existing folder containing your projects.

```sh
curl -q -fsSL https://raw.githubusercontent.com/cfal/garcon/main/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
garcon-controller --project-base-dir ~/repos
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080) and [create your account](#first-run). Leave the terminal open while you work. Press Ctrl+C to stop or [install a service](#keep-it-running) to start at login.
