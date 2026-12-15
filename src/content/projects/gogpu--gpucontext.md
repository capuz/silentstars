---
repo: "gogpu/gpucontext"
name: "gpucontext"
description: "Shared GPU infrastructure for the gogpu ecosystem (DeviceProvider, EventSource, Registry)"
readmeQualityOk: true
url: "https://github.com/gogpu/gpucontext"
homepage: "https://github.com/gogpu"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["go", "golang", "gpu", "graphics", "interface", "registry", "webgpu", "pure-go"]
stars: 5
forks: 5
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-01-27T13:00:55Z"
lastCommitAt: "2026-12-15T09:57:04Z"
lastReleaseAt: "2026-02-09T22:29:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "fork_magnet"]
healthScore: 83
undervaluedScore: 62
maintainers: ["kolkov", "lkmavi", "besmpl"]
openGraphImageUrl: "https://opengraph.githubassets.com/5cb37f29e9bb5879688850d995324e53964474fbe8cf6d39c41109c0ecd51849/gogpu/gpucontext"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/gogpu"]
---

# gpucontext

Shared GPU infrastructure for the [gogpu](https://github.com/gogpu) ecosystem.

**Requirements:** Go 1.27 or newer

## Overview

`gpucontext` provides interfaces and utilities for sharing GPU resources across multiple packages without circular dependencies.

## Relationship to gputypes

| Package | Purpose | Dependencies |
|---------|---------|--------------|
| [gputypes](https://github.com/gogpu/gputypes) | WebGPU types (enums, structs, constants) | **ZERO** |
| **gpucontext** | Interfaces (DeviceProvider, EventSource, WindowChrome, Texture) | imports gputypes |

gpucontext imports gputypes to use shared types in interface signatures, ensuring type compatibility across the ecosystem.

## Installation

```bash
go get github.com/gogpu/gpucontext
```
