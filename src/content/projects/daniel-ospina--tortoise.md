---
repo: "daniel-ospina/tortoise"
name: "tortoise"
description: "Tortoise — Semantic + Epistemic + Episodic + Procedural Graph Engine. A product of Premise Labs."
readmeQualityOk: true
url: "https://github.com/daniel-ospina/tortoise"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 40
forks: 9
openIssues: 2155
closedIssues: 7892
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-07-30T22:26:04Z"
lastCommitAt: "2026-12-17T04:27:20Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 38
maintainers: ["daniel-ospina", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c3e9ba81d1b6c604f1fbe9028013f1fc6ed78da1757e91f85a8501b686c3e35/daniel-ospina/tortoise"
discussionCount: 0
---

---
title: "Tortoise — Semantic + Epistemic + Episodic + Procedural Graph Engine"
type: readme
domain: epistemic
status: live
created: 2026-07-24
updated: 2026-08-10
---

# Tortoise

A graph engine for agent memory: claims are **Points**, relationships are **edges**, and belief scores are computed by propagating evidence through the graph (EP — Evidence Propagation).

## Core hypothesis: the graph is the memory, not the summaries

The graph stores **STATE, not decisions**. Competitors store decision objects
("Decision X was made because of Reasons"); we do not. The record is: state
(objects/options with queryable lifecycle events — promoted/deprecated/
superseded — and confidence) + points (the logic: claims connected to the
state, the arguments that move confidence) + events (what happened, including
the decision moment as an Event node, so the decision dimension stays
queryable as a timeline). The graph says "this state is based on these
reasons". The narrative lives in the graph's content, structure, **and** its metadata; agents are the computational layer that reads and maintains it; semantic summaries are
derived projections, never the record.
