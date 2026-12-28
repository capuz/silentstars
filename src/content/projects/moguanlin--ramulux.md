---
repo: "MoGuanlin/ramulux"
name: "ramulux"
description: "A multi-agent system for sustained research, from first idea to closure. With two proofs of the exact worst-case stretch factor of planar Delaunay triangulations (1.5934986…)."
readmeQualityOk: true
url: "https://github.com/MoGuanlin/ramulux"
homepage: "https://arxiv.org/abs/2612.41435"
language: "Python"
languages: ["Python", "TeX"]
languagePcts: [60, 35]
topics: ["ai-for-science", "computational-geometry", "delaunay-triangulation", "llm-agents", "mathematical-reasoning", "multi-agent-systems", "ai-agents", "ai-scientist", "autoresearch", "multi-agent"]
stars: 18
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2026-12-24T15:18:57Z"
lastCommitAt: "2026-12-28T14:40:36Z"
lastReleaseAt: "2026-12-28T14:25:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 21
maintainers: ["MoGuanlin"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1510285427/224c13ab-ae06-4077-b5cb-a6bfb37eda3a"
---

**Ramulux** (枝索) is a multi-agent system for sustained research: it is built to carry a line of research from a first idea to a final, checked answer. The work of the agents is kept in a *research tree*: a tree of claims, each with its proof and the report of its check. An ordinary program maintains this tree, so the state of the research does not depend on the memory of any single agent, and the work can pass from one agent to the next, and from one campaign to the next, without losing its thread. A *campaign* is one run of the system on a single problem. Ramulux can also start a line of research: given a paragraph that describes a topic, it poses research questions, makes a first attempt at each of them, and assesses the questions in the light of these attempts.
