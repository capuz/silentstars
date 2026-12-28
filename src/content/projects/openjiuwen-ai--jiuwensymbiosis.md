---
repo: "openJiuwen-ai/jiuwensymbiosis"
name: "jiuwensymbiosis"
description: "Built on the openJiuwen agent-core framework, JiuwenSymbiosis is a Physical AI assistant."
readmeQualityOk: true
url: "https://github.com/openJiuwen-ai/jiuwensymbiosis"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 209
forks: 9
openIssues: 4
closedIssues: 26
watchers: 1
contributors: 8
recentReleases: 1
createdAt: "2026-06-12T08:10:46Z"
lastCommitAt: "2026-12-28T07:58:07Z"
lastReleaseAt: "2026-12-22T08:00:56Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 30
maintainers: ["yamal-shang", "hwdubin", "icecreamRabbit"]
openGraphImageUrl: "https://opengraph.githubassets.com/9688fc985d8f23e16604ecb6e166a9ae80fe1034976011bc61b22a5ee0c20e0e/openJiuwen-ai/jiuwensymbiosis"
---

# JiuwenSymbiosis

English | [中文](https://github.com/openJiuwen-ai/jiuwensymbiosis/blob/HEAD/README.zh.md)

JiuwenSymbiosis is an embodied-agent framework built on openjiuwen for adapting one safe, auditable Agent workflow to different robot bodies.

## Core Features

- **Body agnostic**: one shared action vocabulary (`ActionSpec`) plus capability gating behind an adapter — robot geometry and vendor SDKs stay out of Agent workflows, so a new body needs a YAML config and six adapter modules.
- **Composed, not scripted**: the planner composes a task from action contracts and skills, and re-plans when the observed state conflicts with the next step's pre-conditions instead of replaying a fixed sequence.
- **Execution memory**: action contracts book and invalidate state (target locations, `payload.held`) as they run, so the planner always knows what is known; absent state is treated as unknown, never as false.
- **Safety loop**: motion-bound checks, failure recovery, visual feedback, and execution diagnosis wrap every physical execution, and only capabilities present on both the API and the environment become tools.
