---
repo: "Astrivya/memnoth"
name: "memnoth"
description: "Open-source memnoth CLI: temporal memory vault, code graph, and MCP server for coding agents."
readmeQualityOk: true
url: "https://github.com/Astrivya/memnoth"
homepage: "https://memnoth.astrivya.ai/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["ai-agents", "cli", "knowledge-graph", "mcp", "rust"]
stars: 25
forks: 17
openIssues: 15
closedIssues: 45
watchers: 6
contributors: 9
recentReleases: 10
createdAt: "2026-11-02T09:11:53Z"
lastCommitAt: "2026-12-29T13:11:27Z"
lastReleaseAt: "2026-12-10T16:58:41Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 55
maintainers: ["amruthjakku", "rishikeshwalhekar49-lab", "BEAST04289"]
openGraphImageUrl: "https://opengraph.githubassets.com/aecf5278937a45dc0d34b13487184e4645d7b7cf71510716e5a0b8f995ca5787/Astrivya/memnoth"
---

A terminal coding agent that remembers <em>when</em> things were true.

Memnoth is a local-first terminal agent with dated memory and a local code graph. It works offline without an account. Models are bring-your-own-key; the optional cloud adds encrypted sync and shared teams.

**Why:** corrections keep history, local answers work without a model, writes wait for approval, and your data stays on your machine.

## Install

```bash
# Linux, macOS, Git Bash, WSL
curl -fsSL https://memnoth.astrivya.ai/install | bash
# Windows PowerShell
irm https://memnoth.astrivya.ai/install.ps1 | iex
# npm or Bun
npm install --global @astrivya/memnoth
bun add -g @astrivya/memnoth
```

This adds `memnoth`, `mn`, and `memnoth-mcp` to `PATH`. Releases from 0.3.0 are signed. `memnoth update` verifies before replacing, and `--rollback` restores the previous pair. Standalone MCP: `@astrivya/memnoth-mcp@latest`.

## Quickstart

```bash
memnoth doctor        # check this machine
memnoth vault init    # create the vault, once
memnoth kg index      # index this workspace
memnoth               # start the session
```
