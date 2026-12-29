---
repo: "geastack/cli"
name: "cli"
description: "gea CLI: create, build, simulate and flash GeaStack projects."
readmeQualityOk: true
url: "https://github.com/geastack/cli"
homepage: "https://geastack.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["cli", "developer-tools", "geastack", "npm", "scaffolding"]
stars: 6
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2026-09-19T23:35:40Z"
lastCommitAt: "2026-12-29T22:49:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 72
undervaluedScore: 51
maintainers: ["dashersw", "nsdumanlife", "murerkinn"]
openGraphImageUrl: "https://opengraph.githubassets.com/a40ffd202b5d23f260ebbf8fac3e35b18c6df23cb8f02a8fb033a5549acb9a7b/geastack/cli"
fundingLinks: ["GITHUB:https://github.com/geastack"]
---

# @geastack/cli

Command-line front door for GeaStack.

This repo contains the `gea` CLI orchestrator and the `create-geastack`
scaffolder. The CLI turns GeaStack into an npm-first developer workflow while
keeping target-specific build logic behind stable backend contracts.

## Commands

```sh
npm install --global @geastack/cli
gea create my-panel
cd my-panel
gea doctor
gea setup
gea dev
gea build --target web
gea build --target ios
gea build --target tvos
gea flash --board <alias> --monitor
gea screenshot board.png --board <alias>
gea monitor --board <alias>
gea apps inspect --json
```

The CLI needs Node.js 22 or later. `gea --help` prints the full command
surface; `gea apps inspect --json` runs inside an app directory.

## Build an InkApp for the XTEINK X4 Pro

The experimental InkApp target packages a Gea app for stock XTOS. It uses
the app's JSX, CSS, and stores. You can try it in the community emulator
before copying anything to the reader.

With [uv](https://docs.astral.sh/uv/), a Lua-capable `geatsc`, and the
app dependencies installed, run these commands from the examples project.

```sh
gea setup --target inkapp
gea run --target inkapp --app counter-jsx
```
