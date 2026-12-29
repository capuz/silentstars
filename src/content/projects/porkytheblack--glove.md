---
repo: "porkytheblack/glove"
name: "glove"
description: "An agent framework for the rest of us"
readmeQualityOk: true
url: "https://github.com/porkytheblack/glove"
homepage: "https://glove.cradleresearch.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 12
forks: 3
openIssues: 13
closedIssues: 59
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-12T21:59:16Z"
lastCommitAt: "2026-12-29T17:47:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 68
maintainers: ["porkytheblack", "claude", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0bc1aaaa30d31b7b8efda22f51d2ce6680c65404abf27e0f83fb5935c471782/porkytheblack/glove"
---

Open-source TypeScript primitives for building agent harnesses:<br/>
  coding agents, personal assistants, support desks, voice agents and more.

---

## What is Glove?

An agent is a model inside a harness. Every harness answers the same questions: how it acts (**loop**), what it can do (**tools**), what it sees (**context**), what it remembers (**state**), where it works (**workspace**), how people reach it (**surface**) and who it works with (**team**). Glove has a primitive for each, so you assemble a harness instead of rebuilding one.

| Layer | Product | Adds |
| --- | --- | --- |
| Harness | Glove (`glove-core` + capability packages) | Loop, tools, context, state, workspace, surface, team |
| System | [Glove Foundry](https://glove.dterminal.net/foundry/docs) | Instances per user, conversations, schedules and sleep, inbound channels, approvals, APIs, an inspector |
| Production | [Kuiper](https://kuiper.sh) | Deploy the Foundry folder with no Dockerfile: a disk for state, a model gateway, browsers, sandboxes, email and the agent's runs in a dashboard |
