---
repo: "zd87pl/loci-db"
name: "loci-db"
description: "Spatial memory for Physical AI. Robots, drones & world models remember what they saw, where and when, and notice what's new. 4D (x,y,z,t) vector memory · novelty detection · MCP server."
readmeQualityOk: true
url: "https://github.com/zd87pl/loci-db"
homepage: "https://wherebase.io"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["agent-memory", "ai-memory", "hilbert-curve", "memory", "python", "robotics", "v-jepa2", "vector-database", "world-models", "dreamerv3"]
stars: 7
forks: 1
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-03-13T12:32:05Z"
lastCommitAt: "2026-12-20T06:37:51Z"
lastReleaseAt: "2026-12-20T06:42:53Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 69
undervaluedScore: 60
maintainers: ["zd87pl", "cursoragent"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1180802495/29b675bc-7a55-4eb9-8f7e-9c03fccbc25f"
discussionCount: 1
---

# LOCI (loci-stdb) — 4D spatial memory for robots & physical AI

LOCI (loci-stdb) gives robots and physical AI a 4D `(x, y, z, t)` memory of *what* they saw, *where* and *when*, so "where is the mug?" becomes a recall instead of a re-scan of every room. Open source (Apache-2.0) with a Rust core and Python library; repo `loci-db`, PyPI `loci-stdb` (the `loci` package on PyPI is unrelated).

**Links:** [wherebase.io](https://wherebase.io) · Essays by Zygmunt Dyras: [Memory in Layers: How LOCUS and LOCI Give a Robot Reflexes, Recall and a Long Memory](https://zygmuntdyras.com/memory-in-layers-locus-loci/) · [Renaissance v2: Building Is Almost Free. Distribution and Judgment Are Not.](https://zygmuntdyras.com/renaissance-v2-building-distribution-judgment/)

## 60-Second Quickstart

Install, then store a pose, score novelty, and recall — in process, on CPU:

```bash
pip install loci-stdb
# or, from a clone: pip install -e .
python examples/quickstart_60s.py
```
