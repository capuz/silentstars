---
repo: "pphboy/pidone"
name: "pidone"
description: "A local-first Agentic Development Environment (ADE) with native multi-agent orchestration, spec-driven development, and per-role model selection. From idea to delivery."
readmeQualityOk: true
url: "https://github.com/pphboy/pidone"
homepage: "https://pphboy.github.io/pidone/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["ade", "agent-orchestration", "agent-runtime", "agentic-development-environment", "coding-agent", "local-first", "multi-agent", "openspec", "spec-driven-development"]
stars: 107
forks: 9
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-13T12:02:13Z"
lastCommitAt: "2026-12-27T15:42:48Z"
lastReleaseAt: "2026-12-17T07:03:07Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["pphboy", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/74440aa64ed6f6ff7a9021c67e58e6303b7e2803d62a969ce556faba17b142f7/pphboy/pidone"
---

# PiDone

**A local workbench for AI-assisted software development.**

Plan changes with Main. Once you approve a plan, TaskLead delegates implementation to one or more Workers in a separate Git worktree, then independently verifies the result. Run independent tasks in parallel while keeping their progress and results in one place.

[简体中文](https://github.com/pphboy/pidone/blob/main/README.zh-CN.md) · [Quick start](#quick-start) · [Download a release](https://github.com/pphboy/pidone/releases)

> These screenshots show the actual PiDone interface in English, using a sample notes project and controlled execution records. They are not evidence of autonomous model delivery or performance.

## Quick start

You need **Node.js 24** with npm and **Git 2.43.0 or newer** on your `PATH` (Git for Windows on Windows). The npm package supports **Linux x64**, **Windows x64**, **macOS Intel (x64)**, and **macOS Apple Silicon (arm64)**.

```sh
npx @pphboy/pidone
```

Open [http://127.0.0.1:14310](http://127.0.0.1:14310). To use another port, run `npx @pphboy/pidone serve --port 4400`. Press `Ctrl+C` in the terminal to stop PiDone.
