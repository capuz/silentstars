---
repo: "Magier/Ran"
name: "Ran"
description: "Ran is an experimental offensive tool for Kubernetes clusters with the goal to enable quick emulation of adversary techniques and a collection for known attack vectors."
readmeQualityOk: true
url: "https://github.com/Magier/Ran"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["adversary-emulation", "kubernetes"]
stars: 41
forks: 1
openIssues: 24
closedIssues: 17
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-03-25T19:45:22Z"
lastCommitAt: "2026-12-28T14:27:53Z"
lastReleaseAt: "2026-08-23T20:28:47Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 85
undervaluedScore: 34
maintainers: ["Magier"]
openGraphImageUrl: "https://opengraph.githubassets.com/01722922437e55d7259d509f851bd69630ddc5bd9572f3c9aaf0d203f7b1f90d/Magier/Ran"
---

---

## What is Ran?

Ran is an **adversary emulation platform for Kubernetes clusters**. It helps operators explore an environment from an adversary's perspective and execute controlled, multi-step campaigns using MITRE ATT&CK-mapped techniques.

- **Controlled action space** - actions are defined in an explicit armory of TTPs, with execution procedures, parameters, and preconditions. Operators choose which techniques to run against which targets.
- **Campaign knowledge graph** - discovered entities, relationships, access, and permissions form a structured model of what is known during a campaign. Action results update that model and inform subsequent choices.
- **Traceable execution** - a campaign trail records executed actions and their results for review, reporting, and replay.

Ran separates action selection from execution. This also makes it a natural foundation for an **Autonomous Offensive Framework (AOF)**: an external harness can drive it through MCP, or a planner could be added within Ran. Autonomous decision-making is an extension, not a requirement for using the platform.
