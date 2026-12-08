---
repo: "CodesWhat/sockguard"
name: "sockguard"
description: "Docker socket proxy. Filter API requests by method and path with default-deny posture, structured audit logging, and Tecnativa drop-in compatibility."
readmeQualityOk: true
url: "https://github.com/CodesWhat/sockguard"
homepage: "https://getsockguard.com"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["container-security", "containers", "devops", "docker", "docker-security", "docker-socket", "go", "golang", "homelab", "proxy"]
stars: 21
forks: 5
openIssues: 1
closedIssues: 34
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-03-22T21:04:04Z"
lastCommitAt: "2026-12-08T18:00:48Z"
lastReleaseAt: "2026-05-14T10:56:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 57
maintainers: ["scttbnsn", "shaunmaherorro", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9894967bdafef1da13e7da4ecb2c3375c65b6ad47f48f3c9749f9c6f0e708800/CodesWhat/sockguard"
fundingLinks: ["GITHUB:https://github.com/CodesWhat"]
discussionCount: 4
---

**Control what gets through. A default-deny Docker socket proxy built in Go.**

  
  
  

CodesWhat develops and maintains Sockguard at [getsockguard.com](https://www.getsockguard.com/).
This is a separate project from [Buildkite's Sockguard](https://github.com/buildkite/sockguard), which was archived in 2021.

> **Note**
>
> **v3.3.1 is the latest stable release.** It refuses nested host path grants in `allowed_bind_mounts`, on top of the opt-in `allowed_bind_propagation` checks added in v3.3.0. Review the [migration guide](https://getsockguard.com/docs/migration) before upgrading and see [CHANGELOG.md](https://github.com/CodesWhat/sockguard/blob/HEAD/CHANGELOG.md) for the release notes.

- [Documentation](#documentation)
- [Quick Start](#quick-start)
- [Why Sockguard](#why-sockguard)
- [Features](#features)
- [Supported Profiles](#supported-profiles)
- [Feature Comparison](#feature-comparison)
- [Configuration](#configuration)
- [CLI](#cli)
- [Migration](#migration)
- [Roadmap](#roadmap)
- [Star History](#star-history)
- [Built With](#built-with)
- [Community & Support](#community-support)
- [CodesWhat Ecosystem](#codeswhat-ecosystem)
