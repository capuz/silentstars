---
repo: "SocketDev/socket-cli"
name: "socket-cli"
description: "Command-line interface for socket.dev security analysis"
readmeQualityOk: true
url: "https://github.com/SocketDev/socket-cli"
homepage: "https://socket.dev/npm/package/socket"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["cli", "security"]
stars: 350
forks: 82
openIssues: 11
closedIssues: 79
watchers: 17
contributors: 35
recentReleases: 0
createdAt: "2022-10-20T11:06:04Z"
lastCommitAt: "2026-12-09T17:11:14Z"
lastReleaseAt: "2023-03-02T20:07:57Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 40
maintainers: ["jdalton", "jfblaa", "socket-release-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b8b3c6e25dc5bf6c8743513404be89c039c2003a6aa5c94fda6a4f3eeaca096/SocketDev/socket-cli"
---

# Socket CLI

CLI for [Socket.dev](https://socket.dev) — scan dependencies, audit packages, apply security patches, and gate installs from your terminal or CI. This is the 1.x line of the published `socket` package on npm.

## Install

```bash
npm install -g socket
socket --help
```

The `-g` flag installs Socket globally. Node version managers such as
[fnm](https://github.com/Schniz/fnm), [mise](https://mise.jdx.dev/), and
[nvm](https://github.com/nvm-sh/nvm) can use separate Node installations. If `socket`
is missing after switching versions, run `npm install -g socket` with that Node
version active.

## Usage

### Commands

See the [Command reference](https://github.com/SocketDev/socket-cli/blob/HEAD/docs/commands/README.md) for usage guides.

- `socket npm [args...]` and `socket npx [args...]` - Wraps npm/npx with Socket security scanning

- `socket fix` - Fix CVEs in dependencies

- `socket organization dependencies` (alias: `socket org deps`) - List dependencies recorded for your organization

- `socket cdxgen [command]` - Run [cdxgen](https://cyclonedx.github.io/cdxgen/#/?id=getting-started) for SBOM generation
