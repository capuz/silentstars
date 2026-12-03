---
repo: "Leizhidong-creator/modelpick"
name: "modelpick"
description: "The model router for AI agents — pick the best model at every node and price it in cost per solved task."
readmeQualityOk: true
url: "https://github.com/Leizhidong-creator/modelpick"
homepage: "https://leizhidong-creator.github.io/modelpick/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [81]
topics: ["3d-generation", "agents", "ai", "claude-code", "codex", "cost-optimization", "cursor", "developer-tools", "image-generation", "llm"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T07:14:45Z"
lastCommitAt: "2026-12-03T02:54:53Z"
lastReleaseAt: "2026-12-03T02:55:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 70
maintainers: ["Leizhidong-creator"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a229754bab380796cfd24bdc849fe97559b8d7777b9432dcfd511ec61bf9792/Leizhidong-creator/modelpick"
---

Coding, image, video, 3D and audio. One CLI, one MCP server, every agent.</p>

---

## The expensive default

An agent that can write code, call tools and ship a feature usually routes every step through one frontier model. Classifying a support ticket costs the same as designing an architecture. Generating a barrel prop costs the same as writing the launch copy.

The bill shows up somewhere else: most of the spend goes to work that never needed a frontier model, and the hard nodes still fail because the model was chosen for the wrong modality.

| | One model for everything | ModelPick |
|---|---|---|
| Which model | whatever the agent defaults to | ranked for this exact node, after hard filters |
| What it costs | price per token | **price × expected attempts** |
| Wrong modality | discovered after the render | rejected before scoring |
| Your key | held by a gateway | a local file the tool never sends anywhere |

ModelPick is a **router, a cost calculator and a local-key executor** — not a gateway. Before each node it answers four questions:
