---
repo: "loom-fun/loom-skills"
name: "loom-skills"
description: "Build, optimize, run, and share programs for any LLM on Strix Halo."
readmeQualityOk: true
url: "https://github.com/loom-fun/loom-skills"
homepage: "https://loom-fun.github.io/loom-dev/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 51
forks: 12
openIssues: 29
closedIssues: 89
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-10-27T01:25:49Z"
lastCommitAt: "2026-12-01T23:43:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 39
maintainers: ["jeremyfowers"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f1a4d6d0d5464b016b9937a35bf98e7d570b6d2a675a660a50cbae03ee30556/loom-fun/loom-skills"
---

[AMD Loom](https://rocm.github.io/hrx-system/loom/) is a new kind of inference stack where support and optimizations for models live outside the inference server. This enables model programs to be added, optimized, and shared by anyone! `loom-skills` equips your Claude, Codex, or Pi agent with everything it needs to author and serve optimized model programs for AMD Strix Halo GPUs.

## Quick Start

Claude Code:

```text
/plugin marketplace add loom-fun/loom-skills
/plugin install loom@loom
```

Codex and Pi, using [the skills CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add loom-fun/loom-skills --skill '*'
```

Once the skill is installed, prompt your agent:

```
get <hf-org>/<model> working on loom-serve, optimize it, and report the performance relative to llamacpp rocm
```

## Use

`loom-skills` gives your agent the following capabilities. Ask for the outcome you
want; the agent selects the relevant skills automatically. You can also invoke a
skill directly.
