---
repo: "jaameypr/aethera-next"
name: "aethera-next"
description: "Self-hosted game server management panel for minecraft"
readmeQualityOk: true
url: "https://github.com/jaameypr/aethera-next"
homepage: "https://getaethera.de"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["docker", "game-server", "minecraft", "aethera"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 64
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-11T13:31:26Z"
lastCommitAt: "2026-12-16T09:09:59Z"
lastReleaseAt: "2026-06-27T00:15:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 70
maintainers: ["jaameypr"]
openGraphImageUrl: "https://opengraph.githubassets.com/b649a30d210045a963409609ae15f02955ed08d93518de186fc4579a6cd8217a/jaameypr/aethera-next"
---

---

## Overview

Aethera is a full-featured, self-hosted control panel for managing game servers. It organises servers into **projects**, enforces fine-grained **role-based permissions**, and talks directly to the Docker daemon to spin up, monitor, and control containers — no SSH required.

---

## Features

### 🗂️ Projects
- Group any number of servers under a named project with a unique short key
- Invite team members and assign project-level roles
- Per-project audit log tracking every significant action

### 👥 Role-Based Access Control
| Role | Project management | Server control | Blueprints | View only |
|------|--------------------|----------------|------------|-----------|
| **Owner** | ✅ Full | ✅ Full | ✅ | ✅ |
| **Admin** | ✅ | ✅ Full | ✅ | ✅ |
| **Manager** | ❌ | ✅ start/stop/console/files/backups | ✅ initialize | ✅ |
| **Viewer** | ❌ | ❌ | ❌ | ✅ |

Server-level permissions (`server.start`, `server.stop`, `server.console`, `server.files`, `server.backups`, `server.settings`) are auto-provisioned on member invite and can be fine-tuned individually.
