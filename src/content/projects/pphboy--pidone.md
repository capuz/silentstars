---
repo: "pphboy/pidone"
name: "pidone"
description: "A local-first Agentic Development Environment (ADE) with native multi-agent orchestration, spec-driven development, and per-role model selection. From idea to delivery."
readmeQualityOk: true
url: "https://github.com/pphboy/pidone"
homepage: "https://pphboy.github.io/pidone/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ade", "agent-orchestration", "agent-runtime", "agentic-development-environment", "coding-agent", "local-first", "multi-agent", "openspec", "spec-driven-development"]
stars: 34
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-11-13T12:02:13Z"
lastCommitAt: "2026-12-16T14:46:14Z"
lastReleaseAt: "2026-12-14T12:35:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 43
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/14bc6468ad9f010e2bba83f4e322d0ac26c89143df0e3c0725a52e0fe72a6bca/pphboy/pidone"
---

# PiDone

**A local workbench for AI-assisted software development.**

Plan changes with Main. Once you approve a plan, TaskLead implements and verifies it in a separate Git worktree, bringing in Workers when independent work benefits from parallel execution. Run independent tasks in parallel while keeping their progress and results in one place.

[简体中文](https://github.com/pphboy/pidone/blob/main/README.zh-CN.md) · [Quick start](#quick-start) · [Download a release](https://github.com/pphboy/pidone/releases)

> These screenshots show the actual PiDone interface in English, using a sample notes project and controlled execution records. They are not evidence of autonomous model delivery or performance.

## Quick start

You need **Node.js 24** with npm and **Git 2.43.0 or newer** on your `PATH` (Git for Windows on Windows). The npm package supports **Linux x64**, **Windows x64**, **macOS Intel (x64)**, and **macOS Apple Silicon (arm64)**.

```sh
npx @pphboy/pidone
```

Open [http://127.0.0.1:4310](http://127.0.0.1:4310). To use another port, run `npx @pphboy/pidone serve --port 4400`. Press `Ctrl+C` in the terminal to stop PiDone.
