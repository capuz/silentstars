---
repo: "theaiagent/SynthEd"
name: "SynthEd"
description: "Agent-based simulation environment for Open & Distance Learning (ODL) research."
readmeQualityOk: true
url: "https://github.com/theaiagent/SynthEd"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["agent-based-simulation", "dropout-prediction", "education", "python", "synthetic-data", "open-distance-learning", "educational-data-mining", "learning-analytics"]
stars: 10
forks: 0
openIssues: 80
closedIssues: 53
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-29T21:25:04Z"
lastCommitAt: "2026-12-25T10:55:13Z"
lastReleaseAt: "2026-03-31T18:47:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 76
undervaluedScore: 50
maintainers: ["theaiagent", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c3ddef581b873adab0669e7a5b3f4a724c2bbc1c8754a3a3f70476581f74b19/theaiagent/SynthEd"
fundingLinks: ["GITHUB:https://github.com/theaiagent"]
---

# SynthEd: From synthetic data to simulated learners

**Agent-based simulation environment for Open & Distance Learning (ODL) research.** SynthEd generates learning trajectories by combining persona-driven agent modeling with 10 theoretical anchors. Built for researchers in learning analytics, educational data mining, and dropout prediction.

```bash
pip install synthedu
python -c "from synthed.pipeline import SynthEdPipeline; SynthEdPipeline().run(n_students=200)"
```

SynthEd 2 requires Python 3.14. The 1.x releases remain on PyPI for older interpreters:

| Your Python | SynthEd version | Install |
|-------------|-----------------|---------|
| 3.14 | 2.x | `pip install synthedu` |
| 3.10, 3.11, 3.12 | 1.x (final series for these versions) | `pip install "synthedu<2"` |
| 3.13 | 1.x installs, but is not tested on 3.13 | `pip install "synthedu<2"` |

Record both the SynthEd and the Python version with published results.
