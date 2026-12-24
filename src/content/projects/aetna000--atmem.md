---
repo: "aetna000/atmem"
name: "atmem"
description: "Shared memory for AI agent teams: better recall (79.8% on DolphinBench, above Mem0), poisoned memory stopped (144/144 incidents contained), every agent under your control. MCP, CLI and Python."
readmeQualityOk: true
url: "https://github.com/aetna000/atmem"
homepage: "https://atmem.ai"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [67, 31]
topics: ["agent", "ai-agent", "auditability", "auditable-ai", "llm", "long-term-memory-llm", "memory", "agent-memory", "ai-agents", "langgraph"]
stars: 27
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-09T03:01:19Z"
lastCommitAt: "2026-12-24T10:47:14Z"
lastReleaseAt: "2026-07-30T16:00:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 46
maintainers: ["aetna000"]
openGraphImageUrl: "https://opengraph.githubassets.com/3dcf932d4c167cb3fdd2858f0c06d3e7eccdc2c63c2c59174dfa927ae574f18f/aetna000/atmem"
---

## Why AtMem

You tell Claude Code how your project works, then open Codex and explain it all
again. Shared memory fixes that, if it finds the right thing when it matters.
Sharing also adds a risk: one false note from a web page or a tool result
reaches every agent. AtMem finds the right memory, shows you which agent saw
what, and takes a bad memory back.

| | What it does | Measured |
|---|---|---|
| **1. Better recall** | Gives agents the memories they need to act, not just to answer. Learned semantic search is built in: no API key, nothing leaves your computer. | Out of the box: the right past session ranked first **90.5%** of the time on 470 [LongMemEval](https://github.com/aetna000/atmem/blob/HEAD/benchmarks/recall_parity/results/longmemeval-v1s-470.md) questions; Mem0 86.7% with the same embedding model. With AtMem's benchmark setup: **79.8%** task success on [DolphinBench](https://huggingface.co/datasets/atmem/dolphinbench-routed-v4-20261101) (479/600); Mem0 70.7% (424/600), same reader model. |
