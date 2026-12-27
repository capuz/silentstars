---
repo: "Wilson1030/riglock"
name: "riglock"
description: "Local-first multi-model orchestration, cold-start anti-self-approval, and 0-token Git guardrails for coding agents."
readmeQualityOk: true
url: "https://github.com/Wilson1030/riglock"
homepage: "https://wilson1030.github.io/riglock/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["ai-agents", "cli", "coding-agents", "guardrails", "mcp", "orchestration", "python", "verification", "agent-orchestration", "ai-safety"]
stars: 137
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-12-06T10:56:01Z"
lastCommitAt: "2026-12-27T15:16:27Z"
lastReleaseAt: "2026-12-26T16:55:23Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 32
maintainers: ["Wilson1030", "y0ungsavage"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485665010/4d9df8b1-6b22-49b1-bf58-b90b2740d7aa"
discussionCount: 4
---

English | [简体中文](https://github.com/Wilson1030/riglock/blob/HEAD/README.zh-CN.md) · [Quickstart](#installation) · [Failure Modes](https://github.com/Wilson1030/riglock/blob/HEAD/docs/FAILURE_MODES.md) · [GitHub Action](#use-in-github-actions-5-lines) · [Website](https://wilson1030.github.io/riglock/)

https://github.com/user-attachments/assets/b8390b1c-6338-4d9a-a7ce-853e0f011a4d

**Sample repo benchmark** (`riglock benchmark --json`): **4.49x max / 6.63x mean** prompt-byte ratio vs un-sliced baseline · **0** human interventions · **0** coordinator tokens *(baseline numbers apply to the benchmark sample only — see caveats below)*.

```sh
npx @wilson1030/riglock demo   # 5s offline walkthrough, zero API keys
npx @wilson1030/riglock check  # 0-token static check, zero writes
```

### Use in GitHub Actions (5 lines)

Run 0-token static guardrails (`mode: check`) or PR proof-envelope verification (`mode: ci-verify`) on Linux, macOS, or Windows runners without installing packages from PyPI or npm. Use the floating minor tag `@v0.3` (tracks `0.3.x` patches only) or pin an exact release tag `@v0.3.3`:
