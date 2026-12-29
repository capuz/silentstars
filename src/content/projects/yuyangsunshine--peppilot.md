---
repo: "YuyangSunshine/PepPilot"
name: "PepPilot"
description: "PepPilot: Open-Source Evidence-Grounded Peptide, Macrocycle & Bicyclic Discovery Agent OS (Codex MCP + Any LLM)"
readmeQualityOk: true
url: "https://github.com/YuyangSunshine/PepPilot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["bioinformatics", "computational-biology", "peptide", "reproducible-research", "scientific-agent"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-22T16:34:33Z"
lastCommitAt: "2026-12-29T08:06:27Z"
lastReleaseAt: "2026-12-29T06:06:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 43
maintainers: ["YuyangSunshine"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddf6404e3cacfd1cc8ea872dc6cdf5843293d0e5039be4deae43f5c7ad694bb2/YuyangSunshine/PepPilot"
---

# PepPilot

### **The Physics-Gated Autonomous Agent for Macrocyclic & Bicyclic Peptide Design**

*Turn target structures and assay constraints into chemically verified, docked, and synthesis-ready cyclic peptides—powered by any local or cloud LLM.*

[**中文主页 (`README_zh.md`)**](https://github.com/YuyangSunshine/PepPilot/blob/HEAD/README_zh.md) · [**Quickstart**](#quickstart-in-30-seconds) · [**How PepPilot Works**](#how-peppilot-works) · [**Benchmark & Ablation**](#benchmark--closed-loop-ablation) · [**Contributing & Open Bounties**](https://github.com/YuyangSunshine/PepPilot/blob/HEAD/CONTRIBUTING.md) · [**Citation**](https://github.com/YuyangSunshine/PepPilot/blob/HEAD/CITATION.cff)

---

## What is PepPilot?

Most AI agents hallucinate broken chemistry when asked to design **non-canonical peptides**—scrambling `D`-amino acid stereocenters, breaking macrocycle ring closures, mutating covalent crosslink anchors, or silently accepting clashing 3D poses because a script exited with code `0`.

**PepPilot** is an **open-source scientific agent and MCP runtime** built specifically for **macrocyclic, lariat, and 3-arm crosslinked bicyclic peptides**:
