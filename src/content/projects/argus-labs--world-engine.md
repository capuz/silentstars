---
repo: "Argus-Labs/world-engine"
name: "world-engine"
description: "Seed of a new world. An onchain game engine, built for devs with ambition. (world/acc)"
readmeQualityOk: true
url: "https://github.com/Argus-Labs/world-engine"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["blockchain", "game-development", "game-engine", "world-engine"]
stars: 118
forks: 54
openIssues: 1
closedIssues: 11
watchers: 10
contributors: 18
recentReleases: 0
createdAt: "2022-11-22T02:12:57Z"
lastCommitAt: "2026-12-17T09:22:28Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 48
maintainers: ["smsunarto", "detail-app[bot]", "sms-yui"]
openGraphImageUrl: "https://opengraph.githubassets.com/f20fc17524cab9603bbc5edae64d1a9c74b05fc9e0bb345a8e4f22adc3782163/Argus-Labs/world-engine"
---

Build multiplayer games in Go with a server that runs the simulation and generates typed clients.

## ⚠️ Work in Progress

The [quickstart](https://github.com/Argus-Labs/world-engine/blob/HEAD/docs/quickstart.mdx) walks through a playable example. See
[modules and systems](https://github.com/Argus-Labs/world-engine/blob/HEAD/docs/world/systems.mdx) for the Go API and
[clients](https://github.com/Argus-Labs/world-engine/blob/HEAD/docs/world/clients.mdx) for Go, TypeScript, Three.js and Unity.
Follow the [release and recovery checklist](https://github.com/Argus-Labs/world-engine/blob/HEAD/docs/world/operations.mdx) to test
a deployment. The framework is under active development and its APIs can change.

## Run your first game

From this checkout with Go 1.27.4 and Git, create a game in a new sibling
directory. The project pins its own CLI and uses this checkout of World Engine.

```sh
go run ./cli/cmd/world setup ../my-game --client typescript
cd ../my-game
go tool world dev --watch
```
