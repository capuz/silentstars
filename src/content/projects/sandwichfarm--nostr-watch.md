---
repo: "sandwichfarm/nostr-watch"
name: "nostr-watch"
description: "NIP-66 stack"
readmeQualityOk: true
url: "https://github.com/sandwichfarm/nostr-watch"
homepage: "https://nostr.watch"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [76]
topics: ["nostr", "nostr-relay", "nip-66"]
stars: 199
forks: 437
openIssues: 1
closedIssues: 255
watchers: 3
contributors: 313
recentReleases: 0
createdAt: "2022-11-24T11:19:11Z"
lastCommitAt: "2026-12-18T14:07:32Z"
lastReleaseAt: "2024-01-19T14:16:45Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 98
undervaluedScore: 52
maintainers: ["dskvr", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ead4b35159b05d59e9de9cd1f3ec5dddf14617f3e30fd556f8a7c30a18f5ca42/sandwichfarm/nostr-watch"
discussionCount: 4
---

# @nostrwatch

A TypeScript monorepo for monitoring, auditing, and describing nostr relays. `@nostrwatch` is an [OpenSats](https://opensats.org) grant recipient.

## Overview

nostr-watch provides the infrastructure for observing nostr relays. It implements [NIP-66](https://github.com/nostr-protocol/nips/blob/master/66.md) (Relay Monitoring System) to crawl relays, check their health, audit their capabilities, and publishes the results. The stack includes client-facing dashboards, long-running monitoring agents, and a library ecosystem that other projects can use independently.

## Architecture

Packages are organized into three layers with a strict dependency direction:

```
internal  →  libraries  →  apps
```

- **internal/** — Infrastructure shared across the monorepo (logging, publishing, utilities)
- **libraries/** — Reusable packages that can be consumed independently
- **apps/** — Product applications (services, dashboards, CLI tools)

See the [Architecture Overview](https://github.com/sandwichfarm/nostr-watch/blob/HEAD/docs/architecture.md) for details on the adapter pattern and cross-package conventions.
