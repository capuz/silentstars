---
repo: "ApGa/platoon"
name: "platoon"
description: "Build and train systems of agents."
readmeQualityOk: true
url: "https://github.com/ApGa/platoon"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 39
forks: 7
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 9
recentReleases: 10
createdAt: "2025-09-30T04:11:37Z"
lastCommitAt: "2026-12-17T05:34:05Z"
lastReleaseAt: "2026-11-12T17:32:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 64
maintainers: ["ApGa", "neubig", "snow10072740"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c68c5375c7bbca95932daaba0c016ebc6907962ab6bbe9eb106587cfd3281a7/ApGa/platoon"
---

Build and train systems of agents.

Platoon trains LLM agents with reinforcement learning, supporting both single and multi-agent systems.
You bring an environment and any harness (the agent code); platoon runs
episodes, grades them, records the exact tokens of every model call, assigns credit across the agent tree and
trains the policy through a [Tinker](https://thinkingmachines.ai/tinker/)-compatible training service, either
hosted Tinker or a self-hosted server that implements the Tinker API, such as
[miles-tinker](https://github.com/neulab/miles-tinker).

What it gives you:
