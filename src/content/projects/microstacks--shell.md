---
repo: "microstacks/shell"
name: "shell"
description: "Stack Command Line"
readmeQualityOk: true
url: "https://github.com/microstacks/shell"
language: "Go"
languages: ["Go", "Shell"]
languagePcts: [69, 20]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-25T21:25:50Z"
lastCommitAt: "2026-12-29T17:57:29Z"
lastReleaseAt: "2026-12-29T06:02:21Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 55
maintainers: ["athakwani"]
openGraphImageUrl: "https://opengraph.githubassets.com/b107c6796d2439af42cd394787036d0fa855b566a930c9b656e0355018ed3d69/microstacks/shell"
discussionCount: 1
---

# Microstacks Shell Interface

**Microstacks Shell** provides the `stack` command-line interface for defining,
deploying, and scaling distributed systems on Docker Swarm.

A distributed system is defined as a hierarchical **Block Stack** on the
filesystem. Dependencies use static virtual loopback endpoints rather than
infrastructure-assigned addresses, so application connectivity does not depend
on where individual services run. Deploying a Block Stack creates a **Vector
Map**, the running deployment whose vectors establish connectivity between
blocks.

For the architecture and Go API, see the
[Microstacks Stack repository](https://github.com/microstacks/stack).

This alpha release supports single-node and multi-node Docker Swarms on trusted
networks. It is intended for evaluation and development.

Microstacks supports **macOS and Linux**, with a **Windows preview** on WSL 2.
The bundled macOS runtime requires Apple Silicon.

On macOS, Microstacks runs Docker Engine in its own VM. Docker Desktop is not
required.
