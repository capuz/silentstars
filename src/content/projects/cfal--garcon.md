---
repo: "cfal/garcon"
name: "garcon"
description: "Self-hosted browser workspace to run coding agents in parallel, steer work as it runs, review diffs, and ship."
readmeQualityOk: true
url: "https://github.com/cfal/garcon"
homepage: "https://trygarcon.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [56, 37]
topics: ["claude-code", "codex", "opencode", "ampcode", "factory-ai", "pi-agent", "cursor-ai", "agent-harness", "agent-orchestration", "agentic-ai"]
stars: 111
forks: 19
openIssues: 38
closedIssues: 47
watchers: 0
contributors: 12
recentReleases: 3
createdAt: "2026-02-23T13:42:57Z"
lastCommitAt: "2026-12-17T10:16:16Z"
lastReleaseAt: "2026-11-22T11:03:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 44
maintainers: ["cfal", "yongkangc"]
openGraphImageUrl: "https://opengraph.githubassets.com/842f5873b49c24338a6901f76869c71828eb52314c295de3ac9ff57b0e4a47bb/cfal/garcon"
---

Garcon is a self-hosted visual workspace for coding agents. Run Claude Code, Codex, Cursor Agent, Google Antigravity, OpenCode, Amp, Factory Droid, and Pi side by side, coordinate their work, and move from prompt to reviewed commit without leaving the browser.

Garcon runs agents, terminals, files, Git, and pull request commands on the host under your account, using the agent logins and model endpoints you configure.

## Install

Requirements: Git (2.29 or newer for Workbench Push), a modern browser, and at least one coding agent CLI (signed in) or API provider. Install the CLIs you use on each executor and put them on its service `PATH`. Source setup and prebuilt Garcon executables do not provision them; the Docker image does. Pull request features also need an authenticated GitHub CLI (`gh`).

### Linux x86-64

Install the latest stable bundle and start the controller. Replace `~/repos` with your projects folder.

```sh
curl -q -fsSL https://raw.githubusercontent.com/cfal/garcon/main/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
garcon-controller --project-base-dir ~/repos
```

To try Canary, the latest main build that passed the Linux build and distribution checks, run
