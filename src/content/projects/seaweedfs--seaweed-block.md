---
repo: "seaweedfs/seaweed-block"
name: "seaweed-block"
description: "Block Storage for Kubernetes and Agent System"
readmeQualityOk: true
url: "https://github.com/seaweedfs/seaweed-block"
language: "Go"
languages: ["Go"]
languagePcts: [91]
stars: 9
forks: 1
openIssues: 62
closedIssues: 38
watchers: 1
contributors: 5
recentReleases: 8
createdAt: "2026-04-11T21:21:08Z"
lastCommitAt: "2026-12-04T20:30:57Z"
lastReleaseAt: "2026-12-04T18:22:24Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 56
maintainers: ["pingqiu-cpu", "pingqiu", "chrislusf"]
openGraphImageUrl: "https://opengraph.githubassets.com/f69e97efd6a88e78b8d70b54d339c1ca678515935a38c0ddca83b0b46079d551/seaweedfs/seaweed-block"
---

# Seaweed Block

**Local-first block storage for AI agents.**

*Run locally. Persist incrementally. Resume anywhere.*

Seaweed Block gives each agent sandbox or microVM its own block disk on the host's local storage, and checkpoints the
changed data to your own [SeaweedFS](https://github.com/seaweedfs/seaweedfs). Writes and `fsync` complete locally;
checkpoints, named snapshots and restores carry the workspace's state beyond that host. High density per host is a
design goal; see [Vision](#vision).

**[Quick start](#quick-start)** · [How it works](#how-it-works) · [Project status](#project-status) ·
[Documentation](#documentation)
