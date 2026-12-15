---
repo: "churadata/churaverse"
name: "churaverse"
description: "A research and development output of a metaverse project by an intern student team from Hugkun＆ちゅらデータ."
originalDescription: "Hugkun＆ちゅらデータのインターン学生チームが、メタバースプロジェクトをR&Dした成果物"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/churadata/churaverse"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 7
recentReleases: 0
createdAt: "2023-03-31T11:29:52Z"
lastCommitAt: "2026-12-15T10:02:47Z"
lastReleaseAt: "2024-10-09T09:32:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 35
maintainers: ["ryutokumiyagi-data"]
openGraphImageUrl: "https://opengraph.githubassets.com/ebe650c0fbc94d6a020b4c8502450537a42db2cf04967f39d931990c95c49ec7/churadata/churaverse"
---

# Churaverse

A 2D metaverse where you move an avatar in the browser and enjoy conversation and games.
It is being developed by an intern student team from Hugkun＆ちゅらデータ.

## What you can do

- Gather on the same map and interact by moving your avatar
- Chat by text, or by voice chat whose volume changes with distance
- Share your camera video or screen
- Play mini-games

The client uses Phaser, React, and Vite. The game server uses Express and Socket.IO.
Audio and video communication uses LiveKit, and each feature is implemented as a plugin.

## Run locally

### Requirements

- Git
- [mise](https://mise.jdx.dev/getting-started.html)
- Docker and Docker Compose
- A browser (a microphone or camera is needed to check audio and video)

The Node.js version is managed in [.mise.toml](https://github.com/churadata/churaverse/blob/HEAD/.mise.toml), and the pnpm version is managed by the `packageManager` field in [package.json](https://github.com/churadata/churaverse/blob/HEAD/package.json).
Below, [mise exec](https://mise.jdx.dev/cli/exec.html) is used to run commands with the specified Node.js.
