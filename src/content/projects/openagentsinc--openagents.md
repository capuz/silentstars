---
repo: "OpenAgentsInc/openagents"
name: "openagents"
description: "Agents 2.0"
readmeQualityOk: true
url: "https://github.com/OpenAgentsInc/openagents"
homepage: "https://openagents.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [72]
stars: 480
forks: 66
openIssues: 3
closedIssues: 11632
watchers: 6
contributors: 55
recentReleases: 10
createdAt: "2023-11-07T16:16:46Z"
lastCommitAt: "2026-12-17T10:21:25Z"
lastReleaseAt: "2026-12-06T04:47:47Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 42
maintainers: ["AtlantisPleb"]
openGraphImageUrl: "https://opengraph.githubassets.com/d41f13b4477436ccb1f6162fd620ed3b5d1b1c0be3eaddb96249e9965d90554c/OpenAgentsInc/openagents"
---

# OpenAgents

OpenAgents builds open coding agents, apps, and protocols that people can own, inspect, self-host, and extend across macOS, Linux, Windows, Web, iOS, Android, and the CLI.

[openagents.com](https://openagents.com/) · [iOS TestFlight](https://testflight.apple.com/join/dvQdns5B) · [Encryption & PQC](https://github.com/OpenAgentsInc/openagents/blob/HEAD/docs/encryption/README.md) · [Coax](https://github.com/OpenAgentsInc/coax) · [Psionic](https://github.com/OpenAgentsInc/psionic) · [Books](https://github.com/OpenAgentsInc/openagents/blob/HEAD/docs/books/README.md) · [Contributing](https://github.com/OpenAgentsInc/openagents/blob/HEAD/CONTRIBUTING.md)

## Architecture & Repository Layout

This repository is organized into 8 top-level directories combining a unified Apache-2.0 **TypeScript / Effect v4 / `@effect/ui`** `pnpm` workspace (`apps/` + `packages/`) with deterministic **Coax** runtime, CLI, and protocol libraries (`runtime/` + `protocols/`):
