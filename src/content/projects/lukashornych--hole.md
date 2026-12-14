---
repo: "lukashornych/hole"
name: "hole"
description: "Sandboxes for AI agents. Allows limiting network and file system access."
readmeQualityOk: true
url: "https://github.com/lukashornych/hole"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 11
forks: 3
openIssues: 4
closedIssues: 12
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-02-16T18:50:58Z"
lastCommitAt: "2026-12-14T09:53:35Z"
lastReleaseAt: "2026-03-03T09:18:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 61
maintainers: ["lukashornych", "fgSka"]
openGraphImageUrl: "https://opengraph.githubassets.com/32252c0d839dc3fd7640b46b74035270d8360d1d888901f3f27d495c4360315a/lukashornych/hole"
---

# Hole

## What is Hole?

Hole is a CLI tool for running AI agents in isolated Docker sandboxes.

Running AI agents directly on your host machine is risky — they have access to your filesystem, network, and credentials. Built-in agent sandboxes (e.g. Claude Code's) can potentially be bypassed by the agent itself, since the agent controls the process.

Hole provides true isolation through:

- **Network control** — the sandbox has no route to the internet except through Hole's filtering gateway, which denies everything you have not allowed, on every protocol and port
- **File access control** — project files are mounted into the container, with configurable exclusions (e.g. `.env`, `node_modules`) hidden from the agent
- **Containerized execution** — the agent runs as a non-root user inside a Docker container that is destroyed on exit

> **Upgrading from 1.x?** Hole 2.0 is a single binary with no `jq`/`jv` dependency, and a few
> settings keys changed. See [MIGRATION.md](https://github.com/lukashornych/hole/blob/HEAD/MIGRATION.md) — Hole also tells you exactly what to
> change the first time it reads an old settings file.

Table of contents:
