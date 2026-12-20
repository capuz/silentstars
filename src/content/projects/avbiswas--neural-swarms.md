---
repo: "avbiswas/neural-swarms"
name: "neural-swarms"
description: "Multi agent AI Swarms"
readmeQualityOk: true
url: "https://github.com/avbiswas/neural-swarms"
homepage: "https://youtu.be/49z6LWc3BXc"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 26
forks: 8
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-09T13:50:29Z"
lastCommitAt: "2026-12-20T13:48:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 33
maintainers: ["avbiswas"]
openGraphImageUrl: "https://opengraph.githubassets.com/a56ce36842b8dc976d7823164963e799224b909d4ce87cbc830824bbf210d374/avbiswas/neural-swarms"
---

# neural-swarms

Any coding agent can read the `neural-swarm-god` skill and launch a swarm!

A minimal harness that gives birth to swarms of coding agents. Describe a problem, and the `neural-swarm-god` agent designs a team of agents for it; the harness runs them and records everything they do.

https://github.com/user-attachments/assets/490cd51a-0541-4cf4-a768-75bd01db72d4

Built step by step for a video on [Neural Breakdown with AVB](https://www.youtube.com/@avb_fj).

## Getting started

```bash
uv tool install git+https://github.com/avbiswas/neural-swarms
neural-swarm init        # installs the neural-swarm-god skill
neural-swarm providers   # set up the agents you want to use
```

It runs on macOS, Linux and Windows. On Linux, also install bubblewrap (`sudo apt install bubblewrap`), so Claude Code and Codex agents run in a sandbox; see [Supported agents](#supported-agents).

You need at least one [supported agent](#supported-agents) installed and set up. Then open your coding agent in any folder and ask it for a swarm:

> This repo is missing sentence counting. Use a neural-swarm with two Claude Code agents to add and review it.
