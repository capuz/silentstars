---
repo: "boltzeda/agent_eda"
name: "agent_eda"
description: "Agent-EDA is an electronics design agent for schematic, simulation, and PCB workflows. Built by BoltzPCB with tools, isolated environments, reusable skills, and multi-provider support."
readmeQualityOk: true
url: "https://github.com/boltzeda/agent_eda"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [73, 24]
stars: 27
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-11-19T12:05:56Z"
lastCommitAt: "2026-12-20T09:37:52Z"
lastReleaseAt: "2026-11-20T14:31:28Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 38
maintainers: ["divya-shiva", "jathin-1407"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f83566d5bc5179200fff7900c54a76937d961e8eebfe9887e82db84758427f3/boltzeda/agent_eda"
---

# Agent-EDA

An electronics design agent by **BoltzPCB**.

Agent-EDA provides an interactive `eda` CLI and dashboard for circuit design,
component research, KiCad library generation, schematic capture, simulation,
firmware handoff, and PCB layout.

[Prerequisites](#prerequisites) · [Installation](#installation) · [First steps](#first-steps) · [BoltzPCB models](#boltzpcb-hosted-models) · [Commands](#commands) · [Updates](#updates) · [Troubleshooting](#troubleshooting)

## Prerequisites

| Requirement | Notes |
|---|---|
| Git | Any recent version |
| KiCad 10 | Schematic / library / PCB tools only. `kicad-cli` on PATH |
| Provider account | API key or subscription — configured via `eda model` after setup |
- Windows: PowerShell 5.1 or newer; long paths may need to be enabled (see [Troubleshooting](#troubleshooting))
- Linux / macOS / WSL2: bash

### Install prerequisites

**Windows** (winget)

```powershell
winget install -e --id Git.Git
winget install -e --id KiCad.KiCad
```

**macOS** (Homebrew)

```bash
brew install git
brew install --cask kicad
```

**Ubuntu / Debian**

```bash
sudo apt update
sudo apt install -y git kicad
```

**Fedora**
