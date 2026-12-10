---
repo: "thetahealth/mirobody-eval"
name: "mirobody-eval"
description: "An evaluation harness for medical/health AI agents — reproduce and cover multiple benchmarks under one scoring discipline"
readmeQualityOk: true
url: "https://github.com/thetahealth/mirobody-eval"
homepage: "http://healthmemoryarena.ai"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["agent-evals", "evaluation-framework", "evaluation-harness", "harness", "health", "benchmark-reproducibility"]
stars: 486
forks: 13
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 2
createdAt: "2026-03-23T13:37:08Z"
lastCommitAt: "2026-12-10T15:55:28Z"
lastReleaseAt: "2026-11-19T11:01:45Z"
status: "thriving"
tags: []
healthScore: 85
undervaluedScore: 29
maintainers: ["ang66", "gaoang00", "chenyangsu"]
openGraphImageUrl: "https://opengraph.githubassets.com/6934d8b8828f96aa5d7e8b9822e8b9b7849f08c71b2cdb467a2512bfea3b5b2d/thetahealth/mirobody-eval"
---

mirobody-eval

---

mirobody-eval is the evaluation half of [mirobody](https://github.com/thetahealth/mirobody) — the open-source health data engine. It exists so mirobody's claims come with numbers attached: seed a synthetic user into your own deployment, run a benchmark against it, get a scored report. The framework underneath is general, so the same one command reproduces any published benchmark against any target you plug in. Drop in a benchmark dataset, run one command, get a scored report. Extend it with custom evaluators, target systems, and virtual users via a pluggable agent architecture.

Built from the ground up as a [Claude Code](https://docs.anthropic.com/en/docs/claude-code) native project — every workflow, from initial setup to integrating a new benchmark from a research paper, is an interactive slash command. You describe what you want in natural language, and Claude Code handles the rest. **You don't need to write a single line of code to use or extend this framework.**
