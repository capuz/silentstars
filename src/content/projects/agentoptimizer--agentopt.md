---
repo: "AgentOptimizer/agentopt"
name: "agentopt"
description: "AgentOpt automatically finds the best LLM model combination for each step of your agent — optimizing for accuracy, cost, and latency."
readmeQualityOk: true
url: "https://github.com/AgentOptimizer/agentopt"
homepage: "https://agentoptimizer.github.io/agentopt/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 102
forks: 7
openIssues: 11
closedIssues: 37
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2026-03-15T06:01:18Z"
lastCommitAt: "2026-12-10T15:54:48Z"
lastReleaseAt: "2026-03-23T03:31:28Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 39
maintainers: ["yuelihe2-svg", "QianJaneXie", "aavyankapoor-svg"]
openGraphImageUrl: "https://opengraph.githubassets.com/987faecb64f96003cf168c8e5893d629b3a5eefcbd97c7d4b693e8a1b0d4160a/AgentOptimizer/agentopt"
---

AgentOpt is supported by <a href="https://daplab.cs.columbia.edu/">DAPLab</a> at Columbia University.

---

## Watch the demo

[Watch the walkthrough](https://agentoptimizer.github.io/agentopt/demo/) · [Download the video](https://agentoptimizer.github.io/agentopt/assets/video/agentopt-demo.mp4)

The HotpotQA segment visualizes a recorded AgentOpt run using real evaluation records. It shows how Cost-Coupled Gittins (CC-Gittins), AgentOpt's core algorithm for multi-objective model recommendation, explores quality–cost trade-offs.

Explore the [recorded benchmark results](https://agentoptimizer.github.io/agentopt/benchmark-results/frontiers/) in your browser. To watch the quality–cost frontier update during your own evaluation, run the [Quick Start](#quick-start) on a local desktop.

## Why AgentOpt

Choosing models for an agent means balancing quality, deployment cost, and latency across its workflow. For example, with 10 candidate models for each of three roles, there are already **1,000 configurations** to compare. Each configuration assigns a model to each role in the workflow. AgentOpt helps you explore those choices using your own benchmark.
