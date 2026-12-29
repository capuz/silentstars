---
repo: "brekkylab/virtx"
name: "virtx"
description: "The microVM sandbox for AI agents. Runs microVMs on Linux, macOS and Windows hosts with no Docker or daemon, GPU through Vulkan, and volumes mounted in. Python, Node.js and Rust."
readmeQualityOk: true
url: "https://github.com/brekkylab/virtx"
homepage: "https://virtx.sh"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["agent", "agentic-ai", "console", "container", "docker", "filesystem", "javascript", "linux", "nodejs", "python"]
stars: 158
forks: 27
openIssues: 60
closedIssues: 165
watchers: 1
contributors: 29
recentReleases: 7
createdAt: "2026-07-20T06:17:28Z"
lastCommitAt: "2026-12-29T13:50:14Z"
lastReleaseAt: "2026-12-28T11:25:53Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 93
undervaluedScore: 35
maintainers: ["khj809", "nuriyoo", "selloriwoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/221c64b3c20128d284ac7dfec336bb0eb338de6018c81fcd03999bf37306ddb0/brekkylab/virtx"
---

virtx is a microVM sandbox for AI agents: make sandboxes from your own code, and build apps on them for your users.

A sandbox is a disposable Linux VM, on your machine, on a server you run, or on virtx cloud.
Run in it what you'd rather not run on your own machine, such as the commands an AI agent decides to run.
Whatever it installs or changes is gone when you remove it, unless it wrote it to a volume you kept.

When you build an app on virtx, its users get sandboxes too.
You keep what each user's sandbox is made of as a package in your project, and your app makes each user a sandbox of their own from it, with no backend of yours in between.

## Quickstart

> **Tip**
>
> Using a coding agent? Install the [virtx skill](https://github.com/brekkylab/virtx/blob/main/skills/virtx/SKILL.md) and let it write this for you:
>
> ```bash
> claude plugin marketplace add brekkylab/virtx && claude plugin install virtx@brekkylab
> codex plugin marketplace add brekkylab/virtx && codex plugin add virtx@brekkylab
> ```

Each example builds an image with `jq` in it, boots a sandbox from it, runs a command, and prints its output.

### Local

`Client.spawn()` starts a local server for you.
