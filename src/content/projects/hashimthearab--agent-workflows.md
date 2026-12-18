---
repo: "HashimTheArab/agent-workflows"
name: "agent-workflows"
description: "Practical engineering workflows for Codex and Claude Code."
readmeQualityOk: true
url: "https://github.com/HashimTheArab/agent-workflows"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [67, 30]
stars: 6
forks: 2
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 3
createdAt: "2026-07-18T19:05:10Z"
lastCommitAt: "2026-12-18T05:42:22Z"
lastReleaseAt: "2026-12-16T23:00:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 66
maintainers: ["HashimTheArab", "RestartFU", "Silentmussle913"]
openGraphImageUrl: "https://opengraph.githubassets.com/b01c2c12a96fe7bfc9cd11db858751d77bbf3c4599f4164e72d935435dda7652/HashimTheArab/agent-workflows"
---

# Agent Workflows

A capped delivery loop and six specialist skills for coding agents, packaged as one plugin (`engineering-workflows`) for Claude Code and Codex. It keeps changes small, runs an independent review against the requested outcomes, and publishes only locally verified commits.

The plugin is content only: no hooks, MCP servers, daemons, or injected `AGENTS.md`/`CLAUDE.md`.

## Install

### Claude Code

```bash
claude plugin marketplace add HashimTheArab/agent-workflows
claude plugin install engineering-workflows@hashim-workflows
```

### Codex

```bash
codex plugin marketplace add HashimTheArab/agent-workflows
codex plugin add engineering-workflows@hashim-workflows
```

Start a new session (or run `/reload-plugins` in Claude Code) after installing.

**Prerequisites for `converge-pr`:** `git`, `node`, `perl`, `jq`, `gh`, and both model CLIs (`claude` and `codex`). Run from a clean, pushed local PR branch whose `origin` points to the PR head repository.

## How `delivery-loop` works

Investigations stay solo. Code changes follow four steps:
