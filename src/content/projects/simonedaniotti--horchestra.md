---
repo: "SimoneDaniotti/horchestra"
name: "horchestra"
description: "Orchestrator-led agent teams for Herdr, with a live agent map in every tab"
readmeQualityOk: true
url: "https://github.com/SimoneDaniotti/horchestra"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [75, 24]
topics: ["ai-agents", "claude-code", "codex", "herdr", "herdr-plugin", "terminal", "tui"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-06T01:56:40Z"
lastCommitAt: "2026-12-01T23:57:06Z"
lastReleaseAt: "2026-10-06T19:13:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 50
maintainers: ["SimoneDaniotti"]
openGraphImageUrl: "https://opengraph.githubassets.com/2558ca9780d5bf21226e1b14c36b9aff005286ad34777e2ce9f6b2990b0d7732/SimoneDaniotti/horchestra"
---

# Horchestra

Orchestrator-led agent teams for [Herdr](https://herdr.dev), with a live
agent map in every tab.

Start one orchestrator in a space. It adopts the agents already running
there, hires new ones when the work needs them, and keeps the team in a
`team.toml` you can read and edit. Every agent tab gets a map of the team;
the agents in the tab you are looking at are highlighted.

## Requirements

- Herdr 0.9.3 or newer, on macOS or Linux (Windows is not supported yet)
- Python 3.11+ (standard library only; nothing to install)
- Claude Code 2.1 or newer for the orchestrator and for role profiles,
  `respawn`, and session names (tested with 2.1.289); members can be any
  agent Herdr can start (`claude`, `codex`, `gemini`, `pi`, …)
- Herdr's Claude/Codex integrations, so Herdr can resume agents after a
  restart (`herdr integration install claude`); for Antigravity members,
  `herdr integration install antigravity-cli`

## Install

```bash
herdr plugin install SimoneDaniotti/horchestra
herdr plugin action invoke horchestra.setup
```
