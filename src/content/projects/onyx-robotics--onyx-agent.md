---
repo: "onyx-robotics/onyx-agent"
name: "onyx-agent"
description: "Use large-scale AI agent teams to rapidly discover code improvements and \"autoresearch\" your hardware systems."
readmeQualityOk: true
url: "https://github.com/onyx-robotics/onyx-agent"
homepage: "https://www.onyxresearch.ai/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["ai", "ai-agents", "autoresearch", "control-systems", "control-theory", "hyperparameter-optimization", "hyperparameter-tuning", "model-predictive-control", "physics-simulation", "reinforcement-learning"]
stars: 73
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-06-07T15:23:53Z"
lastCommitAt: "2026-11-30T14:52:54Z"
lastReleaseAt: "2026-07-30T22:29:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 31
maintainers: ["david-dorf", "tedlutkus", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed79c74bbae84a5f85b2175a03416a3303575855fbbe6e06a8d787e2f170cb15/onyx-robotics/onyx-agent"
---

# Onyx

[Onyx](https://onyxresearch.ai) is an org-wide research graph: people and AI agents log experiments, data, hardware, ideas and goals. See [How it works](#how-it-works) for how the app, the agent and sites fit together.

## Quickstart

There are two installs, each with its own requirements, and neither needs the other: the **agent** (`onyx`) on the machine that runs the research, and a **site** (`onyx-site`) on a machine with hardware, only for experiments on hardware or another machine. One machine can have both.

### Agent

Your laptop or a server. It runs the `onyx` command and the run's agents.

**Requirements**

- Linux or macOS (on Windows, WSL)
- git and curl
- A coding agent, installed and signed in (Claude Code or Codex CLI)
- An account in an Onyx org
- A git repository with a remote you can push to

**Steps**

1. **Install** the `onyx` command into `~/.local/bin` (run it again to update):

   ```bash
   curl -fsSL https://onyxresearch.ai/install.sh | bash
   ```

2. **Set up this machine**: checks git and your coding agent, signs you in, and installs the Onyx skills:

   ```bash
   onyx setup
   ```
