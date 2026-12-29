---
repo: "MHKhan50/exovet-agentbench"
name: "exovet-agentbench"
description: "Budgeted agentic evidence acquisition for Kepler exoplanet-candidate vetting: which evidence an agent should request under a fixed budget."
readmeQualityOk: true
url: "https://github.com/MHKhan50/exovet-agentbench"
language: "Python"
languages: ["Python", "TeX"]
languagePcts: [67, 32]
topics: ["agentic-ai", "ai-agents", "astronomy", "exoplanets", "llm", "python"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-16T10:32:58Z"
lastCommitAt: "2026-12-29T22:49:16Z"
lastReleaseAt: "2026-12-01T10:10:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 33
maintainers: ["MHKhan50"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d8eb041e698c875f5fdd6b6d39e11d7ab347e2b8cb7eb76827f6f8ee9eb795a/MHKhan50/exovet-agentbench"
---

# ExoVet-AgentBench

**Budgeted Agentic Evidence Acquisition for Kepler Exoplanet Candidate Vetting**
Version: `0.3.0` · [](https://doi.org/10.5281/zenodo.24407523) · Python `3.9+` · Lightweight CPU workflow

## Project overview

ExoVet-AgentBench studies whether a tool-using agent can request only the most useful groups of astronomical evidence before predicting a Kepler DR25 Supplemental catalogue disposition. The benchmark treats evidence inspection as a sequential, cost-aware decision problem.

The agent starts with inexpensive transit signal metrics, then may request transit geometry, model-fit quality or stellar context. It can stop when its predictive confidence reaches a threshold or its normalized evidence budget is exhausted. A local Ollama policy is available as an optional comparator; deterministic policies run without any language model.

**Important scientific boundary:** the target is the Kepler DR25 Supplemental catalogue disposition (`CANDIDATE` versus `FALSE POSITIVE`). It is not physical confirmation of an exoplanet. Do not use this package to confirm candidates or allocate telescope time.
