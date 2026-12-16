---
repo: "HolobiomicsLab/Magnolia-AI"
name: "Magnolia-AI"
description: "A persistent-memory AI agent framework for computational research, developed through computational chemistry."
readmeQualityOk: true
url: "https://github.com/HolobiomicsLab/Magnolia-AI"
homepage: "https://magnolia.cnrs.fr/"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["agent-memory", "agent-skills", "ai-agents", "computational-chemistry", "hpc", "lab-notebook", "mcp", "model-context-protocol", "molecular-docking", "molecular-dynamics"]
stars: 6
forks: 0
openIssues: 8
closedIssues: 12
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-06-15T07:58:59Z"
lastCommitAt: "2026-12-16T14:45:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 52
maintainers: ["taojiang9914", "lfnothias"]
openGraphImageUrl: "https://opengraph.githubassets.com/e913f266a24dba6b8975e62a7cf00b2570c59da059bcf56d298246f159ea46c7/HolobiomicsLab/Magnolia-AI"
---

# Project Magnolia

**A persistent-memory AI agent framework for computational research, developed through computational chemistry.**

---

## In brief

Magnolia helps a researcher retain and reuse the operational knowledge produced during
computational work: what was run, which choices were made, what failed, and what was learnt.
Its current tools and worked examples centre on computational chemistry, from docking and
molecular dynamics to quantum chemistry, on a workstation or a Slurm cluster. The memory,
review and provenance mechanisms provide a starting point for adaptation to other domains.
You work with it in ordinary prose, in a terminal.

The written record lives inside the project directory as Markdown, and relevant context is read
back in subsequent sessions. Git versions the shared rules and protocols; a separate local Git
repository tracks the notebook's staged and confirmed entries. Repeated observations can be
proposed to you for promotion into standing rules. A protocol refined on Friday can therefore
inform work resumed on Monday, together with the recorded reasons for the change.

Three properties distinguish Magnolia from a general-purpose coding agent:
