---
repo: "TrueTemm/TM-Dragonfly"
name: "TM-Dragonfly"
description: "Minecraft: Bedrock Edition server in Go — one listener for every client from 1.20.0 to 1.26.71. A multiversion Dragonfly fork"
readmeQualityOk: true
url: "https://github.com/TrueTemm/TM-Dragonfly"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["bedrock", "dragonfly", "golang", "minecraft", "multiversion", "core", "software", "mcpe", "mcpe-server", "multiversia"]
stars: 14
forks: 3
openIssues: 2
closedIssues: 1
watchers: 3
contributors: 3
recentReleases: 10
createdAt: "2026-10-05T06:51:39Z"
lastCommitAt: "2026-12-29T11:10:31Z"
lastReleaseAt: "2026-12-12T13:35:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 46
maintainers: ["TrueTemm", "LiminShow", "bahrmichael"]
openGraphImageUrl: "https://opengraph.githubassets.com/4496dc3a2a19b3bea482fca16d450df0771ea6a2f7b4f254f66469ba727d4b01/TrueTemm/TM-Dragonfly"
---

Minecraft: Bedrock server software in Go — one listener for supported Bedrock clients from 1.20.0 to 1.26.71.

## What is this?

A fork of [Dragonfly](https://github.com/df-mc/dragonfly) with **multiversion** support.
Supported Bedrock releases from **1.20.0 to 1.26.71** share one server and one port. The
newest version runs natively; older ones are translated per client. Still the full Dragonfly API
underneath — build your game on top of it as a Go library.

## Features

- **Multiversion** — 1.20.0 … 1.26.71 on the same server and game port.
- **RakNet and NetherNet** — UDP gameplay with HTTP/HTTPS signaling for newer clients.
- **Config** — world mode (`current` or `flat`), render distance, difficulty, spawn protection.
- **Operators** — kept in `ops.yml`, with in-game commands: `weather`, `time set`, `gamemode`, `tp`, `give` (tab-complete items), `about`.
- **Protected packs** — drop a pack in `resources/` and it is served encrypted; the client's cached copy is unreadable.

## Getting started

Needs **Go 1.26+**.

```shell
git clone https://github.com/TrueTemm/TM-Dragonfly
cd TM-Dragonfly
go run .
```
