---
repo: "aunysillyme/model-orchestrator"
name: "model-orchestrator"
description: "Model router for AI coding agents: routes routine work to cheaper models with routing rules, 8 subagents, hooks and a CLI runner"
readmeQualityOk: true
url: "https://github.com/aunysillyme/model-orchestrator"
homepage: "https://model-orchestrator.aunysillyme.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["claude-code", "cli", "codex", "ollama", "subagents", "ai-agents", "agent-orchestration", "anthropic", "claude-code-hooks", "coding-agents"]
stars: 21
forks: 3
openIssues: 1
closedIssues: 62
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-03T22:59:47Z"
lastCommitAt: "2026-11-30T14:16:24Z"
lastReleaseAt: "2026-09-07T03:13:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 55
maintainers: ["aunysillyme", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e96cb30ff2467a9e214369b5b3f0fcdf9574490efded320d4b1dbf44995f1e94/aunysillyme/model-orchestrator"
fundingLinks: ["GITHUB:https://github.com/aunysillyme", "BUY_ME_A_COFFEE:https://buymeacoffee.com/aunysillyme"]
---

# model-orchestrator

**Model router for AI coding agents: routes routine work to cheaper models with routing rules, 8 subagents, hooks and a CLI runner.**

Routine work can use a cheap model. Planning and difficult decisions can use a stronger one. Your agent gets editable rules for making that choice and a runner that checks whether delegated work returned a result that passes your checks.

A **lane** is one AI tool or model your agent can hand work to. A **tier** describes a model's strength and cost: planning model, working model or cheap model.

```bash
npx model-orchestrator
```
