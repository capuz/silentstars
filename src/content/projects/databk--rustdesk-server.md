---
repo: "databk/rustdesk-server"
name: "rustdesk-server"
description: "Self-hosted RustDesk server with an optional management API for monitoring and relay fleet control."
readmeQualityOk: true
url: "https://github.com/databk/rustdesk-server"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 14
forks: 7
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 39
recentReleases: 3
createdAt: "2026-05-24T08:15:51Z"
lastCommitAt: "2026-12-10T11:12:50Z"
lastReleaseAt: "2026-12-10T11:29:15Z"
status: "quiet"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 57
maintainers: ["hashbk", "dependabot[bot]", "databk-auto-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/61c58ca3c33da361ef078cc8f15d80dabf30f9eddecd3f38429ec30e6f2d14ca/databk/rustdesk-server"
discussionCount: 1
---

# RustDesk Server

Self-host the server side of RustDesk, the open source remote desktop software. Run it on your own infrastructure so devices register, find each other, and relay traffic through machines you control.

Standard RustDesk clients connect out of the box, and an optional management API adds centralized configuration, monitoring and relay fleet control for operating servers at scale (see [Highlights](#highlights)).

## What's inside

A single Rust codebase produces three executables:

| Binary | Role |
| --- | --- |
| `hbbs` | ID/rendezvous server — registers devices and helps them connect |
| `hbbr` | Relay server — carries remote desktop traffic when direct connection is not possible |
| `rustdesk-utils` | Command line utilities for server administration |

The `ui` folder also contains an optional desktop app that runs the servers as Windows services.

## Quick start with Docker Compose

The fastest way to get running:

```bash
curl -LO https://raw.githubusercontent.com/databk/rustdesk-server/master/docker-compose.yml
docker compose up -d
```
