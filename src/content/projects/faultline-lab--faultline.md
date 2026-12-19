---
repo: "Faultline-lab/faultline"
name: "faultline"
description: "Open research on how AI agents fail: papers, pre-registered experiments, raw traces, and reproducible evidence on agent reliability and MCP security."
readmeQualityOk: true
url: "https://github.com/Faultline-lab/faultline"
homepage: "https://www.faultline-labs.com/"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["agent-evaluation", "ai-agents", "ai-reliability", "ai-safety", "ai-testing", "determinism", "evaluation-framework", "grounding", "hallucination", "llm"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-14T04:01:36Z"
lastCommitAt: "2026-12-19T09:30:22Z"
lastReleaseAt: "2026-07-20T15:06:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 30
maintainers: ["samirsawarkar", "Faultline-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/eef6ea102340300d40fb478f6c66636343abab54a4e6f9ea552071a8fa6b8f26/Faultline-lab/faultline"
---

FAULTLINE is the research workbench of [Faultline Labs](https://www.faultline-labs.com/). It holds
our papers, the experiments behind them, and the raw traces, so that you can check any number we
publish without asking us for anything.

## What we have found

| Question | Finding | Evidence |
|---|---|---|
| Can a client-side contract stop MCP tool poisoning? | Attack success fell from **30.32% to 7.41%** across six models and 1,800 paired runs. The cost: in offline replay the contract also blocked 24.5% of traces where the agent had ignored the attack. | [Paper 2](https://github.com/Faultline-lab/faultline/blob/HEAD/publications/publication_02_mcptox_contract/paper.pdf) · [P08](https://github.com/Faultline-lab/faultline/blob/HEAD/projects/p08_mcptox/) |
| Does running an agent three times compound like independent trials? | Within **2.5 percentage points** at k = 3 on both models that produced valid data. | [Paper 1](https://github.com/Faultline-lab/faultline/blob/HEAD/publications/publication_01_passk_reliability/paper.pdf) · [P06](https://github.com/Faultline-lab/faultline/blob/HEAD/projects/p06_passk/) |
