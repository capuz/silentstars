---
repo: "TulipFarm/spawnbox"
name: "spawnbox"
description: "Open-source sandbox server for AI agents: Firecracker microVMs you run on your own servers"
readmeQualityOk: true
url: "https://github.com/TulipFarm/spawnbox"
homepage: "https://spawnbox.tulipfarm.ai/"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["ai-agents", "firecracker", "gvisor", "microvm", "rust", "sandbox"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-07T14:04:47Z"
lastCommitAt: "2026-12-27T07:44:47Z"
lastReleaseAt: "2026-11-12T10:09:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 57
maintainers: ["dhruvjainin"]
openGraphImageUrl: "https://opengraph.githubassets.com/0fe10ee6aa55e8bce9f5f3d7f390ffffa93dc4abef5a5a245d8b3e5117abbf73/TulipFarm/spawnbox"
---

# Spawnbox

**Open-source sandboxes for AI agents. Run them on your own servers.**

[Website](https://spawnbox.tulipfarm.ai) ·
[Get started](#getting-started) ·
[SDKs & MCP](#use-the-rust-sdk) ·
[API reference](https://github.com/TulipFarm/spawnbox/blob/HEAD/docs/api-reference.md) ·
[Releases](https://github.com/TulipFarm/spawnbox/releases) ·
[How it works](https://github.com/TulipFarm/spawnbox/blob/HEAD/ARCHITECTURE.md) ·
[TulipFarm](https://tulipfarm.ai)

Spawnbox is an open-source sandbox server for AI agent platforms. You
install it on your own Linux server.

A sandbox is a small, isolated Linux computer. Each sandbox is a
Firecracker microVM. On a host without KVM, each sandbox is a gVisor
container. An agent can use a sandbox to run code, read and
write files, open a terminal and show a web app. A sandbox starts in less
than 100 ms. It can connect only to the internet hosts that you allow.
Your API keys do not go into the sandbox.

> **Warning**
>
> **Status: early development (milestone M3 of M4).** Do not use Spawnbox
> for production work or for code that you do not trust. This README
> shows only the functions that operate now.
