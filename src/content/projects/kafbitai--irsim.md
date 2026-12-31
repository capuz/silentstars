---
repo: "kafbitai/irsim"
name: "irsim"
description: "irsim: a local design canvas for HTML boards, with a Claude Code comment bridge"
readmeQualityOk: true
url: "https://github.com/kafbitai/irsim"
homepage: "https://kafbit.com/irsim"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [79, 20]
stars: 7
forks: 3
openIssues: 19
closedIssues: 14
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-11-20T19:08:08Z"
lastCommitAt: "2026-12-31T11:26:46Z"
lastReleaseAt: "2026-12-24T01:07:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 63
maintainers: ["assawalhy"]
openGraphImageUrl: "https://opengraph.githubassets.com/1339fddf527815775b8927e6943b04db698ca20226a2aa255ddcf2a0ed8aeef3/kafbitai/irsim"
---

# irsim

irsim is a local design canvas. It draws the boards of a repository (`design/*.html`) in sandboxed frames, lets you comment on a board, and delivers those comments to a coding agent session through a plugin.

A board is the screen a change starts from. You accept it on the canvas, and the agent writes the code behind it. The board file format is in [docs/01-runtime.md](https://github.com/kafbitai/irsim/blob/HEAD/docs/01-runtime.md).

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/kafbitai/irsim/main/install.sh | bash
```

Node 22 or newer is required. The script installs into `~/.local/share/irsim`, links `~/.local/bin/irsim` and prints the next commands. Versions, `--local`, `--force` and the variables are in [docs/setup.md](https://github.com/kafbitai/irsim/blob/HEAD/docs/setup.md#install).

Install the connector for your agent, Claude Code here:

```bash
claude plugin marketplace add kafbitai/irsim && claude plugin install irsim@kafbit
```

Codex, OpenCode, Pi, Command Code and Antigravity CLI are in [docs/setup.md](https://github.com/kafbitai/irsim/blob/HEAD/docs/setup.md#agent-connectors).

## Start

In the project root:
