---
repo: "haoming-luo/agentfem"
name: "agentfem"
description: "AI-native open-source finite-element platform connecting engineering, computation, data, and AI."
readmeQualityOk: true
url: "https://github.com/haoming-luo/agentfem"
homepage: "https://haoming-luo.github.io/agentfem/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["abaqus", "ai-agents", "ai-native", "cae", "cast3m", "dolfinx", "fem", "fenicsx", "finite-element-method", "mpi"]
stars: 56
forks: 4
openIssues: 23
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-07-23T02:43:51Z"
lastCommitAt: "2026-12-21T17:22:20Z"
lastReleaseAt: "2026-08-31T11:32:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 80
undervaluedScore: 28
maintainers: ["haoming-luo"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f0733d1922243f8e29429f100d26fe5252d5437797816178506deddca0f0f8a/haoming-luo/agentfem"
discussionCount: 12
postedAt: "2026-10-26T21:15:22.508Z"
---

# AgentFEM

AgentFEM is an open-source finite element platform for engineers and AI agents.
One Python file, `case.py`, describes the model, loads, analysis steps and
checks. Each run saves its results and verification records in a separate folder.

**[New in 0.5.6](https://haoming-luo.github.io/agentfem/release_056/)** ·
AgentFEM runs natively on Windows x64 without WSL. The same project runs
on Linux and macOS.

[Install](#install) · [First model](#run-your-first-model) · [Examples](#release-examples) · [Documentation](https://haoming-luo.github.io/agentfem/) · [中文快速入门](https://github.com/haoming-luo/agentfem/blob/HEAD/docs/get_started/zh.md)

## Install with an AI agent

Copy this prompt into an agent that can run commands on your computer.

```text
Install AgentFEM using https://haoming-luo.github.io/agentfem/agentfem.json
Reuse a compatible environment if available. For a new Windows x64 install,
use native Conda. Run the health check and report the version, environment
path and solver readiness. Stop before creating a project.
```

To use the Tsinghua University (TUNA) mirror, add **“Use the mirror channel.”**
To use conda-forge directly, add **“No mirror.”**
