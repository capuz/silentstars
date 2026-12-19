---
repo: "leo-kling/herdr-claudex"
name: "herdr-claudex"
description: "Herdr mod that runs coding agents as a team: a lead (Claude Code or Codex) splits your request, drives dev agents in their own Git worktrees, reviews their work and merges on your go. Watch every dev live in one tab."
readmeQualityOk: true
url: "https://github.com/leo-kling/herdr-claudex"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [49, 47]
topics: ["agentic-coding", "ai-agents", "claude-code", "codex", "coding-agents", "developer-tools", "git-worktree", "herdr", "herdr-mod", "multi-agent"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-17T17:04:42Z"
lastCommitAt: "2026-12-19T09:28:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["leo-kling"]
openGraphImageUrl: "https://opengraph.githubassets.com/be4bd0ed22c451781f7683ab81b673995626653a049dbf6f3a305673ac808270/leo-kling/herdr-claudex"
---

# Claudex

Claudex adds a tab to [Herdr](https://herdr.dev) where AI coding agents work on your project in parallel.

- Talk to one **lead** agent. It divides the work and answers questions.
- Watch each **dev** agent work in its own folder.
- Review changes by task and decide what to merge.
- Use Claude Code, Codex or both.

## Quick start

### What you need

- [Herdr](https://herdr.dev) (`herdr-app` and `hc`), Bash, Git and Python 3.9+ (`python3`).
- [Claude Code](https://claude.com/claude-code) (`claude`) or the [Codex CLI](https://github.com/openai/codex) (`codex`) installed and signed in.
- A Git project in a **local** Herdr space. Linux is tested. macOS and Windows through WSL are untested.

> **Important**
>
> **By default, agents run commands without approval prompts or a sandbox.** Use a trusted project.
> Claudex reads local account and session files. Agents can edit files and access the network.
> You can [change permissions](#settings) before your first request.

### Install

```bash
git clone https://github.com/leo-kling/herdr-claudex.git && cd herdr-claudex && ./install.sh
```
