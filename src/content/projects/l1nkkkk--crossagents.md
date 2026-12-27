---
repo: "L1nkkkk/CrossAgents"
name: "CrossAgents"
description: "Cross-vendor multi-agent coding orchestrator: strong models plan, cheap models code"
originalDescription: "Cross-vendor multi-agent coding orchestrator: strong models plan, cheap models code"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/L1nkkkk/CrossAgents"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [66, 27]
stars: 8
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-21T00:25:27Z"
lastCommitAt: "2026-12-27T16:36:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 52
maintainers: ["L1nkkkk"]
openGraphImageUrl: "https://opengraph.githubassets.com/c08320a099bdfc43706fe75bfabdc5489aec67164cd1a134ec924b5cbcd200fa/L1nkkkk/CrossAgents"
---

---

CrossAgents is a local-first multi-agent coding orchestrator and Tauri desktop workbench. You can combine Coding Agents from different vendors, different price tiers, and even different machines into a single workflow: **strong models handle architecture design, task decomposition, multi-model Council consultations, and code review, while cost-effective models or models on separate subscription quotas write code in parallel**.

Each subtask runs independently in its own isolated `git worktree`. When it finishes, the local `hub` runs the project's configured test and build acceptance commands itself. Failed acceptance is automatically sent back for retry. Passing work is merged into the integration branch, and you decide whether it lands on the main branch.
