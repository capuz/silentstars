---
repo: "Generated-Computers/GCPU"
name: "GCPU"
description: "The operating system for AI agents, running entirely inside the GPU."
readmeQualityOk: true
url: "https://github.com/Generated-Computers/GCPU"
homepage: "https://generatedcomputers.com"
language: "Python"
languages: ["Python", "C"]
languagePcts: [48, 34]
topics: ["agents", "inference", "inference-engine", "inference-server", "llm", "superintelligence", "safety-critical-systems", "sandboxing", "coding-agents"]
stars: 212
forks: 25
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-12-09T23:58:25Z"
lastCommitAt: "2026-12-16T14:45:17Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 18
maintainers: ["machinestein"]
openGraphImageUrl: "https://opengraph.githubassets.com/26afcb96b0ef5ba3ee78f9a19599d80f1c64eb337cec6b0f215eb9adf55734b8/Generated-Computers/GCPU"
---

The model, the agent and its sandbox share one GPU, so the code never has to leave it.

---

## What is GCPU

Every computer you have used puts the CPU in charge, with the GPU as its helper. The CPU hands the GPU work, waits, takes the
results back and decides what happens next.

AI agents don't fit this design. An agent thinks on the GPU, but every time it acts (runs a test, edits a file, calls
`git`), the work has to travel to the CPU and back:

```text
GPU → HTTP → Python serving loop → orchestrator → container → disk → HTTP → GPU
```

An agent makes this trip on every turn, hundreds of times per task. Each trip delays the next token, keeps CPU cores and
containers busy, and leaves your data in plaintext in host memory.

**GCPU removes this trip entirely.**

GCPU rebuilds the computer inside the GPU. The scheduler, the agent's memory, its files, its shell and its tools all live
there. The CPU starts everything up and is then put to sleep, while the agents keep working.

On the left, the agents are still running tests and forking branches on the GPU. (This screenshot uses sample data.)</sub>

---
