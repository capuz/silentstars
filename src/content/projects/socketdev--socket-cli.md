---
repo: "SocketDev/socket-cli"
name: "socket-cli"
description: "Command-line interface for socket.dev security analysis"
readmeQualityOk: true
url: "https://github.com/SocketDev/socket-cli"
homepage: "https://socket.dev/npm/package/socket"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["cli", "security"]
stars: 352
forks: 83
openIssues: 2
closedIssues: 90
watchers: 17
contributors: 35
recentReleases: 0
createdAt: "2022-10-20T11:06:04Z"
lastCommitAt: "2026-12-21T19:49:01Z"
lastReleaseAt: "2023-03-02T20:07:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 40
maintainers: ["jdalton", "socket-release-bot[bot]", "jfblaa"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf42f65cbe5a25d7608889d6409c878e554afba70ad9b77fadfa3a060f94cb26/SocketDev/socket-cli"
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

Use Node.js 18.20.8 or later to run the CLI. To run `socket optimize` in an
npm project, use npm 10.8.2 or later.

### Bash tab completion

Run `socket install completion` to add a file Bash Completion can load.
The command also prints what to run to register completion in your current
shell, including on systems without Bash Completion.

### Native release candidate

The native release candidate runs without Node.js. The installer requires
`curl` and `jq` and supports Apple silicon and glibc Linux on x64 and ARM64.

```sh
curl -fsSL https://install.socket.dev/cli | sh
```
